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
import { DualDateInput } from '@/components/ui/DualDateInput'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { isAdmin, isApproved } from '@/features/auth/routing'
import { useAuth } from '@/hooks/useAuth'
import { ApiError } from '@/services/client'
import type { Prayer } from '@/types/api'
import {
  lunarToDualDate,
  resolveDualDate,
  todayInVietnam,
  toLunar,
  type DualDateValue,
} from '@/utils/lunar'
import { PrayerFormDialog } from '../components/PrayerFormDialog'
import { PrayerText } from '../components/PrayerText'
import { ReaderMode } from '../components/ReaderMode'
import { useDeletePrayer, usePrayer, usePrayerFill, useSavePrayerFill } from '../hooks'
import { readLocalFill, saveLocalFill, type FillValues, type LocalFill } from '../localFill'
import {
  DATE_SLOTS,
  MAX_NOTE,
  MAX_VALUE,
  hasDateSlot,
  lunarDateValues,
  userSlots,
} from '../slots'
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
              : readLocalFill(data.id)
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
  initial: LocalFill
  approved: boolean
  loggedIn: boolean
  fillFailed: boolean
}

type SaveStatus = { at: 'info' | 'note'; result: 'saved' | 'failed' } | null

const EMPTY_DATE_VALUES = Object.fromEntries(DATE_SLOTS.map((name) => [name, '']))

function FillPanel({ prayer, initial, approved, loggedIn, fillFailed }: FillPanelProps) {
  const save = useSavePrayerFill()
  const [draft, setDraft] = useState<FillValues>(initial.values)
  const [note, setNote] = useState(initial.note)
  // Ngày cúng mặc định hôm nay theo âm lịch, chỉ để tính ô ngày âm, không lưu (DECISIONS #108)
  const [date, setDate] = useState<DualDateValue>(() => lunarToDualDate(toLunar(todayInVietnam())))
  const [reading, setReading] = useState(false)
  const [status, setStatus] = useState<SaveStatus>(null)

  const slots = useMemo(() => userSlots(prayer.content), [prayer.content])
  const showDate = useMemo(() => hasDateSlot(prayer.content), [prayer.content])
  const dateResult = useMemo(() => resolveDualDate(date), [date])
  const shown = useMemo(
    () => ({
      ...draft,
      ...(dateResult.status === 'full' ? lunarDateValues(dateResult.lunar) : EMPTY_DATE_VALUES),
    }),
    [draft, dateResult],
  )

  const change = (name: string, value: string) => {
    setDraft((d) => ({ ...d, [name]: value }))
    setStatus(null)
  }

  const submit = async (at: 'info' | 'note') => {
    // Ô để trống thì không lưu; ô của bài cũ (đã bị Admin đổi tên) vẫn giữ để không mất thông tin.
    // Ô ngày âm không bao giờ lưu.
    const values = Object.fromEntries(
      Object.entries(draft)
        .map(([k, v]) => [k, v.trim()] as const)
        .filter(([k, v]) => v !== '' && !(DATE_SLOTS as readonly string[]).includes(k)),
    )
    const cleanNote = note.trim() ? note : ''
    if (!approved) {
      saveLocalFill(prayer.id, values, cleanNote)
      setStatus({ at, result: 'saved' })
      return
    }
    try {
      await save.mutateAsync({ id: prayer.id, values, note: cleanNote || null })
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
      <Alert>{s.saveFailed}</Alert>
    ))

  const storageHint = (
    <>
      {!approved && s.storedOnDevice} {!loggedIn && s.loginToSync}
    </>
  )

  return (
    <>
      <SectionCard title={s.yourInfo} icon={UserRound}>
        {slots.length === 0 && !showDate ? (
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
            {showDate && (
              <DualDateInput
                label={s.ritualDate}
                value={date}
                onChange={setDate}
                hint={s.ritualDateHint}
              />
            )}
            {slots.length > 0 && (
              <>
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
              </>
            )}
          </form>
        )}
      </SectionCard>

      <SectionCard
        title={s.content}
        icon={ScrollText}
        action={
          <Button variant="secondary" className="shrink-0" onClick={() => setReading(true)}>
            <BookOpen aria-hidden="true" />
            {s.readerOpen}
          </Button>
        }
      >
        <PrayerText content={prayer.content} values={shown} className="text-lg leading-relaxed" />
      </SectionCard>

      {prayer.notes && (
        <SectionCard title={s.notes} icon={Info}>
          <PrayerText content={prayer.notes} className="leading-relaxed" />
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
            <Textarea
              rows={4}
              value={note}
              maxLength={MAX_NOTE}
              onChange={(e) => {
                setNote(e.target.value)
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
        <ReaderMode title={prayer.title} onClose={() => setReading(false)}>
          <PrayerText content={prayer.content} values={shown} />
        </ReaderMode>
      )}
    </>
  )
}
