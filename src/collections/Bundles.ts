import type { CollectionConfig, PayloadRequest } from 'payload'

import { anyone, isLoggedIn } from '@/access'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

import { descriptionField, featuredField, inStockField, nameField, priceFields, slugField } from './fields'

export const Bundles: CollectionConfig = {
  slug: 'bundles',
  labels: {
    singular: { en: 'Gift box or combo', ar: 'صندوق هدايا أو مجموعة' },
    plural: { en: 'Gift boxes and combos', ar: 'صناديق الهدايا والمجموعات' },
  },
  orderable: true,
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'price', 'inStock', 'featured'],
    group: { en: 'Catalog', ar: 'المنتجات' },
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    nameField,
    descriptionField,
    {
      name: 'items',
      type: 'array',
      label: { en: 'Contents', ar: 'المحتويات' },
      required: true,
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'product',
              type: 'relationship',
              relationTo: 'products',
              label: { en: 'Product', ar: 'المنتج' },
              required: true,
            },
            {
              name: 'grams',
              type: 'number',
              label: { en: 'Weight in grams', ar: 'الوزن بالجرام' },
              required: true,
              min: 1,
              validate: async (
                value: number | null | undefined,
                { siblingData, req }: { siblingData: { product?: number }; req: PayloadRequest },
              ) => {
                if (!value || !siblingData.product) return 'Required / مطلوب'
                const product = await req.payload.findByID({
                  collection: 'products',
                  id: siblingData.product,
                  depth: 0,
                  disableErrors: true,
                  req,
                })
                const weights = product?.variants.map((variant) => variant.grams) ?? []
                return (
                  weights.includes(value) ||
                  `This product comes in / أوزان هذا المنتج: ${weights.join(', ')}`
                )
              },
            },
            {
              name: 'quantity',
              type: 'number',
              label: { en: 'Quantity', ar: 'الكمية' },
              required: true,
              defaultValue: 1,
              min: 1,
            },
          ],
        },
      ],
    },
    priceFields,
    {
      name: 'photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: { en: 'Photos', ar: 'الصور' },
      admin: {
        description: {
          en: 'If empty, the photos of the products inside are shown together.',
          ar: 'إذا تُركت فارغة، تُعرض صور المنتجات الموجودة بالداخل معًا.',
        },
      },
    },
    slugField,
    inStockField,
    featuredField,
  ],
}
