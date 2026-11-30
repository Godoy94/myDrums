import { PADS, type PadCode } from '../data/pads.ts'
import { DrumPad } from './DrumPad.tsx'

type DrumKitProps = {
  activeCodes: ReadonlySet<PadCode>
  onPlay: (code: PadCode) => void
}

export function DrumKit({ activeCodes, onPlay }: DrumKitProps) {
  return (
    <div
      className="grid w-full grid-cols-3 gap-3 sm:gap-4"
      role="group"
      aria-label="Pads da bateria"
    >
      {PADS.map((pad) => (
        <DrumPad
          key={pad.id}
          pad={pad}
          active={activeCodes.has(pad.code)}
          onPlay={onPlay}
        />
      ))}
    </div>
  )
}
