import { Heart, Mail, UserPlus, UserRound, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import cara from '../assets/stickers/cara.webp'
import EnlaceExterno from '../components/EnlaceExterno'
import Offcanvas, { TituloSeccion } from '../components/Offcanvas'
import { perfil } from '../data/perfil'
import { useJuego } from '../juego/contexto'

const accion = 'flex h-11 flex-1 items-center justify-center gap-2 rounded-full font-medium transition-colors'

// Simula la solicitud de amistad de un videojuego: Mensaje abre el correo y Añadir, LinkedIn.
export default function PanelConexion() {
  const { sonar } = useJuego()
  const [favorita, setFavorita] = useState(false)
  const { correo, linkedin } = perfil.enlaces

  return (
    <Offcanvas titulo="Conexión">
      <TituloSeccion Icono={Users}>Solicitud de amistad</TituloSeccion>
      <article className="mt-5 rounded-3xl bg-white/[0.07] p-5">
        <div className="flex items-center gap-4">
          <img src={cara} alt="" className="size-16 shrink-0 rounded-2xl border-2 border-vino bg-rosa object-contain p-1" />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-medium">{perfil.nombre}</h3>
            <p className="text-sm text-white/65">{perfil.rol}</p>
            <p className="mt-1 font-terminal text-xl leading-none text-durazno">{perfil.nivel}</p>
          </div>
          <button
            type="button"
            data-sonido
            aria-pressed={favorita}
            aria-label={favorita ? 'Quitar de favoritas' : 'Marcar como favorita'}
            onClick={() => {
              sonar(favorita ? 'atras' : 'seleccion')
              setFavorita(!favorita)
            }}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <Heart className={`size-5 text-rosa transition-transform ${favorita ? 'scale-110 fill-rosa' : ''}`} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-5 flex gap-3">
          <EnlaceExterno href={correo && `mailto:${correo}`} className={`${accion} bg-rosa hover:bg-[#d27aa0]`} etiqueta="Enviar un mensaje por correo">
            <Mail className="size-4" aria-hidden="true" />
            Mensaje
          </EnlaceExterno>
          <EnlaceExterno href={linkedin} className={`${accion} border border-white/30 hover:bg-white/10`} etiqueta="Añadir en LinkedIn">
            <UserPlus className="size-4" aria-hidden="true" />
            Añadir
          </EnlaceExterno>
        </div>
      </article>
      <Link
        to="/perfil"
        className="mt-6 flex items-center justify-center gap-2 text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
      >
        <UserRound className="size-4" aria-hidden="true" />
        Ver su perfil completo
      </Link>
    </Offcanvas>
  )
}
