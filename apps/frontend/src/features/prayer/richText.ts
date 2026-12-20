import type { CSSProperties } from 'react'

// Quy tắc định dạng bài khấn (DECISIONS #110). Bộ lọc thật nằm ở backend (PrayerHtml.java); ở đây dùng để dựng
// HTML thành phần tử React, lọc khi dán từ Word và dựng thanh công cụ. Giá trị lưu phải khớp backend.

/** Bảng màu chữ. Giá trị lưu là mã hex; khi hiển thị đổi sang biến CSS để chế độ tối đọc được. */
export const TEXT_COLORS = [
  { label: 'Đen', value: '#1f2937', cssVar: '--prayer-ink' },
  { label: 'Xám', value: '#6b7280', cssVar: '--prayer-gray' },
  { label: 'Đỏ đậm', value: '#8b1a1a', cssVar: '--prayer-maroon' },
  { label: 'Đỏ', value: '#c5221f', cssVar: '--prayer-red' },
  { label: 'Cam', value: '#c2410c', cssVar: '--prayer-orange' },
  { label: 'Vàng nâu', value: '#8a6100', cssVar: '--prayer-gold' },
  { label: 'Xanh lá', value: '#1f7a45', cssVar: '--prayer-green' },
  { label: 'Xanh dương', value: '#0b6fb3', cssVar: '--prayer-blue' },
  { label: 'Xanh đậm', value: '#24466f', cssVar: '--prayer-navy' },
  { label: 'Tím', value: '#6d4aa8', cssVar: '--prayer-purple' },
] as const

/** Bảng màu tô nền. */
export const HIGHLIGHT_COLORS = [
  { label: 'Vàng', value: '#fef3c7', cssVar: '--prayer-hl-yellow' },
  { label: 'Kem', value: '#f3e6c8', cssVar: '--prayer-hl-cream' },
  { label: 'Hồng', value: '#fdecea', cssVar: '--prayer-hl-red' },
  { label: 'Cam nhạt', value: '#ffedd5', cssVar: '--prayer-hl-orange' },
  { label: 'Xanh lá nhạt', value: '#e6f6ec', cssVar: '--prayer-hl-green' },
  { label: 'Xanh nhạt', value: '#e4ecf6', cssVar: '--prayer-hl-blue' },
  { label: 'Tím nhạt', value: '#ede8f7', cssVar: '--prayer-hl-purple' },
  { label: 'Xám nhạt', value: '#eceff3', cssVar: '--prayer-hl-gray' },
] as const

/** Font: giá trị lưu có font dự phòng. Tên đầu tiên (chữ thường) dùng để nhận font khi dán. */
export const FONTS = [
  { label: 'Be Vietnam Pro', value: "'Be Vietnam Pro', sans-serif" },
  { label: 'Times New Roman', value: "'Times New Roman', serif" },
  { label: 'Arial', value: 'Arial, sans-serif' },
] as const

/** Cỡ chữ theo em so với chữ của bài, để A−/A+ và Đọc chữ to vẫn phóng to được. Không chọn = 100%. */
export const FONT_SIZES = [
  { label: '75%', value: '0.75em' },
  { label: '90%', value: '0.9em' },
  { label: '115%', value: '1.15em' },
  { label: '130%', value: '1.3em' },
  { label: '150%', value: '1.5em' },
  { label: '200%', value: '2em' },
] as const

/** Giãn dòng; không chọn = 1,6 như mặc định của bài. */
export const LINE_HEIGHTS = [
  { label: '1,0', value: '1' },
  { label: '1,3', value: '1.3' },
  { label: '2,0', value: '2' },
  { label: '2,5', value: '2.5' },
] as const

/** Mỗi nấc thụt lề 2em, tối đa 8 nấc. */
export const INDENT_STEP_EM = 2
export const MAX_INDENT = 8

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/
const RGB = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/
const EM = /^(\d{1,2}(?:\.\d{1,3})?)em$/
const NUMBER = /^\d(?:\.\d{1,3})?$/

/** Màu về dạng `#rrggbb` chữ thường, hoặc `null` nếu không đọc được. */
export function normalizeColor(raw: string): string | null {
  const v = raw.trim().toLowerCase()
  if (HEX.test(v)) {
    return v.length === 4 ? `#${[...v.slice(1)].map((c) => c + c).join('')}` : v
  }
  const m = RGB.exec(v)
  if (!m) return null
  return `#${m
    .slice(1, 4)
    .map((n) => Math.min(255, Number(n)).toString(16).padStart(2, '0'))
    .join('')}`
}

