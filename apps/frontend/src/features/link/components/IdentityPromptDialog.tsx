import { useState } from 'react'
import { toast } from 'sonner'
import { ModalDialog } from '@/components/shared/ModalDialog'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { isApproved } from '@/features/auth/routing'
import { useAuth } from '@/hooks/useAuth'
import { useMe } from '@/hooks/useMe'
import { useDismissIdentityPrompt, useMyLinkRequests } from '../hooks'
import { linkStrings } from '../strings'
import { IdentitySearch } from './IdentitySearch'

const s = linkStrings.prompt

/**
 * Hỏi "Tôi là ai" một lần mỗi lần mở app (DECISIONS #107): tài khoản đã duyệt, chưa liên kết, không có yêu cầu chờ
 * và chưa tích "Không nhắc lại". `closed` nằm trong state của AppShell nên tải lại trang hoặc đăng nhập lại sẽ hỏi lại.
 */
export function IdentityPromptDialog() {
  const { user } = useAuth()
  const approved = isApproved(user)
  const me = useMe()
  const mine = useMyLinkRequests(approved)
  const dismiss = useDismissIdentityPrompt()
  const [closed, setClosed] = useState(false)
  const [dontAsk, setDontAsk] = useState(false)

  const open =
    approved &&
    !closed &&
    me.data != null &&
    me.data.memberId == null &&
    !me.data.identityPromptDismissed &&
    mine.data != null &&
    !mine.data.some((r) => r.status === 'PENDING')

  const finish = (notListed: boolean) => {
    if (dontAsk) dismiss.mutate()
    if (notListed) toast.info(s.notListedNotice, { duration: 8000 })
    setClosed(true)
  }

  return (
    <ModalDialog open={open} title={s.title} onClose={() => finish(false)}>
      <p className="shrink-0 text-text-muted">{s.intro}</p>
      <IdentitySearch onSent={() => setClosed(true)} />
      {/* Chân luôn hiện dưới danh sách (danh sách tự cuộn), không phải cuộn hết thành viên mới bấm được */}
      <div className="flex shrink-0 flex-col gap-2 border-t border-border pt-2">
        <Checkbox label={s.dontAskAgain} checked={dontAsk} onChange={(e) => setDontAsk(e.target.checked)} />
        <div className="flex flex-col gap-2 md:flex-row md:justify-end">
          <Button variant="secondary" onClick={() => finish(true)}>
            {s.notListed}
          </Button>
          <Button variant="ghost" onClick={() => finish(false)}>
            {s.later}
          </Button>
        </div>
      </div>
    </ModalDialog>
  )
}
