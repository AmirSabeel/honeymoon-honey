/** Turns into a minus while its <details> is open. The <details> needs the `group` class. */
export function Plus() {
  return (
    <span aria-hidden className="relative grid size-5 shrink-0 place-items-center">
      <span className="absolute h-[1.5px] w-3.5 bg-current" />
      <span className="absolute h-3.5 w-[1.5px] bg-current transition-transform duration-350 ease-out-soft group-open:rotate-90" />
    </span>
  )
}
