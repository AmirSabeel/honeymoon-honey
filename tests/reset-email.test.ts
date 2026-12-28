import { describe, expect, it } from 'vitest'

import { resetEmailHtml, resetEmailSubject } from '@/lib/reset-email'

describe('reset email', () => {
  it('links to the reset page on the shop', () => {
    const html = resetEmailHtml('https://example.com', 'abc123', 'en')
    expect(html).toContain('href="https://example.com/admin/reset/abc123"')
    expect(html).toContain('dir="ltr"')
  })

  it('is in Arabic unless the user picked English', () => {
    expect(resetEmailHtml('https://example.com', 'abc123')).toContain('<html lang="ar" dir="rtl">')
    expect(resetEmailSubject('ar')).toBe(resetEmailSubject())
    expect(resetEmailSubject('en')).toBe('Reset your Honeymoon password')
  })
})
