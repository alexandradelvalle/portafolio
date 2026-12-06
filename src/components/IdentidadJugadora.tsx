import { Link } from 'react-router'
import cara from '../assets/stickers/cara.webp'
import { perfil } from '../data/perfil'

// Cara y nombre: llevan de vuelta al selector de personaje, como «editar perfil» en un juego.
export default function IdentidadJugadora() {
  return (
    <Link to="/inicio" className="group flex items-center gap-5" aria-label="Volver al selector de personaje">
      <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-rosa sm:size-14 transition group-hover:scale-105 md:size-[74px]">
        <img src={cara} alt="" className="w-[85%] translate-y-[6%]" />
      </span>
      <span className="text-xl text-black">{perfil.nombre}</span>
    </Link>
  )
}
