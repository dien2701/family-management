import {
  BookOpen,
  Info,
  Loader2,
  NotebookPen,
  Pencil,
  ScrollText,
  Trash2,
  UserRound,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Alert } from '@/components/shared/Alert'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { EmptyState } from '@/components/shared/EmptyState'
import { FormField } from '@/components/shared/FormField'
import { SectionCard } from '@/components/shared/SectionCard'
import { StickyActions } from '@/components/shared/StickyActions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { isAdmin, isApproved } from '@/features/auth/routing'
import { useAuth } from '@/hooks/useAuth'
import { ApiError } from '@/services/client'
import type { Prayer } from '@/types/api'
import { todayInVietnam, toLunar } from '@/utils/lunar'
import { FontSizeControl } from '../components/FontSizeControl'
import { PrayerFormDialog } from '../components/PrayerFormDialog'
import { PrayerText } from '../components/PrayerText'
import { ReaderMode } from '../components/ReaderMode'
import { RichTextEditor } from '../components/RichTextEditor'
import { useFontScale } from '../fontScale'
import { useDeletePrayer, usePrayer, usePrayerFill, useSavePrayerFill } from '../hooks'
import {
  readLocalNote,
  readLocalValues,
  saveLocalNote,
  saveLocalValues,
  type FillValues,
} from '../localFill'
import { MAX_NOTE, MAX_VALUE, lunarDateValues, userSlots } from '../slots'
import { prayerStrings } from '../strings'

const s = prayerStrings.detail

/** Chi tiết bài khấn, công khai: điền thông tin cá nhân, xem bài đã thay giá trị và đọc chữ to. */
export function PrayerDetailPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const id = Number(useParams().id)
  const prayer = usePrayer(id)
  const approved = isApproved(user)
  const fill = usePrayerFill(id, approved)
  const remove = useDeletePrayer()
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  if (prayer.isPending && prayer.fetchStatus !== 'idle') {
    return (
      <p role="status" className="flex items-center justify-center gap-2 py-12 text-text-muted">
        <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        {prayerStrings.list.loading}
      </p>
    )
  }

  if (!prayer.data) {
    const notFound =
      !(Number.isInteger(id) && id > 0) ||
      (prayer.error instanceof ApiError && prayer.error.status === 404)
    return notFound ? (
      <EmptyState
        icon={ScrollText}
        title={s.notFoundTitle}
        description={s.notFoundHint}
        action={
          <Button asChild>
            <Link to="/bai-khan">{s.back}</Link>
          </Button>
        }
      />
    ) : (
      <Alert>{s.loadFailed}</Alert>
    )
  }

  const data = prayer.data
  const confirmDelete = async () => {
    setDeleteError(null)
    try {
      await remove.mutateAsync(data.id)
      void navigate('/bai-khan', { replace: true })
    } catch (e) {
      setDeleteError(e instanceof ApiError ? e.message : s.deleteFailed)
    }
  }

  // Tài khoản đã duyệt đọc từ server, còn lại từ máy này. Chờ server xong mới dựng khối điền để lấy đúng giá trị đầu.
  const waitingFill = approved && fill.isPending
  const fillFailed = approved && fill.isError
  const adminActions = isAdmin(user) && (
    <>
      <Button variant="secondary" onClick={() => setEditing(true)}>
        <Pencil aria-hidden="true" />
        {s.edit}
      </Button>
      <Button variant="ghost" className="text-danger" onClick={() => setConfirming(true)}>
        <Trash2 aria-hidden="true" />
        {s.delete}
      </Button>
    </>
  )

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="min-w-0 text-xl leading-tight font-bold md:text-2xl">{data.title}</h1>
        {/* Máy tính: nút ở đầu trang; điện thoại: thanh nút dính ở cuối (StickyActions) */}
        {adminActions && <div className="hidden gap-2 md:flex">{adminActions}</div>}
      </div>

      {waitingFill ? (
        <p role="status" className="flex items-center gap-2 text-text-muted">
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          {prayerStrings.list.loading}
        </p>
      ) : (
        <FillPanel
          key={data.id}
          prayer={data}
          initial={
            approved
              ? { values: fill.data?.values ?? {}, note: fill.data?.note ?? '' }
              : { values: readLocalValues(), note: readLocalNote(data.id) }
          }
          approved={approved}
          loggedIn={user !== null}
          fillFailed={fillFailed}
        />
      )}

      {adminActions && <StickyActions className="md:hidden">{adminActions}</StickyActions>}

      <PrayerFormDialog open={editing} prayer={data} onClose={() => setEditing(false)} />
      <ConfirmDialog
        open={confirming}
        title={s.deleteConfirmTitle}
        description={s.deleteConfirmBody(data.title)}
        confirmLabel={s.deleteConfirm}
        cancelLabel={s.cancel}
        danger
        loading={remove.isPending}
        error={deleteError}
        onConfirm={() => void confirmDelete()}
        onCancel={() => {
          setConfirming(false)
          setDeleteError(null)
        }}
      />
    </div>
  )
}

type FillPanelProps = {
  prayer: Prayer
  /** Bộ giá trị chung mọi bài và ghi chú (HTML) của bài này. */
  initial: { values: FillValues; note: string }
  approved: boolean
  loggedIn: boolean
  fillFailed: boolean
}

type SaveStatus = { at: 'info' | 'note'; result: 'saved' | 'failed' | 'tooLong' } | null

