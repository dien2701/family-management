import { z } from 'zod'
import { htmlText } from './richText'
import { MAX_CONTENT, MAX_NOTES, slotError } from './slots'
import { prayerStrings } from './strings'

const s = prayerStrings.form

// Nội dung và Lưu ý là HTML của trình soạn (DECISIONS #110); giới hạn tính theo độ dài HTML, khớp backend.
export const prayerFormSchema = z
  .object({
    title: z.string().trim().min(1, s.titleRequired).max(200, s.titleMax),
    content: z
      .string()
      .max(MAX_CONTENT, s.contentMax)
      .refine((html) => htmlText(html).trim() !== '', s.contentRequired),
    notes: z.string().max(MAX_NOTES, s.notesMax),
  })
  .superRefine((form, ctx) => {
    const error = slotError(form.content, form.notes)
    if (error) ctx.addIssue({ code: 'custom', path: ['content'], message: error })
  })

export type PrayerFormValues = z.infer<typeof prayerFormSchema>

export const PRAYER_FORM_FIELDS = ['title', 'content', 'notes'] as const
