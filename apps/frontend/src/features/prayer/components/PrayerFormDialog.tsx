import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm, type Control } from 'react-hook-form'
import { Alert } from '@/components/shared/Alert'
import { FormField } from '@/components/shared/FormField'
import { StickyActions } from '@/components/shared/StickyActions'
import { ModalDialog } from '@/components/shared/ModalDialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { Prayer } from '@/types/api'
import { applyApiError } from '@/utils/formErrors'
import { useAllSlotNames, useCreatePrayer, useUpdatePrayer } from '../hooks'
import { htmlText } from '../richText'
import { PRAYER_FORM_FIELDS, prayerFormSchema, type PrayerFormValues } from '../schemas'
import { extractSlots, isDateSlot } from '../slots'
import { prayerStrings } from '../strings'
import { RichTextEditor } from './RichTextEditor'

const s = prayerStrings.form
// Tiêu đề mục trong form bài khấn: đậm, màu chủ đạo, vạch trái để dễ dò trên điện thoại
const HEADING = 'border-l-4 border-primary pl-2 text-lg leading-tight font-bold text-primary'

type PrayerFormDialogProps = {
  open: boolean
  /** Có bài thì sửa, không thì thêm mới. */
  prayer?: Prayer
  onClose: () => void
  /** Gọi sau khi lưu xong, kèm bài đã lưu. */
  onSaved?: (prayer: Prayer) => void
}

/**
 * Thêm hoặc sửa bài khấn bằng trình soạn kiểu Word (DECISIONS #110). Chỉ Admin thấy nút mở; quyền thật và lọc HTML
 * do máy chủ làm.
 */
export function PrayerFormDialog({ open, prayer, onClose, onSaved }: PrayerFormDialogProps) {
  return (
    <ModalDialog open={open} wide title={prayer ? s.editTitle : s.createTitle} onClose={onClose}>
      <PrayerForm prayer={prayer} onClose={onClose} onSaved={onSaved} />
    </ModalDialog>
  )
}

function PrayerForm({ prayer, onClose, onSaved }: Omit<PrayerFormDialogProps, 'open'>) {
  const create = useCreatePrayer()
  const update = useUpdatePrayer()
  const slotNames = useAllSlotNames()
  const {
    register,
    control,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PrayerFormValues>({
    resolver: zodResolver(prayerFormSchema),
    defaultValues: {
      title: prayer?.title ?? '',
      content: prayer?.content ?? '',
      notes: prayer?.notes ?? '',
    },
  })
  const slots = extractSlots(watch('content'), watch('notes'))

  const submit = handleSubmit(async (form) => {
    const values = { ...form, notes: htmlText(form.notes).trim() ? form.notes : null }
    try {
      const saved = prayer
        ? await update.mutateAsync({ id: prayer.id, input: values })
        : await create.mutateAsync(values)
      onSaved?.(saved)
      onClose()
    } catch (e) {
      applyApiError(e, setError, PRAYER_FORM_FIELDS)
    }
  })

  return (
    <form onSubmit={(e) => void submit(e)} noValidate className="flex flex-col gap-4">
      {errors.root?.server && <Alert>{errors.root.server.message}</Alert>}

      <FormField label={s.title} error={errors.title?.message} labelClassName={HEADING}>
        <Input maxLength={200} autoComplete="off" {...register('title')} />
      </FormField>

      <FormField
        label={s.content}
        hint={s.contentHint}
        error={errors.content?.message}
        labelClassName={HEADING}
      >
        <RichField control={control} name="content" label={s.content} slotNames={slotNames} tall />
      </FormField>

      <FormField
        label={s.notes}
        hint={s.notesHint}
        error={errors.notes?.message}
        labelClassName={HEADING}
      >
        <RichField control={control} name="notes" label={s.notes} slotNames={slotNames} />
      </FormField>

      <section aria-label={s.slotsTitle} className="rounded-field bg-surface-muted p-3">
        <h3 className={HEADING}>{s.slotsTitle}</h3>
        {slots.length === 0 ? (
          <p className="mt-1 text-sm text-text-muted">{s.slotsNone}</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {slots.map((name) => (
              <li
                key={name}
                className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-fg"
              >
                {name}
                {isDateSlot(name) && (
                  <span className="font-normal"> ({s.autoSlot})</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <StickyActions inSheet>
        <Button type="button" variant="secondary" onClick={onClose} disabled={isSubmitting}>
          {s.cancel}
        </Button>
        <Button type="submit" loading={isSubmitting}>
          {s.save}
        </Button>
      </StickyActions>
    </form>
  )
}

type RichFieldProps = {
  control: Control<PrayerFormValues>
  name: 'content' | 'notes'
  label: string
  slotNames: string[]
  tall?: boolean
  /** FormField truyền xuống. */
  id?: string
  invalid?: boolean
  'aria-describedby'?: string
}

/** Trình soạn nối với form; nhận id, invalid, aria-describedby từ FormField. */
function RichField({ control, name, ...props }: RichFieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => <RichTextEditor {...props} value={field.value} onChange={field.onChange} />}
    />
  )
}
