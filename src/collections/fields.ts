import type { Field } from 'payload'

import { SLUG_PATTERN, slugify } from '@/lib/slug'

export const slugField: Field = {
  name: 'slug',
  type: 'text',
  label: { en: 'URL name', ar: 'اسم الرابط' },
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: {
      en: 'Lowercase English letters, numbers and hyphens. Filled from the English name if left empty.',
      ar: 'أحرف إنجليزية صغيرة وأرقام وشرطات. يُملأ من الاسم الإنجليزي إذا تُرك فارغًا.',
    },
  },
  hooks: {
    beforeValidate: [
      ({ value, data, req }) => {
        if (value) return value
        return req.locale !== 'ar' && typeof data?.name === 'string' ? slugify(data.name) : value
      },
    ],
  },
  validate: (value: unknown) =>
    (typeof value === 'string' && SLUG_PATTERN.test(value)) ||
    'Use lowercase English letters, numbers and hyphens / استخدم أحرفًا إنجليزية صغيرة وأرقامًا وشرطات',
}

export const nameField: Field = {
  name: 'name',
  type: 'text',
  label: { en: 'Name', ar: 'الاسم' },
  required: true,
  localized: true,
}

export const descriptionField: Field = {
  name: 'description',
  type: 'textarea',
  label: { en: 'Description', ar: 'الوصف' },
  localized: true,
}

export const inStockField: Field = {
  name: 'inStock',
  type: 'checkbox',
  label: { en: 'In stock', ar: 'متوفر' },
  defaultValue: true,
  admin: { position: 'sidebar' },
}

export const featuredField: Field = {
  name: 'featured',
  type: 'checkbox',
  label: { en: 'Featured', ar: 'مميز' },
  defaultValue: false,
  admin: { position: 'sidebar' },
}

export const priceFields: Field = {
  type: 'row',
  fields: [
    {
      name: 'price',
      type: 'number',
      label: { en: 'Price (QAR)', ar: 'السعر (ر.ق)' },
      required: true,
      min: 0,
    },
    {
      name: 'salePrice',
      type: 'number',
      label: { en: 'Sale price (QAR)', ar: 'سعر العرض (ر.ق)' },
      min: 0,
      admin: {
        description: {
          en: 'Shown only while the homepage offer is running.',
          ar: 'يظهر فقط أثناء سريان عرض الصفحة الرئيسية.',
        },
      },
      validate: (
        value: number | null | undefined,
        { siblingData }: { siblingData: Partial<{ price: number }> },
      ) => {
        if (value === null || value === undefined) return true
        if (value <= 0) return 'Must be above 0 / يجب أن يكون أكبر من صفر'
        return (
          (typeof siblingData.price === 'number' && value < siblingData.price) ||
          'Must be lower than the price / يجب أن يكون أقل من السعر'
        )
      },
    },
  ],
}
