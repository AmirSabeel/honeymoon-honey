import Image from 'next/image'

import type { ProductStory } from '@/lib/catalog'

import { Emphasis } from './Emphasis'

/** The honey close up on one half, short facts on dark green on the other. */
export function ProductHighlights({ title, photo, items }: ProductStory['highlights']) {
  return (
    <section
      className={`grid bg-forest-deep text-white [--stress:var(--color-honey)] ${photo ? 'lg:grid-cols-2' : ''}`}
    >
      {photo && (
        <div className="relative aspect-square lg:aspect-auto lg:min-h-115">
          <Image
            src={photo.url}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="reveal self-center px-5 py-11 sm:px-10 lg:max-w-150 lg:px-14">
        {title && (
          <h2 className="section-title">
            <Emphasis text={title} tail={1} />
          </h2>
        )}
        <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:mt-8">
          {items.map((item) => (
            <li key={item.id} className="border-t border-white/20 pt-4">
              <h3 className="card-title">{item.title}</h3>
              <p className="mt-2 text-white/75 rtl:leading-loose">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
