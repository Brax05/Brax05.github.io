import { InkArrowUp } from '../art/InkArrow'

/** Cortina de tinta roja que tapa el salto al inicio (ver jumpToTop). */
export function JumpCurtain() {
  return (
    <div
      id="jump-curtain"
      aria-hidden="true"
      className="hatch-red pointer-events-none invisible fixed inset-0 z-[95] flex items-center justify-center bg-blood opacity-0"
    >
      <InkArrowUp className="h-[26vmin] w-auto text-ink" />
    </div>
  )
}
