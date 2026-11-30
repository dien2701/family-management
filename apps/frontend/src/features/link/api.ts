import { api, ApiError } from '@/services/client'
import type { LinkRequest, Me, MemberDetail } from '@/types/api'
import { linkStrings } from './strings'

/** Phía User của liên kết "Tôi là ai"; phần duyệt của Admin nằm ở `features/admin`. */
export const linkApi = {
  createRequest: (memberId: number) => api.post<LinkRequest>('/link-requests', { memberId }),
  myRequests: () => api.get<LinkRequest[]>('/link-requests/mine'),
  unlink: () => api.delete<void>('/me/member-link'),
  getMember: (id: number) => api.get<MemberDetail>(`/members/${id}`),
  dismissPrompt: () => api.post<Me>('/me/identity-prompt/dismiss'),
}

export function linkErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return (error.code && linkStrings.errors[error.code]) || error.message
  return linkStrings.genericError
}
