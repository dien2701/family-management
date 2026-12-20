import { textToHtml } from './richText'

// Thông tin đã điền của khách và tài khoản chưa duyệt, lưu trên máy (DECISIONS #90, #110):
// - `tocpha.prayerValues`: một bộ giá trị chung mọi bài, tên ô → giá trị;
// - `tocpha.prayerNotes`: ghi chú riêng (HTML) theo từng bài, `prayerId` → HTML.
// Mọi đọc/ghi bọc try/catch vì localStorage có thể bị chặn.
export type FillValues = Record<string, string>
export type LocalNotes = Record<string, string>

const VALUES_KEY = 'tocpha.prayerValues'
const NOTES_KEY = 'tocpha.prayerNotes'
const DECLINED_KEY = 'tocpha.prayerFillsDeclined'
/** Khóa cũ (Đợt 44–55): `prayerId` → { tên ô → giá trị, `{note}` → ghi chú chữ thường }. */
const OLD_KEY = 'tocpha.prayerFills'
const OLD_NOTE_KEY = '{note}'

function isStringMap(value: unknown): value is Record<string, string> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((v) => typeof v === 'string')
  )
}

function readMap(key: string): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? '{}')
    return isStringMap(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

function writeMap(key: string, map: Record<string, string>) {
  try {
    if (Object.keys(map).length === 0) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(map))
  } catch {
    // Không ghi được (chế độ riêng tư, hết dung lượng): bỏ qua, người dùng vẫn đọc được bài
  }
}

/**
 * Gộp khóa cũ (điền riêng từng bài) sang bộ chung một lần: không có giờ lưu nên bài sau đè bài trước;
 * ghi chú chữ thường đổi sang HTML. Giá trị đã có ở khóa mới được giữ.
 */
function migrateOld() {
  let raw: string | null
  try {
    raw = localStorage.getItem(OLD_KEY)
  } catch {
    return
  }
  if (raw === null) return
  let parsed: unknown = {}
  try {
    parsed = JSON.parse(raw)
  } catch {
    // Hỏng thì bỏ
  }
  const values: FillValues = {}
  const notes: LocalNotes = {}
  if (typeof parsed === 'object' && parsed !== null) {
    for (const [id, entry] of Object.entries(parsed)) {
      if (!isStringMap(entry)) continue
      for (const [name, value] of Object.entries(entry)) {
        if (name === OLD_NOTE_KEY) {
          if (value.trim()) notes[id] = textToHtml(value)
        } else if (value.trim()) {
          values[name] = value
        }
      }
    }
  }
  writeMap(VALUES_KEY, { ...values, ...readMap(VALUES_KEY) })
  writeMap(NOTES_KEY, { ...notes, ...readMap(NOTES_KEY) })
  try {
    localStorage.removeItem(OLD_KEY)
  } catch {
    // Không xóa được thì lần sau gộp lại, giá trị mới vẫn thắng
  }
}

export function readLocalValues(): FillValues {
  migrateOld()
  return readMap(VALUES_KEY)
}

export function readLocalNotes(): LocalNotes {
  migrateOld()
  return readMap(NOTES_KEY)
}

export const readLocalNote = (prayerId: number): string => readLocalNotes()[String(prayerId)] ?? ''

/** Đặt hoặc xóa (giá trị rỗng) các ô của một bài trong bộ chung trên máy. */
export function saveLocalValues(slots: string[], draft: FillValues) {
  const values = readLocalValues()
  for (const name of slots) {
    const value = draft[name]?.trim()
    if (value) values[name] = value
    else delete values[name]
  }
  writeMap(VALUES_KEY, values)
}

/** Ghi chú rỗng thì xóa mục của bài. */
export function saveLocalNote(prayerId: number, html: string) {
  const notes = readLocalNotes()
  if (html) notes[String(prayerId)] = html
  else delete notes[String(prayerId)]
  writeMap(NOTES_KEY, notes)
}

export function clearLocalValues() {
  writeMap(VALUES_KEY, {})
}

export function removeLocalNote(prayerId: number) {
  saveLocalNote(prayerId, '')
}

const sortedEntries = (map: Record<string, string>) =>
  Object.entries(map).sort(([a], [b]) => a.localeCompare(b))

/** Chữ ký dữ liệu trên máy, ổn định theo thứ tự khóa, để nhớ "không chuyển" tới khi dữ liệu đổi. */
export function localSignature(values: FillValues, notes: LocalNotes): string {
  return JSON.stringify([sortedEntries(values), sortedEntries(notes)])
}

export function readDeclinedSignature(): string | null {
  try {
    return localStorage.getItem(DECLINED_KEY)
  } catch {
    return null
  }
}

export function writeDeclinedSignature(signature: string) {
  try {
    localStorage.setItem(DECLINED_KEY, signature)
  } catch {
    // Không nhớ được thì lần sau hỏi lại, không sao
  }
}
