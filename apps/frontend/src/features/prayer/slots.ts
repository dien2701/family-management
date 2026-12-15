import { lunarYearName, type LunarDate } from '@/utils/lunar'
import { prayerStrings } from './strings'

// Ô trống `{Tên ô}`: không chứa ngoặc nhọn hay xuống dòng. Phải khớp `SLOT` của PrayerService ở backend.
const SLOT = /\{([^{}\r\n]*)\}/g

export const MAX_SLOTS = 30
export const MAX_SLOT_NAME = 50
export const MAX_VALUE = 500
export const MAX_NOTES = 10000
export const MAX_NOTE = 2000
/** Chỗ trống hiện trong bài khi người dùng chưa điền. */
export const BLANK = '........'

/** Ô ngày âm do giao diện tự điền theo hôm nay, không cho gõ và không lưu (DECISIONS #108). */
export const DATE_SLOTS = ['Ngày âm', 'Tháng âm', 'Năm âm'] as const
const isDateSlot = (name: string) => (DATE_SLOTS as readonly string[]).includes(name)

/** Tên các ô trong bài, theo thứ tự xuất hiện, không trùng. Ô rỗng `{}` không tính. */
export function extractSlots(content: string): string[] {
  const names = new Set<string>()
  for (const m of content.matchAll(SLOT)) {
    const name = (m[1] ?? '').trim()
    if (name) names.add(name)
  }
  return [...names]
}

/** Các ô người dùng tự điền (bỏ ô ngày âm). */
export const userSlots = (content: string): string[] =>
  extractSlots(content).filter((name) => !isDateSlot(name))

/** Giá trị ba ô ngày âm: "mùng 5" / "15", "11" / "4 nhuận", "2026 (Bính Ngọ)". */
export function lunarDateValues(d: LunarDate): Record<string, string> {
  return {
    'Ngày âm': d.day <= 10 ? `mùng ${d.day}` : String(d.day),
    'Tháng âm': d.leap ? `${d.month} nhuận` : String(d.month),
    'Năm âm': `${d.year} (${lunarYearName(d.year)})`,
  }
}

/** Một đoạn chữ của bài đã thay giá trị: chữ thường, giá trị đã điền (làm nổi bật) hoặc chỗ trống. */
export type Piece = {
  kind: 'text' | 'value' | 'blank'
  text: string
  bold: boolean
  italic: boolean
}

// `**đậm**`, `_nghiêng_` (trong một dòng) và `{Tên ô}`. Trong chữ đậm/nghiêng vẫn có thể có ô.
const INLINE = /\*\*(.+?)\*\*|_([^_\r\n]+?)_|\{([^{}\r\n]*)\}/g

/** Tách bài thành các đoạn để hiển thị: áp định dạng và thay mỗi ô bằng giá trị (chưa điền thì `........`). */
export function toPieces(content: string, values: Record<string, string>): Piece[] {
  const out: Piece[] = []
  const walk = (text: string, bold: boolean, italic: boolean) => {
    let last = 0
    for (const m of text.matchAll(INLINE)) {
      if (m.index > last) out.push({ kind: 'text', text: text.slice(last, m.index), bold, italic })
      last = m.index + m[0].length
      if (m[1] !== undefined) walk(m[1], true, italic)
      else if (m[2] !== undefined) walk(m[2], bold, true)
      else {
        const name = (m[3] ?? '').trim()
        const value = name ? values[name]?.trim() : undefined
        if (!name) out.push({ kind: 'text', text: m[0], bold, italic })
        else if (value) out.push({ kind: 'value', text: value, bold, italic })
        else out.push({ kind: 'blank', text: BLANK, bold, italic })
      }
    }
    if (last < text.length) out.push({ kind: 'text', text: text.slice(last), bold, italic })
  }
  walk(content, false, false)
  return out
}

/** Lỗi nội dung theo quy tắc của backend (tên ô 1–50 ký tự, tối đa 30 ô khác nhau), hoặc `null` nếu hợp lệ. */
export function slotError(content: string): string | null {
  const names = new Set<string>()
  for (const m of content.matchAll(SLOT)) {
    const name = (m[1] ?? '').trim()
    if (!name || name.length > MAX_SLOT_NAME) return prayerStrings.form.slotNameLength
    names.add(name)
  }
  return names.size > MAX_SLOTS ? prayerStrings.form.slotCount : null
}

/** Một dòng chữ: cách căn theo ký hiệu đầu dòng `>> ` (giữa), `<< ` (trái), `- ` (thụt lề), không ký hiệu thì đều hai bên. */
export type TextLine = { align: 'center' | 'left' | 'justify'; indent: boolean; text: string }

/**
 * Khối hiển thị (DECISIONS #109): `## ` là tiêu đề mục, các dòng bắt đầu bằng `|` liền nhau là một bảng
 * (hàng đầu là tiêu đề cột), còn lại là nhóm dòng chữ; dòng trống tách nhóm.
 */
export type Block =
  | { kind: 'heading'; text: string }
  | { kind: 'table'; rows: string[][] }
  | { kind: 'text'; lines: TextLine[] }

const MARKERS: [string, Omit<TextLine, 'text'>][] = [
  ['>>', { align: 'center', indent: false }],
  ['<<', { align: 'left', indent: false }],
  ['- ', { align: 'left', indent: true }],
]

function toLine(raw: string): TextLine {
  const line = raw.trim()
  for (const [marker, style] of MARKERS) {
    if (line.startsWith(marker)) return { ...style, text: line.slice(marker.length).trim() }
  }
  return { align: 'justify', indent: false, text: line }
}

const toCells = (line: string) =>
  line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

/** Tách bài hoặc Lưu ý thành các khối theo dòng. */
export function toBlocks(content: string): Block[] {
  const blocks: Block[] = []
  let text: TextLine[] | null = null
  let table: string[][] | null = null
  for (const raw of content.split(/\r?\n/)) {
    const line = raw.trim()
    if (line.startsWith('|')) {
      text = null
      if (!table) blocks.push({ kind: 'table', rows: (table = []) })
      table.push(toCells(line))
      continue
    }
    table = null
    if (!line) text = null
    else if (line.startsWith('## ')) {
      text = null
      blocks.push({ kind: 'heading', text: line.slice(3).trim() })
    } else {
      if (!text) blocks.push({ kind: 'text', lines: (text = []) })
      text.push(toLine(line))
    }
  }
  return blocks
}

/**
 * Cột căn giữa khi mọi ô dưới hàng tiêu đề đều ngắn (số thứ tự, ✓, "Tùy nghi").
 * ponytail: đoán theo độ dài ô; cần căn tay từng cột thì thêm cú pháp `|:-:|`.
 */
export function centeredColumns(rows: string[][]): boolean[] {
  const width = Math.max(0, ...rows.map((r) => r.length))
  return Array.from({ length: width }, (_, c) =>
    rows.slice(1).every((r) => (r[c] ?? '').length <= 8),
  )
}
