import { z } from 'zod'

/** Customers often type Arabic or Persian digits on an Arabic keyboard. */
export const toLatinDigits = (value: string) =>
  value.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 0xf))

const singleLine = (value: string) => value.replace(/\s+/g, ' ').trim()

const phoneSchema = z
  .string()
  .max(40)
  .transform((value) => toLatinDigits(value).replace(/[^\d+]/g, ''))
  .pipe(z.string().regex(/^\+?\d{8,15}$/))

export const customerSchema = z.object({
  name: z.string().max(200).transform(singleLine).pipe(z.string().min(2).max(80)),
  phone: phoneSchema,
  email: z
    .string()
    .max(200)
    .transform((value) => value.trim())
    .pipe(z.union([z.literal(''), z.email()])),
  note: z.string().max(500).transform(singleLine),
})

export const trackSchema = z.object({ number: z.string().max(40), phone: phoneSchema })

export type Customer = z.output<typeof customerSchema>
export type CustomerField = keyof z.input<typeof customerSchema>
