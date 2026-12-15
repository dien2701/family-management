import { useState } from 'react'

// Cỡ chữ bài khấn, nhớ trên máy, dùng chung trang chi tiết và màn hình Đọc. Lưu chỉ số nấc; localStorage có thể bị chặn.
const KEY = 'tocpha.prayerFontScale'
const SCALES = [0.85, 1, 1.15, 1.3, 1.5] as const
const DEFAULT = 1

function readIndex(): number {
  try {
    const raw = localStorage.getItem(KEY)
    const i = raw === null ? DEFAULT : Number(raw)
    return Number.isInteger(i) && i >= 0 && i < SCALES.length ? i : DEFAULT
  } catch {
    return DEFAULT
  }
}

export type FontScale = {
  scale: number
  canDecrease: boolean
  canIncrease: boolean
  step: (delta: 1 | -1) => void
}

export function useFontScale(): FontScale {
  const [index, setIndex] = useState(readIndex)
  const step = (delta: 1 | -1) => {
    const next = Math.min(Math.max(index + delta, 0), SCALES.length - 1)
    setIndex(next)
    try {
      localStorage.setItem(KEY, String(next))
    } catch {
      // Không lưu được thì chỉ đổi trong phiên này
    }
  }
  return {
    scale: SCALES[index] ?? 1,
    canDecrease: index > 0,
    canIncrease: index < SCALES.length - 1,
    step,
  }
}
