import { useEffect, useRef } from 'react'
import { useKeyboard } from './useKeyboard.ts'

export function useDrumKeyboard(onCode: (code: string) => void) {
  const onCodeRef = useRef(onCode)

  useEffect(() => {
    onCodeRef.current = onCode
  }, [onCode])

  useKeyboard('keyup', (event) => {
    if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
    onCodeRef.current(event.code.toLowerCase())
  })
}
