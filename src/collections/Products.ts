import type { CollectionConfig } from 'payload'

import { anyone, isLoggedIn } from '@/access'
import { exportProductsCsv, importProductsCsv } from '@/endpoints/products-csv'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

import { descriptionField, featuredField, inStockField, nameField, priceFields, slugField } from './fields'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: {
    singular: { en: 'Product', ar: 'منتج' },
    plural: { en: 'Products', ar: 'المنتجات' },
  },
  orderable: true,
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'inStock', 'featured'],
    listSearchableFields: ['name', 'slug'],
    group: { en: 'Catalog', ar: 'المنتجات' },
    components: { beforeListTable: ['@/components/admin/ProductsCsv#ProductsCsv'] },
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  endpoints: [
    { path: '/export-csv', method: 'get', handler: exportProductsCsv },
    { path: '/import-csv', method: 'post', handler: importProductsCsv },
  ],
  fields: [
    nameField,
    descriptionField,
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      label: { en: 'Category', ar: 'القسم' },
      required: true,
      index: true,
    },
    {
      name: 'photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: { en: 'Photos', ar: 'الصور' },
      admin: {
        description: {
          en: 'The first photo is used on product cards.',
          ar: 'تُستخدم الصورة الأولى في بطاقات المنتجات.',
        },
      },
    },
    {
      name: 'variants',
      type: 'array',
      label: { en: 'Weights', ar: 'الأوزان' },
      labels: {
        singular: { en: 'Weight', ar: 'وزن' },
        plural: { en: 'Weights', ar: 'الأوزان' },
      },
      required: true,
      minRows: 1,
      validate: (rows) => {
        if (!Array.isArray(rows) || rows.length === 0) {
          return 'Add at least one weight / أضف وزنًا واحدًا على الأقل'
        }
        const grams = (rows as { grams?: number }[]).map((row) => row.grams)
        return (
          new Set(grams).size === grams.length ||
          'Each weight can only be listed once / لا يمكن تكرار الوزن نفسه'
        )
      },
      fields: [
        {
          name: 'grams',
          type: 'number',
          label: { en: 'Weight in grams', ar: 'الوزن بالجرام' },
          required: true,
          min: 1,
        },
        priceFields,
        {
          name: 'photo',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Photo for this weight', ar: 'صورة هذا الوزن' },
        },
        {
          name: 'inStock',
          type: 'checkbox',
          label: { en: 'In stock', ar: 'متوفر' },
          defaultValue: true,
        },
      ],
    },
    slugField,
    inStockField,
    featuredField,
  ],
}
