import {
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query'
import type { Prayer, PrayerFill, PrayerRequest } from '@/types/api'
import { prayerApi } from './api'
import { DATE_SLOTS, extractSlots, userSlots } from './slots'

const PRAYER_KEY = ['prayers'] as const

export function usePrayers() {
  return useQuery({ queryKey: [...PRAYER_KEY, 'list'], queryFn: prayerApi.list })
}

const detailKey = (id: number) => [...PRAYER_KEY, 'detail', id] as const

export function usePrayer(id: number) {
  return useQuery({
    queryKey: detailKey(id),
    queryFn: () => prayerApi.get(id),
    enabled: Number.isInteger(id) && id > 0,
    // 404 là kết quả (bài đã bị xóa), thử lại cũng vô ích
    retry: false,
  })
}

/**
 * Tên ô đã dùng ở mọi bài (nội dung và Lưu ý) cùng ba ô ngày âm, xếp A–Z, cho nút "Chèn ô" (DECISIONS #110).
 * Đọc chi tiết từng bài qua cùng khóa cache với trang chi tiết.
 */
export function useAllSlotNames(): string[] {
  const list = usePrayers()
  return useQueries({
    queries: (list.data ?? []).map((p) => ({ queryKey: detailKey(p.id), queryFn: () => prayerApi.get(p.id) })),
    combine: combineSlotNames,
  })
}

function combineSlotNames(results: { data?: Prayer }[]): string[] {
  const names = new Set<string>(DATE_SLOTS)
  for (const { data } of results) if (data) for (const n of extractSlots(data.content, data.notes)) names.add(n)
  return [...names].sort((a, b) => a.localeCompare(b, 'vi'))
}

async function fetchAllPrayers(queryClient: QueryClient): Promise<Prayer[]> {
  const list = await queryClient.fetchQuery({ queryKey: [...PRAYER_KEY, 'list'], queryFn: prayerApi.list })
  return Promise.all(
    list.map((p) => queryClient.fetchQuery({ queryKey: detailKey(p.id), queryFn: () => prayerApi.get(p.id) })),
  )
}

/**
 * Chuyển thông tin đã điền trên máy vào tài khoản (DECISIONS #90, #110): bộ giá trị chung đè lên server qua các bài
 * có ô cùng tên (mỗi tên gửi một lần), ghi chú gửi theo từng bài. Tên ô không còn ở bài nào và ghi chú của bài đã xóa
 * thì bỏ.
 */
export function useTransferPrayerFills() {
  const queryClient = useQueryClient()
  return useMutation({
    meta: { successMessage: 'Đã chuyển thông tin vào tài khoản.' },
    mutationFn: async ({ values, notes }: { values: Record<string, string>; notes: Record<string, string> }) => {
      const remaining = new Set(Object.keys(values))
      for (const prayer of await fetchAllPrayers(queryClient)) {
        const slots = new Set(userSlots(prayer.content, prayer.notes))
        const subset = Object.fromEntries(
          Object.entries(values).filter(([name]) => slots.has(name) && remaining.has(name)),
        )
        const note = notes[String(prayer.id)]
        if (Object.keys(subset).length === 0 && note === undefined) continue
        await prayerApi.saveFill(prayer.id, { values: subset, note: note ?? null })
        Object.keys(subset).forEach((name) => remaining.delete(name))
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [...PRAYER_KEY, 'fill'] }),
  })
}

/** Thông tin đã điền trên server (bộ giá trị chung + ghi chú của bài), chỉ cho tài khoản đã duyệt. */
export function usePrayerFill(id: number, enabled: boolean) {
  return useQuery({
    queryKey: [...PRAYER_KEY, 'fill', id],
    queryFn: () => prayerApi.getFill(id),
    enabled: enabled && Number.isInteger(id) && id > 0,
    retry: false,
  })
}

function useAfterPrayerChange() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: PRAYER_KEY })
}

export function useCreatePrayer() {
  const done = useAfterPrayerChange()
  return useMutation({
    meta: { successMessage: 'Đã thêm bài khấn.' },
    mutationFn: (input: PrayerRequest) => prayerApi.create(input),
    onSuccess: done,
  })
}

export function useUpdatePrayer() {
  const done = useAfterPrayerChange()
  return useMutation({
    meta: { successMessage: 'Đã cập nhật bài khấn.' },
    mutationFn: ({ id, input }: { id: number; input: PrayerRequest }) =>
      prayerApi.update(id, input),
    onSuccess: done,
  })
}

export function useDeletePrayer() {
  const done = useAfterPrayerChange()
  return useMutation({
    meta: { successMessage: 'Đã xóa bài khấn.' },
    mutationFn: (id: number) => prayerApi.remove(id),
    onSuccess: done,
  })
}

export function useSavePrayerFill() {
  const queryClient = useQueryClient()
  return useMutation({
    meta: { successMessage: 'Đã lưu thông tin điền.' },
    mutationFn: ({ id, ...body }: PrayerFill & { id: number }) => prayerApi.saveFill(id, body),
    onSuccess: (data, { id }) => {
      // Giá trị dùng chung mọi bài: chép bộ mới sang bản đã tải của các bài khác, ghi chú giữ theo bài
      queryClient.setQueriesData<PrayerFill>({ queryKey: [...PRAYER_KEY, 'fill'] }, (old) =>
        old ? { ...old, values: data.values } : old,
      )
      queryClient.setQueryData([...PRAYER_KEY, 'fill', id], data)
    },
  })
}
