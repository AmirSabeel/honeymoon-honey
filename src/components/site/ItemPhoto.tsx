import Image from 'next/image'

import type { Photo } from '@/lib/catalog'

/**
 * A square frame for product photos shot on white. Blending drops the white, so the jar stands on
 * the card colour. Takes one photo, or up to three side by side for a gift box without its own
 * photo. The hover photo fades in when the pointer is over the parent card.
 */
export function ItemPhoto({
  photos,
  hoverPhoto,
  sizes,
  preload,
}: {
  photos: Photo[]
  hoverPhoto?: Photo
  sizes: string
  preload?: boolean
}) {
  return (
    <div className="relative flex aspect-square overflow-hidden bg-mist">
      {photos.slice(0, 3).map((photo, index) => (
        <Image
          key={`${photo.url}-${index}`}
          src={photo.url}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          preload={preload}
          className="h-full min-w-0 flex-1 object-contain mix-blend-multiply"
        />
      ))}
      {hoverPhoto && (
        <Image
          src={hoverPhoto.url}
          alt=""
          width={hoverPhoto.width}
          height={hoverPhoto.height}
          sizes={sizes}
          className="absolute inset-0 size-full scale-[1.04] object-cover opacity-0 transition-[opacity,scale] duration-600 ease-out-soft group-has-focus-visible:scale-100 group-has-focus-visible:opacity-100 pointer-fine:group-hover:scale-100 pointer-fine:group-hover:opacity-100"
        />
      )}
    </div>
  )
}
