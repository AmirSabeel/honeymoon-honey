import { z } from 'zod'

const optional = z
  .string()
  .optional()
  .transform((value) => value || undefined)

export const env = z
  .object({
    DATABASE_URL: z.string().min(1),
    PAYLOAD_SECRET: z.string().min(32),
    NEXT_PUBLIC_SITE_URL: z.url().transform((url) => url.replace(/\/$/, '')),
    S3_BUCKET: optional,
    S3_REGION: optional,
    S3_ACCESS_KEY_ID: optional,
    S3_SECRET_ACCESS_KEY: optional,
  })
  .parse(process.env)
