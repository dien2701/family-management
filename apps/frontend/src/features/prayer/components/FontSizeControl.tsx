import { AArrowDown, AArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { FontScale } from '../fontScale'
import { prayerStrings } from '../strings'

const s = prayerStrings.detail

/** Hai nút A− / A+ đổi cỡ chữ bài khấn. */
export function FontSizeControl({ font }: { font: FontScale }) {
  return (
    <div role="group" aria-label={s.fontSize} className="flex shrink-0 gap-2">
      <Button
        variant="secondary"
        size="icon"
        aria-label={s.fontDecrease}
        disabled={!font.canDecrease}
        onClick={() => font.step(-1)}
      >
        <AArrowDown aria-hidden="true" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        aria-label={s.fontIncrease}
        disabled={!font.canIncrease}
        onClick={() => font.step(1)}
      >
        <AArrowUp aria-hidden="true" />
      </Button>
    </div>
  )
}