function FillPanel({ prayer, initial, approved, loggedIn, fillFailed }: FillPanelProps) {
  const save = useSavePrayerFill()
  const [draft, setDraft] = useState<FillValues>(initial.values)
  const [note, setNote] = useState(initial.note)
  // Ô ngày âm luôn là hôm nay theo âm lịch, không chọn và không lưu
  const [today] = useState(() => lunarDateValues(toLunar(todayInVietnam())))
  const [reading, setReading] = useState(false)
  const font = useFontScale()
  const [status, setStatus] = useState<SaveStatus>(null)

  const slots = useMemo(() => userSlots(prayer.content, prayer.notes), [prayer.content, prayer.notes])
  const shown = useMemo(() => ({ ...draft, ...today }), [draft, today])

  const change = (name: string, value: string) => {
    setDraft((d) => ({ ...d, [name]: value }))
    setStatus(null)
  }

  const submit = async (at: 'info' | 'note') => {
    if (note.length > MAX_NOTE) {
      setStatus({ at, result: 'tooLong' })
      return
    }
    // Giá trị dùng chung mọi bài (DECISIONS #110): gửi mọi ô của bài này, ô để trống là xóa khỏi bộ chung.
    // Ô ngày âm không bao giờ lưu (userSlots đã bỏ).
    const values = Object.fromEntries(slots.map((name) => [name, draft[name]?.trim() ?? '']))
    if (!approved) {
      saveLocalValues(slots, draft)
      saveLocalNote(prayer.id, note)
      setStatus({ at, result: 'saved' })
      return
    }
    try {
      // Ghi chú rỗng là xóa ghi chú của bài
      await save.mutateAsync({ id: prayer.id, values, note })
      setStatus({ at, result: 'saved' })
    } catch {
      setStatus({ at, result: 'failed' })
    }
  }

  const statusAlert = (at: 'info' | 'note') =>
    status?.at === at &&
    (status.result === 'saved' ? (
      <Alert variant="success">{s.saved}</Alert>
    ) : (
      <Alert>{status.result === 'tooLong' ? s.noteTooLong : s.saveFailed}</Alert>
    ))

  const storageHint = (
    <>
      {!approved && s.storedOnDevice} {!loggedIn && s.loginToSync}
    </>
  )

  return (
    <>
      <SectionCard title={s.yourInfo} icon={UserRound}>
        {slots.length === 0 ? (
          <p className="text-text-muted">{s.noSlots}</p>
        ) : (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault()
              void submit('info')
            }}
            className="flex flex-col gap-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              {slots.map((name) => (
                <FormField key={name} label={name}>
                  <Input
                    value={draft[name] ?? ''}
                    maxLength={MAX_VALUE}
                    autoComplete="off"
                    onChange={(e) => change(name, e.target.value)}
                  />
                </FormField>
              ))}
            </div>
            <p className="text-sm text-text-muted">
              {s.slotHint} {storageHint}
            </p>
            {fillFailed && <Alert>{s.fillLoadFailed}</Alert>}
            {statusAlert('info')}
            <div>
              <Button type="submit" loading={save.isPending} disabled={fillFailed}>
                {s.save}
              </Button>
            </div>
          </form>
        )}
      </SectionCard>

      <SectionCard
        title={s.content}
        icon={ScrollText}
        action={
          <div className="flex shrink-0 gap-2">
            <FontSizeControl font={font} />
            {/* Điện thoại chỉ hiện icon để đủ chỗ cho nút cỡ chữ */}
            <Button
              variant="secondary"
              aria-label={s.readerOpen}
              className="w-11 px-0 md:w-auto md:px-4"
              onClick={() => setReading(true)}
            >
              <BookOpen aria-hidden="true" />
              <span className="hidden md:inline">{s.readerOpen}</span>
            </Button>
          </div>
        }
      >
        <div className="text-xl">
          <PrayerText content={prayer.content} values={shown} scale={font.scale} />
        </div>
      </SectionCard>

      {prayer.notes && (
        <SectionCard title={s.notes} icon={Info}>
          {/* Một khung nhẹ bao cả khối Lưu ý; bên trong hiện đúng như Admin soạn (DECISIONS #110) */}
          <div className="rounded-field border border-border bg-surface-muted p-4 text-lg">
            <PrayerText content={prayer.notes} values={shown} scale={font.scale} />
          </div>
        </SectionCard>
      )}

      <SectionCard title={s.myNote} icon={NotebookPen}>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            void submit('note')
          }}
          className="flex flex-col gap-4"
        >
          <FormField label={s.myNoteLabel} hint={<>{s.myNoteHint} {storageHint}</>}>
            <RichTextEditor
              value={initial.note}
              label={s.myNoteLabel}
              onChange={(html) => {
                setNote(html)
                setStatus(null)
              }}
            />
          </FormField>
          {fillFailed && <Alert>{s.fillLoadFailed}</Alert>}
          {statusAlert('note')}
          <div>
            <Button type="submit" loading={save.isPending} disabled={fillFailed}>
              {s.save}
            </Button>
          </div>
        </form>
      </SectionCard>

      {reading && (
        <ReaderMode
          title={prayer.title}
          actions={<FontSizeControl font={font} />}
          onClose={() => setReading(false)}
        >
          <PrayerText content={prayer.content} values={shown} scale={font.scale} />
        </ReaderMode>
      )}
    </>
  )
}
