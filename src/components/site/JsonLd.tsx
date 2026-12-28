export function JsonLd({ data }: { data: object }) {
  // Escaping "<" keeps admin-entered text from closing the script tag.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
