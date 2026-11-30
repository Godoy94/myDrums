import { useCallback, useEffect, useRef, useState } from 'react'
import {
  COMPOSITION_STEP_MS,
  HIT_FEEDBACK_MS,
  PADS,
  isPadCode,
  padFromCode,
  type PadCode,
} from '../data/pads.ts'
import { useDrumKeyboard } from './useDrumKeyboard.ts'

export function useDrumKit() {
  const playersRef = useRef<Map<PadCode, HTMLAudioElement> | null>(null)
  const flashTimersRef = useRef<Map<PadCode, number>>(new Map())
  const sequenceTimersRef = useRef<number[]>([])
  const hitCountRef = useRef(0)
  const [activeCodes, setActiveCodes] = useState<ReadonlySet<PadCode>>(
    () => new Set(),
  )
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    const players = new Map<PadCode, HTMLAudioElement>()

    for (const pad of PADS) {
      const audio = new Audio(pad.src)
      audio.preload = 'auto'
      players.set(pad.code, audio)
    }

    const flashTimers = flashTimersRef.current
    const sequenceTimers = sequenceTimersRef.current
    playersRef.current = players

    return () => {
      for (const audio of players.values()) {
        audio.pause()
        audio.src = ''
      }
      playersRef.current = null

      for (const timer of flashTimers.values()) {
        window.clearTimeout(timer)
      }
      flashTimers.clear()

      for (const timer of sequenceTimers) {
        window.clearTimeout(timer)
      }
      sequenceTimers.length = 0
    }
  }, [])

  const flash = useCallback((code: PadCode) => {
    setActiveCodes((current) => {
      if (current.has(code)) return current
      const next = new Set(current)
      next.add(code)
      return next
    })

    const previous = flashTimersRef.current.get(code)
    if (previous !== undefined) window.clearTimeout(previous)

    const timer = window.setTimeout(() => {
      flashTimersRef.current.delete(code)
      setActiveCodes((current) => {
        if (!current.has(code)) return current
        const next = new Set(current)
        next.delete(code)
        return next
      })
    }, HIT_FEEDBACK_MS)

    flashTimersRef.current.set(code, timer)
  }, [])

  const playPad = useCallback(
    (code: PadCode) => {
      const audio = playersRef.current?.get(code)
      if (audio) {
        audio.currentTime = 0
        void audio.play().catch(() => {
          // The browser can reject playback before the first gesture.
        })
      }

      flash(code)
      hitCountRef.current += 1
      const mark = hitCountRef.current % 2 === 0 ? '.' : ''
      setAnnouncement(`Tecla ${padFromCode(code).label} tocada${mark}`)
    },
    [flash],
  )

  const playCode = useCallback(
    (code: string) => {
      if (!isPadCode(code)) return
      playPad(code)
    },
    [playPad],
  )

  useDrumKeyboard(playCode)

  const playComposition = useCallback(
    (song: string) => {
      const sequenceTimers = sequenceTimersRef.current
      for (const timer of sequenceTimers) {
        window.clearTimeout(timer)
      }
      sequenceTimers.length = 0

      if (song === '') return

      const notes = song.toLowerCase().split('')
      notes.forEach((note, index) => {
        const code = `key${note}`
        if (index === 0) {
          playCode(code)
          return
        }

        const timer = window.setTimeout(() => {
          playCode(code)
        }, index * COMPOSITION_STEP_MS)
        sequenceTimers.push(timer)
      })
    },
    [playCode],
  )

  return { activeCodes, playPad, playComposition, announcement }
}
