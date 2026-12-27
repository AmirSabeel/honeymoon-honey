import type { CollectionConfig } from 'payload'

import { anyone, isLoggedIn } from '@/access'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

import { descriptionField, nameField, slugField } from './fields'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: {
    singular: { en: 'Category', ar: 'قسم' },
    plural: { en: 'Categories', ar: 'الأقسام' },
  },
  orderable: true,
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug'],
    group: { en: 'Catalog', ar: 'المنتجات' },
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    nameField,
    descriptionField,
    { name: 'image', type: 'upload', relationTo: 'media', label: { en: 'Photo', ar: 'الصورة' } },
    slugField,
  ],
}