const findColor = (palette: readonly { value: string; cssVar: string }[], raw: string) => {
  const hex = normalizeColor(raw)
  return palette.find((c) => c.value === hex)
}

const fontOf = (raw: string) => {
  const first = (raw.split(',')[0] ?? '').replace(/["']/g, '').trim().toLowerCase()
  return FONTS.find((f) => f.label.toLowerCase() === first)
}

const emWithin = (v: string, min: number, max: number) => {
  const m = EM.exec(v)
  return m && Number(m[1]) >= min && Number(m[1]) <= max ? v : null
}

/**
 * Giá trị đã chuẩn hóa của một khai báo CSS cho phép, hoặc `null` nếu bỏ. Màu chỉ nhận màu trong bảng; cỡ chữ và
 * thụt lề chỉ nhận đơn vị em (cỡ pt, cm của Word bị bỏ khi dán).
 */
export function cleanDeclaration(prop: string, raw: string): string | null {
  const v = raw.trim().toLowerCase()
  switch (prop) {
    case 'text-align':
      return ['left', 'center', 'right', 'justify'].includes(v) ? v : null
    case 'color':
      return findColor(TEXT_COLORS, v)?.value ?? null
    case 'background-color':
      return findColor(HIGHLIGHT_COLORS, v)?.value ?? null
    case 'font-family':
      return fontOf(raw)?.value ?? null
    case 'font-size':
      return emWithin(v, 0.5, 3)
    case 'margin-left':
      return emWithin(v, 0, 20)
    case 'line-height':
      return NUMBER.test(v) && Number(v) >= 1 && Number(v) <= 3 ? v : null
    default:
      return null
  }
}

/** Các khai báo cho phép trong thuộc tính `style`, theo thứ tự gặp. */
export function cleanStyle(style: string): [string, string][] {
  const out: [string, string][] = []
  for (const decl of style.split(';')) {
    const colon = decl.indexOf(':')
    if (colon < 0) continue
    const prop = decl.slice(0, colon).trim().toLowerCase()
    const value = cleanDeclaration(prop, decl.slice(colon + 1))
    if (value !== null) out.push([prop, value])
  }
  return out
}

const CAMEL: Record<string, keyof CSSProperties> = {
  'text-align': 'textAlign',
  color: 'color',
  'background-color': 'backgroundColor',
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'margin-left': 'marginLeft',
  'line-height': 'lineHeight',
}

/** Style React để hiển thị: màu trong bảng đổi sang biến CSS (sáng/tối/in đều đọc được). */
export function toReactStyle(style: string): CSSProperties | undefined {
  const decls = cleanStyle(style)
  if (decls.length === 0) return undefined
  const out: Record<string, string> = {}
  for (const [prop, value] of decls) {
    const palette = prop === 'color' ? TEXT_COLORS : prop === 'background-color' ? HIGHLIGHT_COLORS : null
    const color = palette && findColor(palette, value)
    out[CAMEL[prop] as string] = color ? `var(${color.cssVar})` : value
  }
  return out as CSSProperties
}

/**
 * Lọc HTML dán từ Word trước khi vào trình soạn: bỏ mọi khai báo CSS không cho phép (màu ngoài bảng, cỡ pt,
 * lề cm, mso-…). Thẻ không hỗ trợ (ảnh, hộp chữ) trình soạn tự bỏ vì không có node tương ứng.
 */
export function cleanPastedHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  doc.querySelectorAll('img, svg, style, script, xml, o\\:p').forEach((el) => el.remove())
  doc.querySelectorAll<HTMLElement>('[style]').forEach((el) => {
    const style = cleanStyle(el.getAttribute('style') ?? '')
      .map(([p, v]) => `${p}: ${v}`)
      .join('; ')
    if (style) el.setAttribute('style', style)
    else el.removeAttribute('style')
  })
  return doc.body.innerHTML
}

/** Phần chữ thuần của HTML (kiểm tra bắt buộc nhập). */
export function htmlText(html: string): string {
  return new DOMParser().parseFromString(html, 'text/html').body.textContent ?? ''
}

/** Phần chữ của từng đoạn định dạng; ô `{Tên ô}` phải nằm trọn trong một đoạn (khớp PrayerHtml.textRuns). */
export function textRuns(html: string): string[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT)
  const runs: string[] = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) runs.push(node.nodeValue ?? '')
  return runs
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Chữ thường (ghi chú cũ trên máy) sang HTML: mỗi dòng một đoạn. */
export function textToHtml(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join('')
}
