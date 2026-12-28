import type { CollectionConfig, Field, FieldAccess } from 'payload'

import { isLoggedIn, isOwner } from '@/access'
import { moveOrderStock, refreshShopAfterStockMove } from '@/hooks/order-stock'
import { ORDER_SOURCES, ORDER_STATUSES } from '@/lib/order-status'

/** What was ordered is a record. The checkout or the New order page writes it, and nobody edits it. */
const locked: { create: FieldAccess; update: FieldAccess } = {
  create: () => false,
  update: () => false,
}

/** Shown by OrderSummary instead of as a form field. */
const inSummary = { components: { Field: '@/components/admin/NoField#NoField' } }

const itemFields: Field[] = [
  { name: 'name', type: 'text', label: { en: 'Item', ar: 'المنتج' }, required: true },
  { name: 'detail', type: 'text', label: { en: 'Weight or contents', ar: 'الوزن أو المحتويات' } },
  { name: 'photo', type: 'upload', relationTo: 'media', label: { en: 'Photo', ar: 'الصورة' } },
  { name: 'quantity', type: 'number', label: { en: 'Quantity', ar: 'الكمية' }, required: true },
  {
    name: 'unitPrice',
    type: 'number',
    label: { en: 'Unit price (QAR)', ar: 'سعر الوحدة (ر.ق)' },
    required: true,
  },
  {
    name: 'lineTotal',
    type: 'number',
    label: { en: 'Total (QAR)', ar: 'الإجمالي (ر.ق)' },
    required: true,
  },
]

export const Orders: CollectionConfig = {
  slug: 'orders',
  labels: {
    singular: { en: 'Order', ar: 'طلب' },
    plural: { en: 'Orders', ar: 'الطلبات' },
  },
  defaultSort: '-createdAt',
  admin: {
    useAsTitle: 'number',
    defaultColumns: ['number', 'status', 'name', 'phone', 'total', 'source', 'createdAt'],
    listSearchableFields: ['number', 'name', 'phone'],
    hideAPIURL: true,
    components: { beforeListTable: ['@/components/admin/NewOrderLink#NewOrderLink'] },
    group: { en: 'Sales', ar: 'المبيعات' },
    description: {
      en: 'An order is saved when the customer opens WhatsApp. "New" means it is not confirmed yet, and the customer may not have pressed send.',
      ar: 'يُحفظ الطلب عندما يفتح العميل واتساب. «جديد» يعني أنه لم يُؤكد بعد، وقد لا يكون العميل قد ضغط إرسال.',
    },
  },
  access: { read: isLoggedIn, create: () => false, update: isLoggedIn, delete: isOwner },
  disableDuplicate: true,
  hooks: { beforeChange: [moveOrderStock], afterChange: [refreshShopAfterStockMove] },
  fields: [
    {
      name: 'summary',
      type: 'ui',
      admin: {
        disableListColumn: true,
        components: { Field: '@/components/admin/OrderSummary#OrderSummary' },
      },
    },
    {
      name: 'status',
      type: 'select',
      label: { en: 'Status', ar: 'الحالة' },
      required: true,
      defaultValue: 'new',
      index: true,
      options: ORDER_STATUSES.map((status) => ({ ...status })),
      admin: {
        position: 'sidebar',
        components: { Cell: '@/components/admin/StatusCell#StatusCell' },
      },
    },
    {
      name: 'staffNote',
      type: 'textarea',
      label: { en: 'Staff note', ar: 'ملاحظة الموظفين' },
      admin: {
        position: 'sidebar',
        description: { en: 'The customer never sees this.', ar: 'لا تظهر للعميل.' },
      },
    },
    {
      name: 'number',
      type: 'text',
      label: { en: 'Order number', ar: 'رقم الطلب' },
      unique: true,
      access: locked,
      admin: inSummary,
    },
    {
      name: 'name',
      type: 'text',
      label: { en: 'Customer name', ar: 'اسم العميل' },
      required: true,
      access: locked,
      admin: inSummary,
    },
    {
      name: 'phone',
      type: 'text',
      label: { en: 'Phone', ar: 'الهاتف' },
      required: true,
      index: true,
      access: locked,
      admin: inSummary,
    },
    {
      name: 'email',
      type: 'email',
      label: { en: 'Email', ar: 'البريد الإلكتروني' },
      access: locked,
      admin: inSummary,
    },
    {
      name: 'source',
      type: 'select',
      label: { en: 'Ordered through', ar: 'مصدر الطلب' },
      defaultValue: 'website',
      options: ORDER_SOURCES.map((source) => ({ ...source })),
      access: locked,
      admin: inSummary,
    },
    {
      name: 'note',
      type: 'textarea',
      label: { en: 'Customer note', ar: 'ملاحظة العميل' },
      access: locked,
      admin: inSummary,
    },
    {
      name: 'items',
      type: 'array',
      label: { en: 'Items', ar: 'المنتجات' },
      required: true,
      access: locked,
      admin: inSummary,
      fields: itemFields,
    },
    {
      name: 'total',
      type: 'number',
      label: { en: 'Total (QAR)', ar: 'الإجمالي (ر.ق)' },
      required: true,
      access: locked,
      admin: inSummary,
    },
    {
      name: 'language',
      type: 'select',
      label: { en: 'Customer language', ar: 'لغة العميل' },
      required: true,
      access: locked,
      admin: inSummary,
      options: [
        { value: 'en', label: 'English' },
        { value: 'ar', label: 'العربية' },
      ],
    },
    {
      // Recognises the same order sent twice.
      name: 'fingerprint',
      type: 'text',
      required: true,
      index: true,
      access: { ...locked, read: () => false },
      admin: { hidden: true },
    },
    {
      // The phone with its country code, so one customer is found however they typed the number.
      name: 'phoneKey',
      type: 'text',
      index: true,
      access: locked,
      admin: { hidden: true },
    },
    {
      // The jars this order takes out of stock, with gift boxes opened up.
      name: 'stockUnits',
      type: 'json',
      access: locked,
      admin: { hidden: true },
    },
    {
      name: 'stockTaken',
      type: 'checkbox',
      defaultValue: false,
      access: locked,
      admin: { hidden: true },
    },
  ],
}
