import { createElement, useMemo, type ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { toReactStyle } from '../richText'
import { BLANK, SLOT } from '../slots'

type PrayerTextProps = {
  /** HTML đã lọc của bài, Lưu ý hoặc ghi chú (DECISIONS #110). Ô viết `{Tên ô}` trong phần chữ. */
  content: string
  /** Giá trị các ô; không truyền thì không thay ô (ghi chú riêng). */
  values?: Record<string, string>
  /** Hệ số cỡ chữ so với khung chứa (nút A− / A+). */
  scale?: number
  className?: string
}

/** Thẻ được dựng lại; thẻ khác bỏ vỏ, giữ nội dung (backend đã lọc, đây là lớp phòng thủ thứ hai). */
const TAGS: Record<string, string> = {
  p: 'p',
  br: 'br',
  strong: 'strong',
  b: 'strong',
  em: 'em',
  i: 'em',
  u: 'u',
  s: 's',
  sub: 'sub',
  sup: 'sup',
  span: 'span',
  mark: 'mark',
  ul: 'ul',
  ol: 'ol',
  li: 'li',
  table: 'table',
  thead: 'thead',
  tbody: 'tbody',
  tr: 'tr',
  th: 'th',
  td: 'td',
}

/** Thẻ không được chứa chữ trắng trực tiếp (React báo lỗi lồng thẻ). */
const NO_TEXT = new Set(['table', 'thead', 'tbody', 'tr', 'ul', 'ol'])

const smallInt = (raw: string | null) => (raw && /^[1-9]\d?$/.test(raw) ? Number(raw) : undefined)

/**
 * Hiển thị bài khấn, Lưu ý hoặc ghi chú đúng như soạn (DECISIONS #110), không dùng `dangerouslySetInnerHTML`:
 * HTML được dựng lại thành phần tử React theo danh sách thẻ và CSS cho phép. Chữ người dùng điền và ngày âm in
 * nghiêng, đậm vừa, màu nhấn; ô chưa điền hiện "........" màu phụ (DECISIONS #108).
 */
export function PrayerText({ content, values, scale, className }: PrayerTextProps) {
  const body = useMemo(() => new DOMParser().parseFromString(content, 'text/html').body, [content])
  return (
    <div className={cn('prayer-doc', className)} style={scale ? { fontSize: `${scale}em` } : undefined}>
      {renderChildren(body, values, '')}
    </div>
  )
}

function renderChildren(parent: Node, values: Record<string, string> | undefined, key: string): ReactNode[] {
  const out: ReactNode[] = []
  const skipBlank = parent instanceof Element && NO_TEXT.has(parent.tagName.toLowerCase())
  parent.childNodes.forEach((node, i) => {
    const k = `${key}.${i}`
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue ?? ''
      if (skipBlank && !text.trim()) return
      out.push(...renderText(text, values, k))
    } else if (node instanceof Element) {
      out.push(renderElement(node, values, k))
    }
  })
  return out
}

function renderElement(el: Element, values: Record<string, string> | undefined, key: string): ReactNode {
  const name = el.tagName.toLowerCase()
  const tag = TAGS[name]
  if (!tag) return <span key={key}>{renderChildren(el, values, key)}</span>
  if (tag === 'br') return <br key={key} />
  const props: Record<string, unknown> = { key, style: toReactStyle(el.getAttribute('style') ?? '') }
  if (tag === 'td' || tag === 'th') {
    props.colSpan = smallInt(el.getAttribute('colspan'))
    props.rowSpan = smallInt(el.getAttribute('rowspan'))
  }
  if (tag === 'ol') props.start = smallInt(el.getAttribute('start'))
  const element = createElement(tag, props, ...renderChildren(el, values, key))
  // Bảng rộng cuộn ngang trong khung, không đẩy cả trang
  return tag === 'table' ? (
    <div key={key} className="prayer-table-wrap">
      {element}
    </div>
  ) : (
    element
  )
}

/** Thay mỗi `{Tên ô}` trong một đoạn chữ bằng giá trị đã điền hoặc chỗ trống. */
function renderText(text: string, values: Record<string, string> | undefined, key: string): ReactNode[] {
  if (!values) return [text]
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(SLOT)) {
    const name = (m[1] ?? '').trim()
    if (!name) continue
    if (m.index > last) out.push(text.slice(last, m.index))
    last = m.index + m[0].length
    const value = values[name]?.trim()
    out.push(
      value ? (
        <em key={`${key}:${m.index}`} className="font-semibold text-accent-text italic">
          {value}
        </em>
      ) : (
        <span key={`${key}:${m.index}`} className="text-text-muted">
          {BLANK}
        </span>
      ),
    )
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}
