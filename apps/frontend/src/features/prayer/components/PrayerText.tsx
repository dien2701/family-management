import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import { centeredColumns, toBlocks, toPieces, type Piece, type TextLine } from '../slots'

type PrayerTextProps = {
  /** Văn bản có `**đậm**`, `_nghiêng_`, `{Tên ô}`, ký hiệu căn lề đầu dòng, `## tiêu đề` và bảng `| … |`. */
  content: string
  values?: Record<string, string>
  /** Hệ số cỡ chữ so với khung chứa (nút A− / A+). */
  scale?: number
  /** `notes`: mỗi nhóm chữ nằm trong khung vàng, dòng `- ` có dấu • (khối Lưu ý). */
  variant?: 'prayer' | 'notes'
  className?: string
}

const NO_VALUES: Record<string, string> = {}

const ALIGN = { center: 'text-center', left: 'text-left', justify: 'text-justify' } as const

/**
 * Hiển thị bài khấn hoặc khối Lưu ý theo bố cục file Word mẫu (DECISIONS #108, #109): mỗi dòng một đoạn,
 * dòng liền nhau cách ít, dòng trống cách nhiều. Chữ người dùng điền và ngày âm tự điền in nghiêng, đậm,
 * màu nhấn; ô chưa điền hiện "........" màu phụ.
 */
export function PrayerText({ content, values = NO_VALUES, scale, variant = 'prayer', className }: PrayerTextProps) {
  const blocks = useMemo(() => toBlocks(content), [content])
  const notes = variant === 'notes'
  return (
    <div
      className={cn('flex flex-col leading-[1.6]', notes ? 'gap-4' : 'gap-[0.6em]', className)}
      style={scale ? { fontSize: `${scale}em` } : undefined}
    >
      {blocks.map((block, i) => {
        if (block.kind === 'heading') {
          return (
            <h3 key={i} className="mt-2 font-bold text-prayer-heading">
              {renderPieces(toPieces(block.text, values))}
            </h3>
          )
        }
        if (block.kind === 'table') return <PrayerTable key={i} rows={block.rows} values={values} />
        const lines = block.lines.map((line, j) => (
          <LineView key={j} line={line} values={values} bullet={notes} />
        ))
        return notes ? (
          <div
            key={i}
            className="flex flex-col gap-[0.3em] rounded-field border-2 border-prayer-note bg-prayer-note-bg px-4 py-3"
          >
            {lines}
          </div>
        ) : (
          <div key={i} className="flex flex-col gap-[0.3em]">
            {lines}
          </div>
        )
      })}
    </div>
  )
}

function LineView({ line, values, bullet }: { line: TextLine; values: Record<string, string>; bullet: boolean }) {
  const pieces = renderPieces(toPieces(line.text, values))
  if (line.indent && bullet) {
    return (
      <p className="flex gap-2 text-justify">
        <span aria-hidden="true">•</span>
        <span className="min-w-0 flex-1">{pieces}</span>
      </p>
    )
  }
  return <p className={cn(ALIGN[line.align], line.indent && 'pl-[2em]')}>{pieces}</p>
}

function PrayerTable({ rows, values }: { rows: string[][]; values: Record<string, string> }) {
  const centered = centeredColumns(rows)
  const [head = [], ...body] = rows
  const cell = 'border border-prayer-table px-3 py-2 align-middle'
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-prayer-table-head">
          {head.map((text, c) => (
            <th key={c} scope="col" className={cn(cell, 'text-center font-bold')}>
              {renderPieces(toPieces(text, values))}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {body.map((row, r) => (
          <tr key={r}>
            {head.map((_, c) => (
              <td key={c} className={cn(cell, centered[c] ? 'text-center' : 'text-left')}>
                {renderPieces(toPieces(row[c] ?? '', values))}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const renderPieces = (pieces: Piece[]) => pieces.map((piece, j) => <PieceView key={j} piece={piece} />)

function PieceView({ piece }: { piece: Piece }) {
  if (piece.kind === 'value') {
    return <em className="font-semibold text-accent-text italic">{piece.text}</em>
  }
  const className = cn(
    piece.bold && 'font-bold',
    piece.italic && 'italic',
    piece.kind === 'blank' && 'text-text-muted',
  )
  return className ? <span className={className}>{piece.text}</span> : <>{piece.text}</>
}
