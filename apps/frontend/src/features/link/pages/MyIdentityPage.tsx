import { Clock, Pencil, Search, UserCheck, UserX, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Alert } from '@/components/shared/Alert'
import { Badge } from '@/components/shared/Badge'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { SectionCard } from '@/components/shared/SectionCard'
import { Button } from '@/components/ui/button'
import { useMe } from '@/hooks/useMe'
import type { LinkRequest } from '@/types/api'
import { formatDate } from '@/utils/date'
import { linkErrorMessage as errorMessage } from '../api'
import { IdentitySearch } from '../components/IdentitySearch'
import { useLinkedMember, useMyLinkRequests, useUnlinkMe } from '../hooks'
import { linkStrings as s } from '../strings'

type CardProps = { title: string; icon: LucideIcon; badge?: ReactNode; children: ReactNode }

const Card = ({ title, icon, badge, children }: CardProps) => (
  <SectionCard title={title} icon={icon} action={badge}>
    <div className="flex flex-col gap-4">{children}</div>
  </SectionCard>
)

/** "Tôi là ai" (IDEA §6.3): xem trạng thái liên kết, gửi yêu cầu "Đây là tôi" hoặc hủy liên kết. */
export function MyIdentityPage() {
  const me = useMe()
  const mine = useMyLinkRequests()

  if (me.isPending || mine.isPending) {
    return (
      <div role="status" aria-label={s.page.loading} className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <div aria-hidden="true" className="h-40 animate-pulse rounded-card border border-border bg-surface shadow-card" />
      </div>
    )
  }
  if (me.isError || mine.isError) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-3">
        <Alert className="w-full">{s.page.loadFailed}</Alert>
        <Button
          variant="secondary"
          onClick={() => {
            void me.refetch()
            void mine.refetch()
          }}
        >
          {s.page.retry}
        </Button>
      </div>
    )
  }

  const memberId = me.data.memberId
  const pending = mine.data.find((r) => r.status === 'PENDING')
  // Yêu cầu gần nhất bị từ chối thì báo để User biết mà chọn lại
  const rejected = !pending && mine.data[0]?.status === 'REJECTED' ? mine.data[0] : undefined

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <p className="text-base text-text-muted">{s.page.intro}</p>
      {memberId != null ? (
        <LinkedCard memberId={memberId} />
      ) : pending ? (
        <PendingCard request={pending} />
      ) : (
        <>
          {rejected && (
            <Alert variant="info">
              {s.rejected(rejected.member.fullName, formatDate(rejected.decidedAt ?? rejected.createdAt))}
            </Alert>
          )}
          <SearchCard />
        </>
      )}
    </div>
  )
}

function LinkedCard({ memberId }: { memberId: number }) {
  const member = useLinkedMember(memberId)
  const unlink = useUnlinkMe()
  const [confirming, setConfirming] = useState(false)
  const name = member.data?.fullName ?? s.linked.notFoundName

  const close = () => {
    if (unlink.isPending) return
    unlink.reset()
    setConfirming(false)
  }

  return (
    <Card title={s.linked.title} icon={UserCheck} badge={<Badge tone="success">{s.linked.you}</Badge>}>
      <div>
        <p className="text-text-muted">{s.linked.description}</p>
        <p className="mt-1 text-xl font-bold [overflow-wrap:anywhere]">{name}</p>
      </div>
      <div className="flex flex-col gap-2 md:flex-row">
        <Button asChild>
          <Link to={`/thanh-vien/${memberId}`}>{s.linked.viewProfile}</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link to={`/thanh-vien/${memberId}/sua`}>
            <Pencil aria-hidden="true" />
            {s.linked.editProfile}
          </Link>
        </Button>
        <Button variant="secondary" className="md:ml-auto" onClick={() => setConfirming(true)}>
          <UserX aria-hidden="true" />
          {s.linked.unlink}
        </Button>
      </div>
      <ConfirmDialog
        open={confirming}
        danger
        title={s.linked.unlinkTitle}
        description={s.linked.unlinkDescription(name)}
        confirmLabel={s.linked.unlinkConfirm}
        cancelLabel={s.linked.unlinkCancel}
        loading={unlink.isPending}
        error={unlink.isError ? errorMessage(unlink.error) : null}
        onConfirm={() => unlink.mutate(undefined, { onSuccess: () => setConfirming(false) })}
        onCancel={close}
      />
    </Card>
  )
}

function PendingCard({ request }: { request: LinkRequest }) {
  return (
    <Card title={s.pending.title} icon={Clock} badge={<Badge tone="warning">{s.pending.badge}</Badge>}>
      <div>
        <p>{s.pending.description(request.member.fullName)}</p>
        <p className="text-sm text-text-muted">{s.pending.sentAt(formatDate(request.createdAt))}</p>
      </div>
      <p className="text-text-muted">{s.pending.hint}</p>
    </Card>
  )
}

function SearchCard() {
  return (
    <Card title={s.search.title} icon={Search}>
      <IdentitySearch />
    </Card>
  )
}
