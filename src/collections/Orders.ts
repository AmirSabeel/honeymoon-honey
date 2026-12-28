import type { CollectionConfig, Field, FieldAccess } from 'payload'

import { isLoggedIn, isOwner } from '@/access'

/** What the customer sent is a record. Only the checkout writes it, and nobody edits it. */
const locked: { create: FieldAccess; update: FieldAccess } = {
  create: () => false,
  update: () => false,
}

const itemFields: Field[] = [
  { name: 'name', type: 'text', label: { en: 'Item', ar: 'المنتج' }, required: true },
  { name: 'detail', type: 'text', label: { en: 'Weight or contents', ar: 'الوزن أو المحتويات' } },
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
    defaultColumns: ['number', 'status', 'name', 'phone', 'total', 'createdAt'],
    listSearchableFields: ['number', 'name', 'phone'],
    group: { en: 'Sales', ar: 'المبيعات' },
    description: {
      en: 'An order is saved when the customer opens WhatsApp. "New" means it is not confirmed yet, and the customer may not have pressed send.',
      ar: 'يُحفظ الطلب عندما يفتح العميل واتساب. «جديد» يعني أنه لم يُؤكد بعد، وقد لا يكون العميل قد ضغط إرسال.',
    },
  },
  access: { read: isLoggedIn, create: () => false, update: isLoggedIn, delete: isOwner },
  disableDuplicate: true,
  fields: [
    {
      name: 'status',
      type: 'select',
      label: { en: 'Status', ar: 'الحالة' },
      required: true,
      defaultValue: 'new',
      index: true,
      options: [
        { value: 'new', label: { en: 'New', ar: 'جديد' } },
        { value: 'confirmed', label: { en: 'Confirmed', ar: 'مؤكد' } },
        { value: 'delivered', label: { en: 'Delivered', ar: 'تم التوصيل' } },
        { value: 'cancelled', label: { en: 'Cancelled', ar: 'ملغي' } },
      ],
    },
    {
      name: 'staffNote',
      type: 'textarea',
      label: { en: 'Staff note', ar: 'ملاحظة الموظفين' },
      admin: {
        description: { en: 'The customer never sees this.', ar: 'لا تظهر للعميل.' },
      },
    },
    {
      name: 'number',
      type: 'text',
      label: { en: 'Order number', ar: 'رقم الطلب' },
      unique: true,
      access: locked,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: { en: 'Customer name', ar: 'اسم العميل' },
          required: true,
          access: locked,
        },
        {
          name: 'phone',
          type: 'text',
          label: { en: 'Phone', ar: 'الهاتف' },
          required: true,
          index: true,
          access: locked,
        },
      ],
    },
    {
      name: 'note',
      type: 'textarea',
      label: { en: 'Customer note', ar: 'ملاحظة العميل' },
      access: locked,
    },
    {
      name: 'items',
      type: 'array',
      label: { en: 'Items', ar: 'المنتجات' },
      required: true,
      access: locked,
      fields: [{ type: 'row', fields: itemFields }],
    },
    {
      name: 'total',
      type: 'number',
      label: { en: 'Total (QAR)', ar: 'الإجمالي (ر.ق)' },
      required: true,
      access: locked,
    },
    {
      name: 'language',
      type: 'select',
      label: { en: 'Customer language', ar: 'لغة العميل' },
      required: true,
      access: locked,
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
  ],
}
