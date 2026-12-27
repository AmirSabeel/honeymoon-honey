import type { CollectionConfig } from 'payload'

import { anyone, isLoggedIn } from '@/access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: { en: 'Photo', ar: 'صورة' },
    plural: { en: 'Photos', ar: 'الصور' },
  },
  admin: { group: { en: 'Catalog', ar: 'المنتجات' } },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  upload: {
    staticDir: 'media',
    // SVG is left out on purpose: it can carry scripts.
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    resizeOptions: { width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true },
    imageSizes: [{ name: 'thumbnail', width: 300, height: 300, fit: 'inside' }],
    adminThumbnail: 'thumbnail',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: { en: 'Describe the photo', ar: 'وصف الصورة' },
      required: true,
      localized: true,
    },
  ],
}
