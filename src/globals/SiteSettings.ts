import type { GlobalConfig } from 'payload'

import { anyone, isOwner } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidate'
import { REQUIRED_PLACEHOLDERS } from '@/lib/whatsapp'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: { en: 'Orders and contact', ar: 'الطلبات والتواصل' },
  admin: { group: { en: 'Settings', ar: 'الإعدادات' } },
  access: { read: anyone, update: isOwner },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'whatsappNumber',
      type: 'text',
      label: { en: 'WhatsApp order number', ar: 'رقم واتساب للطلبات' },
      required: true,
      admin: {
        description: {
          en: 'With country code, digits only. Example: 97412345678',
          ar: 'مع رمز الدولة، أرقام فقط. مثال: 97412345678',
        },
      },
      validate: (value: unknown) =>
        (typeof value === 'string' && /^[1-9]\d{7,14}$/.test(value)) ||
        'Digits only, with country code / أرقام فقط مع رمز الدولة',
    },
    {
      name: 'orderTemplate',
      type: 'textarea',
      label: { en: 'Order message', ar: 'رسالة الطلب' },
      required: true,
      localized: true,
      admin: {
        rows: 12,
        description: {
          en: 'Keep {{items}}, {{total}}, {{name}} and {{phone}}. {{order}} (order number) and {{note}} are optional.',
          ar: 'أبقِ على {{items}} و{{total}} و{{name}} و{{phone}}. {{order}} (رقم الطلب) و{{note}} اختياريان.',
        },
      },
      validate: (value: unknown) => {
        const missing = REQUIRED_PLACEHOLDERS.filter((key) => !String(value ?? '').includes(key))
        return missing.length === 0 || `Missing / ناقص: ${missing.join(', ')}`
      },
    },
    {
      name: 'quoteMessage',
      type: 'textarea',
      label: { en: 'Corporate quote message', ar: 'رسالة طلب عرض سعر للشركات' },
      required: true,
      localized: true,
    },
    {
      name: 'deliveryNote',
      type: 'text',
      label: { en: 'Delivery note in the bag', ar: 'ملاحظة التوصيل في السلة' },
      localized: true,
    },
    { name: 'email', type: 'email', label: { en: 'Email', ar: 'البريد الإلكتروني' } },
    {
      name: 'instagramUrl',
      type: 'text',
      label: { en: 'Instagram link', ar: 'رابط إنستغرام' },
      validate: (value: unknown) =>
        !value ||
        /^https:\/\/(www\.)?instagram\.com\/[\w.]+\/?$/.test(String(value)) ||
        'Example: https://www.instagram.com/yourshop',
    },
    {
      name: 'companyName',
      type: 'text',
      label: { en: 'Registered company name', ar: 'اسم الشركة المسجّل' },
      localized: true,
      admin: {
        description: {
          en: 'Shown at the bottom of every page. Leave empty to hide it.',
          ar: 'يظهر أسفل كل صفحة. اتركه فارغًا لإخفائه.',
        },
      },
    },
    {
      name: 'commercialRegistration',
      type: 'text',
      label: { en: 'Commercial registration (CR) number', ar: 'رقم السجل التجاري' },
    },
    { name: 'address', type: 'text', label: { en: 'Address', ar: 'العنوان' }, localized: true },
  ],
}
