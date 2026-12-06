import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { useJuego } from '../juego/contexto'

export default function BotonRegresar({ a = '/inicio', className = '' }: { a?: string; className?: string }) {
  const { sonar } = useJuego()
  return (
    <Link
      to={a}
      aria-label="Regresar"
      data-sonido
      onClick={() => sonar('atras')}
      className={`grid size-16 shrink-0 place-items-center rounded-full bg-uva text-white transition-transform hover:scale-105 md:size-20 ${className}`}
    >
      <ArrowLeft className="size-8 md:size-10" strokeWidth={2.5} aria-hidden="true" />
    </Link>
  )
}
