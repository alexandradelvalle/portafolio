import { useId } from 'react'

interface Props {
  etiqueta: string
  descripcion: string
  activo: boolean
  alCambiar: (activo: boolean) => void
}

export default function Interruptor({ etiqueta, descripcion, activo, alCambiar }: Props) {
  const id = useId()
  return (
    <div className="flex items-center justify-between gap-6">
      <div>
        <p id={id} className="font-medium">
          {etiqueta}
        </p>
        <p className="text-sm text-white/65">{descripcion}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={activo}
        aria-labelledby={id}
        data-sonido
        onClick={() => alCambiar(!activo)}
        className="relative h-[30px] w-[52px] shrink-0 rounded-full bg-white/20 transition-colors aria-checked:bg-salvia"
      >
        <span
          className={`absolute top-1 left-1 size-[22px] rounded-full bg-white shadow transition-transform ${activo ? 'translate-x-[22px]' : ''}`}
        />
      </button>
    </div>
  )
}
