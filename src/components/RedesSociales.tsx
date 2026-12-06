import { siGithub } from 'simple-icons'
import { perfil } from '../data/perfil'
import EnlaceExterno from './EnlaceExterno'
import { IconoSimple, LogoLinkedin } from './Logo'

// «claro» va sobre fondos morados; «oscuro», sobre fondos claros.
export default function RedesSociales({ tono, tamano = 'size-11' }: { tono: 'claro' | 'oscuro'; tamano?: string }) {
  const claro = tono === 'claro'
  return (
    <div className="flex items-center justify-center gap-8">
      <EnlaceExterno href={perfil.enlaces.github} etiqueta="GitHub" className="transition-transform hover:-translate-y-0.5">
        <IconoSimple icono={siGithub} className={`${tamano} ${claro ? 'text-white' : 'text-black'}`} />
      </EnlaceExterno>
      <EnlaceExterno href={perfil.enlaces.linkedin} etiqueta="LinkedIn" className="transition-transform hover:-translate-y-0.5">
        <LogoLinkedin className={tamano} fondo={claro ? 'bg-white' : 'bg-black'} letra={claro ? 'bg-black' : 'bg-white'} />
      </EnlaceExterno>
    </div>
  )
}
