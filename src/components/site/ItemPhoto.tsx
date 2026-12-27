import Image from 'next/image'

import type { Photo } from '@/lib/catalog'

/** Shows one photo, or up to four side by side for a gift box without its own photo. */
export function ItemPhoto({
  photos,
  sizes,
  priority,
}: {
  photos: Photo[]
  sizes: string
  priority?: boolean
}) {
  const shown = photos.slice(0, 4)
  return (
    <div className="flex aspect-square items-center overflow-hidden rounded-2xl bg-white">
      {shown.map((photo, index) => (
        <Image
          key={`${photo.url}-${index}`}
          src={photo.url}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          priority={priority}
          className={
            shown.length === 1 ? 'size-full object-cover' : 'aspect-[1/2] min-w-0 flex-1 object-cover'
          }
        />
      ))}
    </div>
  )
}
