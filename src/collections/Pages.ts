import type { CollectionConfig } from 'payload'

import { anyone, isLoggedIn } from '@/access'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

import { nameField, slugField } from './fields'

/** Delivery, returns, privacy and similar pages. The footer links to all of them. */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: { en: 'Help page', ar: 'صفحة مساعدة' },
    plural: { en: 'Help pages', ar: 'صفحات المساعدة' },
  },
  orderable: true,
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug'],
    group: { en: 'Settings', ar: 'الإعدادات' },
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    nameField,
    {
      name: 'text',
      type: 'textarea',
      label: { en: 'Text', ar: 'النص' },
      required: true,
      localized: true,
      admin: {
        rows: 16,
        description: {
          en: 'Leave an empty line between paragraphs. Start a line with "## " for a heading, or "- " for a list item.',
          ar: 'اترك سطرًا فارغًا بين الفقرات. ابدأ السطر بـ "## " للعنوان، أو بـ "- " لعنصر في قائمة.',
        },
      },
    },
    slugField,
  ],
}
