import { Carousel } from './Carousel'
import { ItemCard, type CardItem } from './ItemCard'

/** Product cards in a carousel: four across on computers, or three when there are only three. */
export function ItemCarousel({ items, label }: { items: CardItem[]; label?: string }) {
  const wide =
    items.length === 3 ? 'lg:w-[calc((100%-1.25rem)/3)]' : 'lg:w-[calc((100%-1.875rem)/4)]'
  return (
    <Carousel label={label} itemClass={`w-[62%] max-[23rem]:w-[74%] sm:w-[40%] ${wide}`}>
      {items.map((item) => (
        <ItemCard key={item.key} item={item} />
      ))}
    </Carousel>
  )
}
