import { useEffect } from 'react'

export function useKeyboard(handlers) {
  useEffect(() => {
    function onKeyDown(e) {
      const handler = handlers[e.key]
      if (handler) {
        e.preventDefault()
        handler()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handlers])
}
