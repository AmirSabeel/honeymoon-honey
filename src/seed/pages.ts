import type { Payload } from 'payload'

import { samplePages } from './content'

/** Adds the sample help pages that do not exist yet. */
export async function addSamplePages(payload: Payload) {
  const context = { skipRevalidate: true }
  for (const { slug, name, text } of samplePages) {
    const { totalDocs } = await payload.count({
      collection: 'pages',
      where: { slug: { equals: slug } },
    })
    if (totalDocs > 0) continue
    const page = await payload.create({
      collection: 'pages',
      data: { slug, name: name.en, text: text.en },
      locale: 'en',
      context,
    })
    await payload.update({
      collection: 'pages',
      id: page.id,
      data: { name: name.ar, text: text.ar },
      locale: 'ar',
      context,
    })
  }
}
