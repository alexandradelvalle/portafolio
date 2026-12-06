import { useEffect, useEffectEvent, type RefObject } from 'react'

const ENFOCABLES = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

// Comportamiento de diálogo modal: foco dentro, Escape cierra, la página no hace scroll detrás
// y, al cerrar, el foco vuelve al control que lo abrió.
export function useDialogo(ref: RefObject<HTMLElement | null>, alCerrar: () => void) {
  const cerrar = useEffectEvent(alCerrar)

  useEffect(() => {
    const previo = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()

    const alPulsar = (e: KeyboardEvent) => {
      const dialogo = ref.current
      if (e.key === 'Escape') cerrar()
      if (e.key !== 'Tab' || !dialogo) return
      const enfocables = [...dialogo.querySelectorAll<HTMLElement>(ENFOCABLES)]
      const primero = enfocables[0]
      const ultimo = enfocables.at(-1)
      if (e.shiftKey && (document.activeElement === primero || document.activeElement === dialogo)) {
        e.preventDefault()
        ultimo?.focus()
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault()
        primero?.focus()
      }
    }
    document.addEventListener('keydown', alPulsar)
    return () => {
      document.removeEventListener('keydown', alPulsar)
      document.body.style.overflow = overflowPrevio
      previo?.focus()
    }
  }, [ref])
}
