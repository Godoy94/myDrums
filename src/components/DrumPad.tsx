import { useRef } from 'react'
import type { Pad, PadCode } from '../data/pads.ts'

type DrumPadProps = {
  pad: Pad
  active: boolean
  onPlay: (code: PadCode) => void
}

const POINTER_CLICK_WINDOW_MS = 500

export function DrumPad({ pad, active, onPlay }: DrumPadProps) {
  const lastPointerPlay = useRef(0)

  function playFromPointer() {
    lastPointerPlay.current = performance.now()
    onPlay(pad.code)
  }

  const className = [
    'pad-key relative flex aspect-square min-h-16 items-center justify-center rounded-2xl border text-3xl font-semibold sm:text-4xl',
    'select-none touch-manipulation transition duration-150',
    'shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_24px_rgba(0,0,0,0.28)]',
    'hover:border-white/35 hover:bg-white/10',
    'border-white/25 bg-zinc-900 text-white',
  ].join(' ')

  return (
    <button
      type="button"
      data-key={pad.code}
      data-active={active ? 'true' : 'false'}
      aria-label={`Tocar som da tecla ${pad.label}`}
      aria-pressed={active}
      className={className}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        playFromPointer()
      }}
      onKeyDown={(event) => {
        if (event.repeat) return
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        playFromPointer()
      }}
      onClick={() => {
        if (performance.now() - lastPointerPlay.current < POINTER_CLICK_WINDOW_MS) {
          return
        }
        onPlay(pad.code)
      }}
    >
      <span aria-hidden="true">{pad.label}</span>
    </button>
  )
}
