import { useEffect, useRef } from 'react'

type KeyboardEventType = 'keydown' | 'keyup'

export function useKeyboard(
  type: KeyboardEventType,
  handler: (event: KeyboardEvent) => void,
) {
  const handlerRef = useRef(handler)

  useEffect(() => {
    handlerRef.current = handler
  }, [handler])

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      handlerRef.current(event)
    }

    window.addEventListener(type, listener)
    return () => window.removeEventListener(type, listener)
  }, [type])
}
