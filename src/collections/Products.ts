import type { CollectionConfig, TextareaField, TextField } from 'payload'

import { anyone, isLoggedIn, isLoggedInField } from '@/access'
import { exportProductsCsv, importProductsCsv } from '@/endpoints/products-csv'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'
import { keepCurrentStock } from '@/hooks/stock-field'

import { descriptionField, featuredField, inStockField, nameField, priceFields, slugField } from './fields'

const titleField: TextField = {
  name: 'title',
  type: 'text',
  label: { en: 'Title', ar: 'العنوان' },
  localized: true,
}

const textField: TextareaField = {
  name: 'text',
  type: 'textarea',
  label: { en: 'Text', ar: 'النص' },
  required: true,
  localized: true,
}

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
          en: 'Product cards show the first photo, and the second when the pointer is over the card.',
          ar: 'تعرض بطاقات المنتجات الصورة الأولى، ثم الثانية عند تمرير المؤشر فوقها.',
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
        {
          name: 'stock',
          type: 'number',
          label: { en: 'Stock count', ar: 'عدد المخزون' },
          min: 0,
          validate: (value: number | null | undefined) =>
            value === null ||
            value === undefined ||
            (Number.isInteger(value) && value >= 0) ||
            'Enter a whole number, 0 or more / أدخل عددًا صحيحًا، 0 أو أكثر',
          access: { read: isLoggedInField },
          hooks: { beforeValidate: [keepCurrentStock] },
          admin: {
            step: 1,
            description: {
              en: 'Jars you have. Confirmed orders lower it, and at 0 the shop shows "Out of stock". Leave empty to not count this weight.',
              ar: 'عدد العبوات لديك. تخصم الطلبات المؤكدة منه، وعند 0 يظهر «غير متوفر» في المتجر. اتركه فارغًا إذا لم ترد عد هذا الوزن.',
            },
          },
        },
        {
          // The count when the form was opened. See keepCurrentStock.
          name: 'stockSeen',
          type: 'number',
          virtual: true,
          access: { read: isLoggedInField },
          hooks: { afterRead: [({ siblingData }) => siblingData.stock ?? null] },
          admin: { hidden: true },
        },
      ],
    },
    {
      name: 'origin',
      type: 'textarea',
      label: { en: 'Origin', ar: 'المصدر' },
      localized: true,
      admin: {
        description: {
          en: 'Opens under the buy button. Hidden when empty.',
          ar: 'يظهر أسفل زر الشراء. يختفي إذا تُرك فارغًا.',
        },
      },
    },
    {
      name: 'howToEnjoy',
      type: 'textarea',
      label: { en: 'How to enjoy', ar: 'طريقة التقديم' },
      localized: true,
      admin: {
        description: {
          en: 'Opens under the buy button. Hidden when empty.',
          ar: 'يظهر أسفل زر الشراء. يختفي إذا تُرك فارغًا.',
        },
      },
    },
    {
      name: 'highlights',
      type: 'group',
      label: { en: 'What makes it special', ar: 'ما يميزه' },
      admin: {
        description: {
          en: 'The honey close up with short facts next to it. Hidden when there are no facts.',
          ar: 'صورة مقرّبة للعسل وبجانبها حقائق قصيرة. يختفي القسم عند عدم وجود حقائق.',
        },
      },
      fields: [
        titleField,
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Photo', ar: 'الصورة' },
          admin: {
            description: {
              en: 'Leave empty to use the second product photo.',
              ar: 'اتركه فارغًا لاستخدام الصورة الثانية للمنتج.',
            },
          },
        },
        {
          name: 'items',
          type: 'array',
          label: { en: 'Facts', ar: 'النقاط' },
          labels: {
            singular: { en: 'Fact', ar: 'نقطة' },
            plural: { en: 'Facts', ar: 'النقاط' },
          },
          maxRows: 6,
          fields: [{ ...titleField, required: true }, textField],
        },
      ],
    },
    {
      name: 'about',
      type: 'group',
      label: { en: 'More about it', ar: 'المزيد عنه' },
      admin: {
        description: {
          en: 'Longer reading lower on the page, such as “What is Sidr honey?”.',
          ar: 'نص أطول أسفل الصفحة، مثل «ما هو عسل السدر؟».',
        },
      },
      fields: [
        {
          name: 'sections',
          type: 'array',
          label: { en: 'Sections', ar: 'الأقسام' },
          labels: {
            singular: { en: 'Section', ar: 'قسم' },
            plural: { en: 'Sections', ar: 'الأقسام' },
          },
          fields: [
            { ...titleField, required: true },
            {
              ...textField,
              admin: {
                rows: 6,
                description: {
                  en: 'Leave an empty line between paragraphs.',
                  ar: 'اترك سطرًا فارغًا بين الفقرات.',
                },
              },
            },
          ],
        },
        {
          name: 'points',
          type: 'array',
          label: { en: 'Check marks', ar: 'علامات الصح' },
          labels: {
            singular: { en: 'Check mark', ar: 'علامة صح' },
            plural: { en: 'Check marks', ar: 'علامات الصح' },
          },
          fields: [
            {
              name: 'text',
              type: 'text',
              label: { en: 'Text', ar: 'النص' },
              required: true,
              localized: true,
            },
          ],
        },
      ],
    },
    slugField,
    inStockField,
    featuredField,
  ],
}
