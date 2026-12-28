type Language = 'en' | 'ar'

const TEXT = {
  en: {
    subject: 'Reset your Honeymoon password',
    title: 'Reset your password',
    intro: 'Use this button to choose a new password for the Honeymoon admin. It works for 1 hour.',
    button: 'Choose a new password',
    fallback: 'If the button does not work, open this link:',
    ignore: 'If you did not ask for this, ignore this email. Your password stays the same.',
  },
  ar: {
    subject: 'إعادة تعيين كلمة مرور شهر العسل',
    title: 'إعادة تعيين كلمة المرور',
    intro: 'استخدم هذا الزر لاختيار كلمة مرور جديدة للوحة تحكم شهر العسل. يعمل لمدة ساعة واحدة.',
    button: 'اختيار كلمة مرور جديدة',
    fallback: 'إذا لم يعمل الزر، افتح هذا الرابط:',
    ignore: 'إذا لم تطلب ذلك، فتجاهل هذه الرسالة. ستبقى كلمة مرورك كما هي.',
  },
}

/** The admin runs in Arabic unless the user picked English. */
const pickLanguage = (language?: string): Language => (language === 'en' ? 'en' : 'ar')

export const resetEmailSubject = (language?: string) => TEXT[pickLanguage(language)].subject

/** Styles are inline because many email apps ignore everything else. */
export function resetEmailHtml(siteUrl: string, token: string, language?: string): string {
  const lang = pickLanguage(language)
  const text = TEXT[lang]
  // Never built from the request, which a stranger could point at another site.
  const url = `${siteUrl}/admin/reset/${encodeURIComponent(token)}`
  return `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
  <body style="margin:0;padding:24px;background:#f8f7f3;color:#0f1f18;font-family:Arial,sans-serif;font-size:16px;line-height:1.6">
    <div style="max-width:480px;margin:0 auto;padding:32px;background:#ffffff;border-radius:12px">
      <h1 style="margin:0 0 16px;font-size:22px">${text.title}</h1>
      <p style="margin:0 0 24px">${text.intro}</p>
      <p style="margin:0 0 24px"><a href="${url}" style="display:inline-block;padding:12px 24px;background:#1f6b2e;color:#ffffff;border-radius:999px;text-decoration:none">${text.button}</a></p>
      <p style="margin:0 0 24px;font-size:14px">${text.fallback}<br><a href="${url}" dir="ltr" style="color:#1f6b2e;word-break:break-all">${url}</a></p>
      <p style="margin:0;font-size:14px;color:#56635b">${text.ignore}</p>
    </div>
  </body>
</html>`
}
