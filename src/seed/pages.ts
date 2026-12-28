import type { Payload } from 'payload'

import { helpPages } from './page-content'

// The first line of the earlier placeholder pages.
const PLACEHOLDER = { en: 'Sample text. Replace it', ar: 'نص تجريبي. استبدله' }

/** Adds missing help pages and replaces placeholder ones. Text edited by staff is never changed. */
export async function addHelpPages(payload: Payload) {
  const context = { skipRevalidate: true }
  for (const { slug, name, text } of helpPages) {
    const { docs } = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      locale: 'all',
      limit: 1,
    })
    // With every locale requested, localized fields hold one value per language.
    const current = docs[0]?.text as unknown as Partial<Record<'en' | 'ar', string>> | undefined
    let id = docs[0]?.id

    if (id === undefined) {
      const page = await payload.create({
        collection: 'pages',
        data: { slug, name: name.en, text: text.en },
        locale: 'en',
        context,
      })
      id = page.id
    } else if (current?.en?.startsWith(PLACEHOLDER.en)) {
      await payload.update({ collection: 'pages', id, data: { text: text.en }, locale: 'en', context })
    }

    if (!current?.ar || current.ar.startsWith(PLACEHOLDER.ar)) {
      await payload.update({
        collection: 'pages',
        id,
        data: { name: name.ar, text: text.ar },
        locale: 'ar',
        context,
      })
    }
  }
}
