import type { SimpleIcon } from 'simple-icons'
import linkedin from '../assets/logos/linkedin.png'
import type { Logo as LogoDato } from '../data/perfil'

interface Props {
  logo: LogoDato
  className?: string
  // Sin color, el logo toma el color de texto actual; con «marca», el color oficial.
  color?: 'marca' | 'actual'
}

export default function Logo({ logo, className = 'size-6', color = 'marca' }: Props) {
  if (logo.tipo === 'imagen') return <img src={logo.src} alt="" className={`${className} object-contain`} />
  return <IconoSimple icono={logo.icono} className={className} color={color} />
}

export function IconoSimple({
  icono,
  className,
  color = 'actual',
}: {
  icono: SimpleIcon
  className?: string
  color?: 'marca' | 'actual'
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill={color === 'marca' ? `#${icono.hex}` : 'currentColor'}>
      <path d={icono.path} />
    </svg>
  )
}

// LinkedIn no está en Simple Icons: el «in» es una máscara y el cuadro se pinta con CSS.
export function LogoLinkedin({ className = 'size-11', fondo = 'bg-black', letra = 'bg-white' }) {
  return (
    <span className={`${className} ${fondo} grid place-items-center rounded-[6px]`} aria-hidden="true">
      <span
        className={`${letra} size-[62%]`}
        style={{ mask: `url(${linkedin}) center / contain no-repeat` }}
      />
    </span>
  )
}
