import { useState } from 'react'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { isApproved } from '@/features/auth/routing'
import { useAuth } from '@/hooks/useAuth'
import { useTransferPrayerFills } from '../hooks'
import {
  clearLocalValues,
  localSignature,
  readDeclinedSignature,
  readLocalNotes,
  readLocalValues,
  removeLocalNote,
  writeDeclinedSignature,
} from '../localFill'
import { prayerStrings } from '../strings'

const s = prayerStrings.transfer

/**
 * Hỏi chuyển thông tin đã điền trên máy vào tài khoản khi người dùng đã duyệt đăng nhập mà máy còn dữ liệu
 * (DECISIONS #90, #110): bộ giá trị chung đè lên server, ghi chú theo từng bài. Từ chối thì nhớ chữ ký của dữ liệu
 * trên máy: chỉ hỏi lại khi dữ liệu đó thay đổi.
 */
export function FillTransferDialog() {
  const { user } = useAuth()
  const transfer = useTransferPrayerFills()
  const [handled, setHandled] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const active = isApproved(user) && !handled
  const values = active ? readLocalValues() : {}
  const notes = active ? readLocalNotes() : {}
  const signature = localSignature(values, notes)
  const open =
    Object.keys(values).length + Object.keys(notes).length > 0 && signature !== readDeclinedSignature()

  const decline = () => {
    writeDeclinedSignature(signature)
    setHandled(true)
  }

  const confirm = async () => {
    setError(null)
    try {
      await transfer.mutateAsync({ values, notes })
      clearLocalValues()
      Object.keys(notes).forEach((id) => removeLocalNote(Number(id)))
      setHandled(true)
    } catch {
      // Giữ bản trên máy để thử lại; gửi lại không sao vì mỗi lần đều ghi đè cùng giá trị
      setError(s.failed)
    }
  }

  return (
    <ConfirmDialog
      open={open}
      title={s.title}
      description={s.body}
      confirmLabel={s.confirm}
      cancelLabel={s.cancel}
      loading={transfer.isPending}
      error={error}
      onConfirm={() => void confirm()}
      onCancel={decline}
    />
  )
}
