import { ChevronRight, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import base from '../assets/avatares/base.webp'
import fondo from '../assets/fondos/inicio-marco-flores.webp'
import cara from '../assets/stickers/cara.webp'
import laptop from '../assets/stickers/laptop.webp'
import maletin from '../assets/stickers/maletin.webp'
import pincel from '../assets/stickers/pincel.webp'
import BotonRegresar from '../components/BotonRegresar'
import CursorPixel from '../components/CursorPixel'
import { facetas, habilidadesBlandas, perfil } from '../data/perfil'
import { useJuego, type Avatar } from '../juego/contexto'

// «Base» es una apariencia más: elegirla hace lo que antes hacía «Restablecer avatar».
const apariencias: { id: Avatar; nombre: string; icono: string; imagen: string; faceta: string; descripcion: string }[] = [
  {
    id: 'base',
    nombre: 'Base',
    icono: cara,
    imagen: base,
    faceta: 'Base',
    descripcion: 'Mi versión de todos los días. Elige un objeto para ver mis otras facetas.',
  },
  ...(['desarrolladora', 'administradora', 'creativa'] as const).map((id, i) => ({
    id,
    nombre: ['Desarrolladora', 'Administradora', 'Creativa'][i],
    icono: [laptop, maletin, pincel][i],
    imagen: facetas[i].imagen,
    faceta: facetas[i].nombre,
    descripcion: facetas[i].descripcion,
  })),
]

const destinos = [
  { a: '/skills', titulo: 'Skills', descripcion: 'La tienda de mis herramientas' },
  { a: '/proyectos', titulo: 'Proyectos', descripcion: 'Mi diario de misiones' },
  { a: '/contacto', titulo: 'Contacto', descripcion: 'El buzón para escribirme' },
  { a: '/perfil', titulo: 'Mi perfil', descripcion: 'Todo mi portafolio en una página' },
]

const tarjeta = 'min-w-0 rounded-3xl border border-[#E6DDEA] bg-[#FBFBF9] shadow-[0_12px_30px_rgb(46_26_51/0.12)]'
const etiqueta = 'font-terminal text-2xl leading-none text-uva-medio'

export default function Inicio() {
  const { avatar, elegirAvatar, sonar } = useJuego()
  const elegida = apariencias.find((a) => a.id === avatar) ?? apariencias[0]
  // La animación es la respuesta a elegir; al entrar en la vista el avatar ya está ahí.
  const [animar, setAnimar] = useState(false)

  return (
    <main className="min-h-svh bg-uva p-3 sm:px-10 sm:py-7">
      <div
        className="flex min-h-[calc(100svh-1.5rem)] flex-col gap-6 rounded-[36px] bg-cover bg-center px-3 py-4 sm:min-h-[calc(100svh-3.5rem)] sm:px-8 sm:py-6 lg:px-10 lg:py-8"
        style={{ backgroundImage: `url(${fondo})` }}
      >
        <header className="flex items-center gap-4 rounded-[50px] bg-hueso/92 p-3 sm:gap-6">
          <BotonRegresar a="/" />
          <div className="min-w-0">
            <h1 className="font-pixel text-[18px] leading-tight text-uva uppercase sm:text-[26px] sm:leading-none lg:text-[34px]">Selecciona tu personaje</h1>
            <p className="mt-2 font-terminal text-[22px] leading-none text-uva-medio lg:text-[26px]">Elige una faceta y explora el mundo</p>
          </div>
          <Link
            to="/perfil"
            aria-label="Ver mi perfil completo"
            className="ml-auto grid size-12 shrink-0 place-items-center rounded-[14px] border-[1.5px] border-uva font-medium text-uva transition-colors hover:bg-uva/5 lg:flex lg:size-auto lg:min-h-[52px] lg:gap-2.5 lg:px-[22px]"
          >
            <UserRound className="size-5" aria-hidden="true" />
            <span className="hidden lg:inline">Ver mi perfil completo</span>
          </Link>
        </header>

        <div className="grid flex-1 gap-7 lg:grid-cols-[320px_minmax(0,1fr)_340px]">
          <section aria-label="Ficha de personaje" className={`${tarjeta} order-2 flex flex-col px-7 py-[30px] lg:order-none`}>
            <p className={etiqueta}>Ficha de personaje</p>
            <h2 className="mt-3.5 font-pixel text-[26px] leading-[1.05] text-uva uppercase">
              Alexandra
              <br />
              Del Valle
            </h2>
            <dl className="mt-[22px] grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-[18px] gap-y-2.5">
              {[
                ['Rol', perfil.rol],
                ['Nivel', 'Junior'],
                ['Zona', perfil.zona],
              ].map(([dato, valor]) => (
                <div key={dato} className="contents">
                  <dt className="font-terminal text-[22px] leading-tight text-uva-medio">{dato}</dt>
                  <dd className="text-[15px] font-medium">{valor}</dd>
                </div>
              ))}
            </dl>
            <hr className="my-[26px] border-[#E6DDEA]" />
            <div aria-live="polite">
              <p className={etiqueta}>Faceta activa</p>
              <h3 className="mt-2.5 text-[22px] leading-tight font-semibold">{elegida.faceta}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#3D2843]">{elegida.descripcion}</p>
            </div>
            <hr className="my-[26px] border-[#E6DDEA]" />
            <p className={etiqueta}>Habilidades blandas</p>
            <ul className="mt-3.5 grid gap-2.5 text-[15px]">
              {habilidadesBlandas.map((h) => (
                <li key={h.nombre} className="flex items-center gap-2.5">
                  <span className="size-2 shrink-0" style={{ background: h.color }} aria-hidden="true" />
                  {h.nombre}
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="Personaje" className="order-1 flex min-w-0 flex-col items-center justify-end lg:order-none">
            <div className="relative flex justify-center">
              <div
                aria-hidden="true"
                className="absolute bottom-1 h-9 w-[min(280px,70%)] rounded-full bg-uva/22 blur-[8px]"
              />
              <img
                key={avatar}
                src={elegida.imagen}
                alt={`Avatar de Alexandra: ${elegida.faceta}`}
                className={`${animar ? 'animate-avatar' : ''} relative block h-[min(48svh,420px)] w-auto lg:h-[min(56svh,530px)]`}
              />
            </div>
            <div role="group" aria-label="Apariencia" className="mt-[22px] grid grid-cols-2 gap-x-8 gap-y-4 sm:flex sm:gap-3.5">
              {apariencias.map((a) => {
                const activa = a.id === avatar
                return (
                  <div key={a.id} className="flex flex-col items-center gap-2">
                    <span aria-hidden="true" className="flex h-3.5 items-end">
                      {activa && (
                        <svg viewBox="0 0 5 4" shapeRendering="crispEdges" className="h-[13px] w-4 fill-rosa">
                          <path d="M0 0h5v1h-1v1h-1v1h-1v-1h-1v-1h-1z" />
                        </svg>
                      )}
                    </span>
                    <button
                      type="button"
                      data-sonido
                      onClick={() => {
                        sonar(a.id === 'base' ? 'atras' : 'seleccion')
                        setAnimar(true)
                        elegirAvatar(a.id)
                      }}
                      aria-pressed={activa}
                      aria-label={a.nombre}
                      className="grid size-[72px] place-items-center rounded-[18px] border border-[#E6DDEA] bg-[#FBFBF9]/90 p-2 shadow-[0_4px_12px_rgb(46_26_51/0.08)] transition hover:-translate-y-0.5 aria-pressed:border-[3px] aria-pressed:border-rosa aria-pressed:bg-white aria-pressed:shadow-[0_12px_24px_rgb(46_26_51/0.2)] sm:size-[108px] sm:rounded-[22px] sm:p-2.5"
                    >
                      <img src={a.icono} alt="" className="max-h-full max-w-full object-contain" />
                    </button>
                    <span className={`font-terminal text-lg leading-none sm:text-[22px] ${activa ? 'text-uva' : 'text-[#5A4560]'}`}>{a.nombre}</span>
                  </div>
                )
              })}
            </div>
          </section>

          <nav aria-label="Explorar" className={`${tarjeta} order-3 flex flex-col px-[22px] py-[30px] lg:order-none`}>
            <p className={`${etiqueta} pl-2`}>Explorar</p>
            <ul className="mt-4 grid gap-2">
              {destinos.map((d) => (
                <li key={d.a}>
                  <Link
                    to={d.a}
                    className="group flex min-h-20 items-center gap-3 rounded-2xl py-3 pr-3.5 pl-3 transition-colors hover:bg-uva hover:text-white focus-visible:bg-uva focus-visible:text-white"
                  >
                    <CursorPixel className="invisible h-[15px] w-3 fill-durazno group-hover:visible group-focus-visible:visible" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-pixel text-xl leading-tight uppercase">{d.titulo}</span>
                      <span className="mt-1.5 block text-sm opacity-85">{d.descripcion}</span>
                    </span>
                    <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </main>
  )
}
