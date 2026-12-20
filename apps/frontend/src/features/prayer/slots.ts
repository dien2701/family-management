import { lunarYearName, type LunarDate } from '@/utils/lunar'
import { textRuns } from './richText'
import { prayerStrings } from './strings'

// Ô trống `{Tên ô}`: không chứa ngoặc nhọn hay xuống dòng. Phải khớp `SLOT` của PrayerService ở backend.
export const SLOT = /\{([^{}\r\n]*)\}/g

export const MAX_SLOTS = 30
export const MAX_SLOT_NAME = 50
export const MAX_VALUE = 500
/** Giới hạn độ dài HTML (DECISIONS #110), khớp backend. */
export const MAX_CONTENT = 60000
export const MAX_NOTES = 40000
export const MAX_NOTE = 10000
/** Chỗ trống hiện trong bài khi người dùng chưa điền. */
export const BLANK = '........'

/** Ô ngày âm do giao diện tự điền theo hôm nay, không cho gõ và không lưu (DECISIONS #108). */
export const DATE_SLOTS = ['Ngày âm', 'Tháng âm', 'Năm âm'] as const
export const isDateSlot = (name: string) => (DATE_SLOTS as readonly string[]).includes(name)

/**
 * Tên các ô trong nội dung và Lưu ý (HTML), theo thứ tự xuất hiện, không trùng. Ô phải gõ liền một kiểu định dạng
 * (nằm trọn trong một đoạn chữ) mới nhận ra (DECISIONS #110). Ô rỗng `{}` không tính.
 */
export function extractSlots(...htmls: (string | null | undefined)[]): string[] {
  const names = new Set<string>()
  for (const html of htmls) {
    if (!html) continue
    for (const run of textRuns(html)) {
      for (const m of run.matchAll(SLOT)) {
        const name = (m[1] ?? '').trim()
        if (name) names.add(name)
      }
    }
  }
  return [...names]
}

/** Các ô người dùng tự điền (bỏ ô ngày âm). */
export const userSlots = (content: string, notes?: string | null): string[] =>
  extractSlots(content, notes).filter((name) => !isDateSlot(name))

/** Giá trị ba ô ngày âm: "mùng 5" / "15", "11" / "4 nhuận", "2026 (Bính Ngọ)". */
export function lunarDateValues(d: LunarDate): Record<string, string> {
  return {
    'Ngày âm': d.day <= 10 ? `mùng ${d.day}` : String(d.day),
    'Tháng âm': d.leap ? `${d.month} nhuận` : String(d.month),
    'Năm âm': `${d.year} (${lunarYearName(d.year)})`,
  }
}

/**
 * Lỗi ô theo quy tắc của backend (tên ô 1–50 ký tự, nội dung và Lưu ý cộng lại tối đa 30 ô khác nhau),
 * hoặc `null` nếu hợp lệ.
 */
export function slotError(content: string, notes?: string | null): string | null {
  const names = new Set<string>()
  for (const html of [content, notes]) {
    if (!html) continue
    for (const run of textRuns(html)) {
      for (const m of run.matchAll(SLOT)) {
        const name = (m[1] ?? '').trim()
        if (!name || name.length > MAX_SLOT_NAME) return prayerStrings.form.slotNameLength
        names.add(name)
      }
    }
  }
  return names.size > MAX_SLOTS ? prayerStrings.form.slotCount : null
}
