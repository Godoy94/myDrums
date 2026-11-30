export const HIT_FEEDBACK_MS = 300
export const COMPOSITION_STEP_MS = 250

export const PADS = [
  { id: 'q', label: 'Q', code: 'keyq', src: '/sounds/keyq.wav' },
  { id: 'w', label: 'W', code: 'keyw', src: '/sounds/keyw.wav' },
  { id: 'e', label: 'E', code: 'keye', src: '/sounds/keye.wav' },
  { id: 'a', label: 'A', code: 'keya', src: '/sounds/keya.wav' },
  { id: 's', label: 'S', code: 'keys', src: '/sounds/keys.wav' },
  { id: 'd', label: 'D', code: 'keyd', src: '/sounds/keyd.wav' },
  { id: 'z', label: 'Z', code: 'keyz', src: '/sounds/keyz.wav' },
  { id: 'x', label: 'X', code: 'keyx', src: '/sounds/keyx.wav' },
  { id: 'c', label: 'C', code: 'keyc', src: '/sounds/keyc.wav' },
] as const

export type Pad = (typeof PADS)[number]
export type PadCode = Pad['code']

const PAD_CODES: ReadonlySet<string> = new Set(PADS.map((pad) => pad.code))

export function isPadCode(value: string): value is PadCode {
  return PAD_CODES.has(value)
}

export function padFromCode(code: PadCode): Pad {
  const pad = PADS.find((item) => item.code === code)
  if (!pad) {
    throw new Error(`Pad desconhecido: ${code}`)
  }
  return pad
}
