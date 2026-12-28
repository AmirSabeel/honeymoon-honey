import { Emphasis } from './Emphasis'

export function SectionHeading({
  title,
  tail,
  centered,
}: {
  title?: string | null
  tail?: number
  centered?: boolean
}) {
  return (
    <h2 className={`reveal section-title mb-5 lg:mb-7 ${centered ? 'text-center' : ''}`}>
      <Emphasis text={title} tail={tail} />
    </h2>
  )
}
