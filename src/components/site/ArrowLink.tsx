import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { Link } from '@/i18n/navigation'

/** The main call to action: a honey pill that ends in a round arrow. */
export function ArrowLink({
  href,
  children,
  onClick,
  className = '',
}: {
  href: string
  children: ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <Link href={href} onClick={onClick} className={`btn-primary group/arrow ps-6 pe-2.5 ${className}`}>
      {children}
      <ArrowChip />
    </Link>
  )
}

export function ArrowChip() {
  return (
    <span
      aria-hidden
      className="grid size-7.5 shrink-0 place-items-center rounded-full bg-forest-deep text-white"
    >
      <ChevronRight
        className="size-4 transition-transform duration-350 ease-out-soft group-hover/arrow:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/arrow:-translate-x-0.5"
        strokeWidth={2}
      />
    </span>
  )
}
