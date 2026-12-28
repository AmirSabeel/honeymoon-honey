import type { CollectionConfig } from 'payload'

import { isLoggedIn, isOwner, isOwnerField, isOwnerOrSelf } from '@/access'
import { env } from '@/lib/env'
import { resetEmailHtml, resetEmailSubject } from '@/lib/reset-email'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: { en: 'User', ar: 'مستخدم' },
    plural: { en: 'Users', ar: 'المستخدمون' },
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    forgotPassword: {
      expiration: 60 * 60 * 1000,
      generateEmailSubject: ({ req } = {}) => resetEmailSubject(req?.i18n.language),
      generateEmailHTML: ({ req, token } = {}) =>
        resetEmailHtml(env.NEXT_PUBLIC_SITE_URL, token ?? '', req?.i18n.language),
    },
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: { en: 'Settings', ar: 'الإعدادات' },
    hidden: ({ user }) => user?.role !== 'owner',
  },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: isOwner,
    read: isOwnerOrSelf,
    update: isOwnerOrSelf,
    delete: isOwner,
    unlock: isOwner,
    readVersions: isLoggedIn,
  },
  hooks: {
    beforeValidate: [
      // The first account is the store owner; everyone else starts as staff.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        return totalDocs === 0 ? { ...data, role: 'owner' } : data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', label: { en: 'Name', ar: 'الاسم' }, required: true },
    {
      name: 'role',
      type: 'select',
      label: { en: 'Role', ar: 'الصلاحية' },
      required: true,
      defaultValue: 'staff',
      saveToJWT: true,
      options: [
        { value: 'owner', label: { en: 'Owner', ar: 'مالك' } },
        { value: 'staff', label: { en: 'Staff', ar: 'موظف' } },
      ],
      access: { create: isOwnerField, update: isOwnerField },
    },
  ],
}
