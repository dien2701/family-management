import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import { toPieces, type Piece } from '../slots'

type PrayerTextProps = {
  /** Văn bản có `**đậm**`, `_nghiêng_` và `{Tên ô}`. */
  content: string
  values?: Record<string, string>
  className?: string
}

const NO_VALUES: Record<string, string> = {}

/**
 * Hiển thị bài khấn hoặc khối Lưu ý: áp định dạng, giữ xuống dòng. Chữ người dùng điền và ngày âm tự điền in nghiêng,
 * đậm, màu nhấn để dễ thấy (DECISIONS #108); ô chưa điền hiện "........" màu phụ.
 */
export function PrayerText({ content, values = NO_VALUES, className }: PrayerTextProps) {
  const pieces = useMemo(() => toPieces(content, values), [content, values])
  return (
    <p className={cn('whitespace-pre-wrap', className)}>
      {pieces.map((piece, i) => (
        <PieceView key={i} piece={piece} />
      ))}
    </p>
  )
}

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
