import { useEffect, type RefObject } from 'react'

export function useClickOutside(
  ref: RefObject<HTMLElement | null>,
  handler: () => void,
  enabled = true,
  ignoreRef?: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (!enabled) return

    function handleEvent(event: MouseEvent | TouchEvent) {
      const target = event.target as Node
      if (!ref.current || ref.current.contains(target)) return
      if (ignoreRef?.current?.contains(target)) return
      handler()
    }

    document.addEventListener('mousedown', handleEvent)
    document.addEventListener('touchstart', handleEvent)
    return () => {
      document.removeEventListener('mousedown', handleEvent)
      document.removeEventListener('touchstart', handleEvent)
    }
  }, [ref, handler, enabled, ignoreRef])
}
