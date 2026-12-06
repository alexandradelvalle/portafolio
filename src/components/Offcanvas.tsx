import { X, type LucideIcon } from 'lucide-react'
import { useId, useRef, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { useDialogo } from '../hooks/useDialogo'
import { useJuego } from '../juego/contexto'
import RedesSociales from './RedesSociales'

// Panel lateral derecho, como el offcanvas de Bootstrap que pide el diseño. Cerrar vuelve a la Portada.
export default function Offcanvas({ titulo, children }: { titulo: string; children: ReactNode }) {
  const navigate = useNavigate()
  const { sonar } = useJuego()
  const idTitulo = useId()
  const panel = useRef<HTMLElement>(null)

  const cerrar = () => {
    sonar('atras')
    navigate('/')
  }

  useDialogo(panel, cerrar)

  return (
    <div className="fixed inset-0 z-40">
      <div className="animate-aparecer absolute inset-0 bg-[#1d0e22]/40 backdrop-blur-[4px]" onClick={cerrar} aria-hidden="true" />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
        tabIndex={-1}
        className="animate-deslizar absolute inset-y-0 right-0 flex w-[440px] max-w-full flex-col bg-uva text-white shadow-[-24px_0_60px_rgb(29_14_34/0.35)] outline-none"
      >
        <header className="flex items-center justify-between px-8 pt-8 pb-6">
          <h2 id={idTitulo} className="font-terminal text-[34px] leading-none">
            {titulo}
          </h2>
          <button
            type="button"
            onClick={cerrar}
            data-sonido
            aria-label="Cerrar"
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10"
          >
            <X className="size-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </header>
        <div className="mx-8 h-px bg-white/15" />
        <div className="flex-1 overflow-y-auto px-8 py-8">{children}</div>
        <footer className="mx-8 flex items-center justify-between border-t border-white/15 py-6">
          <span className="text-sm text-white/65">Encuéntrame en</span>
          <RedesSociales tono="claro" tamano="size-8" />
        </footer>
      </aside>
    </div>
  )
}

export function TituloSeccion({ Icono, children }: { Icono: LucideIcon; children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 font-terminal text-[26px] leading-none text-white/80">
      <Icono className="size-5" aria-hidden="true" />
      {children}
    </h3>
  )
}
