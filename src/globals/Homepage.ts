import type { Field, GlobalConfig, TextField } from 'payload'

import { anyone, isLoggedIn } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidate'

const text = (name: string, en: string, ar: string, required = false) =>
  ({ name, type: 'text', label: { en, ar }, localized: true, required }) as TextField

const body = (required = false): Field => ({
  name: 'text',
  type: 'textarea',
  label: { en: 'Text', ar: 'النص' },
  localized: true,
  required,
})

const image: Field = {
  name: 'image',
  type: 'upload',
  relationTo: 'media',
  label: { en: 'Photo', ar: 'الصورة' },
}

const title = text('title', 'Title', 'العنوان', true)

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: { en: 'Homepage', ar: 'الصفحة الرئيسية' },
  admin: { group: { en: 'Website', ar: 'الموقع' } },
  access: { read: anyone, update: isLoggedIn },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'offer',
          label: { en: 'Offer', ar: 'العرض' },
          description: {
            en: 'The top bar and countdown. Sale prices show only while the offer is on and before its end date.',
            ar: 'الشريط العلوي والعد التنازلي. تظهر أسعار العروض فقط أثناء تفعيل العرض وقبل تاريخ انتهائه.',
          },
          fields: [
            {
              name: 'enabled',
              type: 'checkbox',
              label: { en: 'Offer is on', ar: 'العرض مفعّل' },
              defaultValue: false,
            },
            text('text', 'Offer text', 'نص العرض'),
            {
              name: 'endsAt',
              type: 'date',
              label: { en: 'Ends at', ar: 'ينتهي في' },
              admin: { date: { pickerAppearance: 'dayAndTime' } },
            },
          ],
        },
        {
          name: 'hero',
          label: { en: 'Banner', ar: 'البانر' },
          fields: [
            title,
            body(),
            text('buttonLabel', 'Button text', 'نص الزر', true),
            {
              name: 'images',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              maxRows: 2,
              label: { en: 'Product photos (up to 2)', ar: 'صور المنتجات (حتى صورتين)' },
            },
            {
              name: 'trust',
              type: 'array',
              label: { en: 'Trust bar', ar: 'شريط الثقة' },
              maxRows: 6,
              fields: [text('label', 'Text', 'النص', true)],
            },
          ],
        },
        {
          name: 'bestSellers',
          label: { en: 'Best sellers', ar: 'الأكثر مبيعًا' },
          fields: [
            title,
            {
              name: 'products',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
              maxRows: 12,
              label: { en: 'Products', ar: 'المنتجات' },
              admin: {
                description: {
                  en: 'If empty, products marked "Featured" are shown.',
                  ar: 'إذا تُركت فارغة، تُعرض المنتجات المحددة كـ«مميز».',
                },
              },
            },
          ],
        },
        {
          name: 'process',
          label: { en: 'Steps', ar: 'الخطوات' },
          fields: [
            title,
            {
              name: 'steps',
              type: 'array',
              label: { en: 'Steps', ar: 'الخطوات' },
              maxRows: 4,
              fields: [
                title,
                body(),
                {
                  name: 'icon',
                  type: 'select',
                  label: { en: 'Icon', ar: 'الأيقونة' },
                  required: true,
                  defaultValue: 'bag',
                  options: [
                    { value: 'bag', label: { en: 'Bag', ar: 'سلة' } },
                    { value: 'message', label: { en: 'Message', ar: 'رسالة' } },
                    { value: 'check', label: { en: 'Check', ar: 'تأكيد' } },
                    { value: 'delivery', label: { en: 'Delivery', ar: 'توصيل' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'uses',
          label: { en: 'Uses', ar: 'الاستخدامات' },
          fields: [
            title,
            {
              name: 'cards',
              type: 'array',
              label: { en: 'Cards', ar: 'البطاقات' },
              fields: [
                title,
                body(),
                image,
                {
                  name: 'link',
                  type: 'relationship',
                  relationTo: ['products', 'categories', 'bundles'],
                  label: { en: 'Opens', ar: 'يفتح' },
                  required: true,
                },
              ],
            },
          ],
        },
        {
          name: 'story',
          label: { en: 'Our story', ar: 'قصتنا' },
          fields: [title, body(true), image],
        },
        {
          name: 'corporate',
          label: { en: 'Corporate gifts', ar: 'هدايا الشركات' },
          fields: [
            title,
            body(true),
            image,
            {
              name: 'clients',
              type: 'array',
              label: { en: 'Client logos', ar: 'شعارات العملاء' },
              admin: {
                description: {
                  en: 'The logo strip stays hidden until you add one.',
                  ar: 'يبقى شريط الشعارات مخفيًا حتى تضيف شعارًا.',
                },
              },
              fields: [
                { name: 'name', type: 'text', label: { en: 'Client', ar: 'العميل' }, required: true },
                {
                  name: 'logo',
                  type: 'upload',
                  relationTo: 'media',
                  label: { en: 'Logo', ar: 'الشعار' },
                  required: true,
                },
              ],
            },
          ],
        },
        {
          name: 'faq',
          label: { en: 'FAQ', ar: 'الأسئلة الشائعة' },
          fields: [
            {
              name: 'items',
              type: 'array',
              label: { en: 'Questions', ar: 'الأسئلة' },
              fields: [
                text('question', 'Question', 'السؤال', true),
                {
                  name: 'answer',
                  type: 'textarea',
                  label: { en: 'Answer', ar: 'الجواب' },
                  localized: true,
                  required: true,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
