import { Play, Settings, UserPlus } from 'lucide-react'
import { Link, Outlet } from 'react-router'
import fondo from '../assets/fondos/portada-lago.webp'
import { perfil } from '../data/perfil'
import { useJuego } from '../juego/contexto'

const botonSecundario =
  'flex items-center gap-3 rounded-3xl bg-uva px-5 py-3 font-terminal text-2xl text-hueso transition-transform hover:-translate-y-0.5 md:gap-4 md:px-6 md:text-3xl'

export default function Portada() {
  const { sonar } = useJuego()
  return (
    <main
      className="min-h-svh bg-cover bg-left [image-rendering:pixelated]"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <div className="flex min-h-svh flex-col justify-center gap-10 px-[clamp(1.5rem,13vw,12rem)] [image-rendering:auto]">
        <hgroup>
          <p className="font-pixel text-[clamp(1.25rem,2.2vw,2rem)] uppercase">Hola, soy</p>
          <h1 className="mt-6 font-pixel text-[clamp(2.25rem,6.7vw,6rem)] leading-none text-uva uppercase">
            Alexandra
            <br />
            Del Valle
          </h1>
          <p className="mt-6 font-terminal text-[clamp(2rem,3.3vw,3rem)]">{perfil.titular}</p>
        </hgroup>

        <nav className="flex w-fit flex-col gap-6" aria-label="Menú principal">
          <Link
            to="/inicio"
            data-sonido
            onClick={() => sonar('seleccion')}
            className="flex items-center justify-center gap-6 rounded-4xl bg-uva px-8 py-5 font-pixel text-xl text-hueso uppercase transition-transform hover:-translate-y-0.5 md:gap-12 md:px-14 md:py-8 md:text-3xl"
          >
            Cargar mundo
            <Play className="size-8 fill-current" aria-hidden="true" />
          </Link>
          <div className="flex flex-wrap gap-4 md:gap-6">
            <Link to="/ajustes" className={botonSecundario}>
              <Settings className="size-8" aria-hidden="true" />
              Ajustes
            </Link>
            <Link to="/conexion" className={botonSecundario}>
              <UserPlus className="size-8" aria-hidden="true" />
              Conexión
            </Link>
          </div>
        </nav>
      </div>
      <Outlet />
    </main>
  )
}
