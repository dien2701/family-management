import { Search } from 'lucide-react'
import { useState } from 'react'
import { Alert } from '@/components/shared/Alert'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { MemberIdentity } from '@/components/shared/MemberIdentity'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useMemberSearch } from '@/hooks/useMemberSearch'
import type { MemberSummary } from '@/types/api'
import { linkErrorMessage } from '../api'
import { useCreateLinkRequest } from '../hooks'
import { linkStrings as s } from '../strings'

/** Tìm thành viên và gửi yêu cầu "Đây là tôi"; dùng ở trang Tôi là ai và hộp thoại hỏi sau đăng ký (DECISIONS #107). */
export function IdentitySearch({ onSent }: { onSent?: () => void }) {
  const [query, setQuery] = useState('')
  const [target, setTarget] = useState<MemberSummary | null>(null)
  const search = useMemberSearch(useDebouncedValue(query))
  const create = useCreateLinkRequest()
  const members = search.data?.items ?? []
  const total = search.data?.totalElements ?? 0

  const close = () => {
    if (create.isPending) return
    create.reset()
    setTarget(null)
  }

  // min-h-0 + flex-auto: trong hộp thoại, chỉ danh sách co lại và cuộn, ô tìm và chân hộp thoại đứng yên
  return (
    <div className="flex min-h-0 flex-auto flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="identity-search" className="text-base font-medium">
          {s.search.label}
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <Input
            id="identity-search"
            type="search"
            value={query}
            placeholder={s.search.placeholder}
            autoComplete="off"
            className="pl-10"
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {search.isError ? (
        <div className="flex flex-col items-start gap-3">
          <Alert className="w-full">{s.search.loadFailed}</Alert>
          <Button variant="secondary" onClick={() => void search.refetch()}>
            {s.page.retry}
          </Button>
        </div>
      ) : search.isPending ? (
        <p role="status" className="py-6 text-center text-text-muted">
          {s.search.loading}
        </p>
      ) : members.length === 0 ? (
        <p className="py-6 text-center text-text-muted">{query.trim() ? s.search.noMatch : s.search.empty}</p>
      ) : (
        <>
          <ul
            aria-label={s.search.results}
            className="max-h-[60dvh] min-h-0 overflow-y-auto overscroll-contain rounded-field border border-border [scrollbar-color:var(--color-text-muted)_transparent] [scrollbar-width:thin]"
          >
            {members.map((member) => (
              <li
                key={member.id}
                className="flex flex-col gap-3 border-b border-border p-3 last:border-b-0 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0">
                  <MemberIdentity member={member} />
                </div>
                <Button
                  variant="secondary"
                  aria-label={s.search.thisIsMeFor(member.fullName)}
                  className="md:shrink-0"
                  onClick={() => setTarget(member)}
                >
                  {s.search.thisIsMe}
                </Button>
              </li>
            ))}
          </ul>
          {total > members.length && (
            <p className="text-sm text-text-muted tabular-nums">{s.search.truncated(members.length, total)}</p>
          )}
        </>
      )}

      <ConfirmDialog
        open={target !== null}
        title={s.confirm.title}
        description={target ? s.confirm.description(target.fullName) : ''}
        confirmLabel={s.confirm.confirm}
        cancelLabel={s.confirm.cancel}
        loading={create.isPending}
        error={create.isError ? linkErrorMessage(create.error) : null}
        onConfirm={() => target && create.mutate(target.id, {
            onSuccess: () => {
              setTarget(null)
              onSent?.()
            },
          })}
        onCancel={close}
      />
    </div>
  )
}
