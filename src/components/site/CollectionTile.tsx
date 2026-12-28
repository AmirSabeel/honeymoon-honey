import Image from 'next/image'

import { Link } from '@/i18n/navigation'
import type { Photo } from '@/lib/catalog'

import { ArrowChip } from './ArrowLink'

export function CollectionTile({ href, name, photo }: { href: string; name: string; photo?: Photo }) {
  return (
    <Link
      href={href}
      className="group/arrow relative block aspect-[4/5] overflow-hidden rounded-card bg-forest text-white"
    >
      {photo && (
        <Image
          src={photo.url}
          alt=""
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 265px, 50vw"
          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover/arrow:scale-[1.04]"
        />
      )}
      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-forest-deep/95 via-forest-deep/50 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 lg:p-4">
        <span className="font-display text-lg leading-tight text-balance lg:text-[1.375rem] rtl:leading-snug">
          {name}
        </span>
        <span className="max-sm:hidden">
          <ArrowChip />
        </span>
      </span>
    </Link>
  )
}
