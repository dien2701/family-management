import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ME_KEY } from '@/hooks/useMe'
import { linkApi } from './api'

const MINE_KEY = ['link-requests', 'mine'] as const

/** Các yêu cầu "Đây là tôi" của tài khoản này, mới nhất trước. */
export function useMyLinkRequests(enabled = true) {
  return useQuery({
    queryKey: MINE_KEY,
    enabled,
    queryFn: linkApi.myRequests,
    // Admin có thể vừa duyệt hoặc từ chối ở nơi khác
    staleTime: 5_000,
    refetchOnWindowFocus: true,
  })
}

/** Hồ sơ của thành viên đang liên kết (dùng chung khóa với trang hồ sơ nên không tải thừa). */
export function useLinkedMember(memberId: number | undefined) {
  return useQuery({
    queryKey: ['members', memberId],
    queryFn: () => linkApi.getMember(memberId!),
    enabled: memberId !== undefined,
  })
}

export function useCreateLinkRequest() {
  const queryClient = useQueryClient()
  return useMutation({
    meta: { successMessage: 'Đã gửi yêu cầu liên kết, chờ Quản trị viên duyệt.' },
    mutationFn: (memberId: number) => linkApi.createRequest(memberId),
    // Lỗi 409 (đã có yêu cầu, thành viên vừa được người khác nhận) cũng cần tải lại cho khớp máy chủ
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: MINE_KEY }),
        queryClient.invalidateQueries({ queryKey: ME_KEY }),
      ]),
  })
}

export function useUnlinkMe() {
  const queryClient = useQueryClient()
  return useMutation({
    meta: { successMessage: 'Đã hủy liên kết.' },
    mutationFn: linkApi.unlink,
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ME_KEY }),
        queryClient.invalidateQueries({ queryKey: MINE_KEY }),
        // Hồ sơ vừa mất dấu "Đây là bạn" và quyền sửa
        queryClient.invalidateQueries({ queryKey: ['members'] }),
      ]),
  })
}

/** "Không nhắc lại" hộp thoại "Tôi là ai" (DECISIONS #107). */
export function useDismissIdentityPrompt() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: linkApi.dismissPrompt,
    onSuccess: (me) => queryClient.setQueryData(ME_KEY, me),
  })
}
