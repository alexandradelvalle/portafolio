import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { siGithub } from 'simple-icons'
import CabeceraSeccion from '../components/CabeceraSeccion'
import CursorPixel from '../components/CursorPixel'
import EnlaceExterno from '../components/EnlaceExterno'
import Logo, { IconoSimple } from '../components/Logo'
import { perfil, proyectos, todasLasSkills, type Proyecto } from '../data/perfil'
import { useJuego } from '../juego/contexto'

const PROXIMA = 'proxima'

const botonPrimario =
  'inline-flex min-h-[52px] items-center gap-2 rounded-[14px] bg-uva px-[22px] font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#5a3366]'
const botonSecundario =
  'inline-flex min-h-[52px] items-center gap-2 rounded-[14px] border-[1.5px] border-uva px-[22px] font-medium text-uva transition hover:-translate-y-0.5 hover:bg-uva/5'

function Mision({
  titulo,
  resumen,
  estado,
  activa,
  alElegir,
}: {
  titulo: string
  resumen: string
  estado: string
  activa: boolean
  alElegir: () => void
}) {
  return (
    <li>
      <button
        type="button"
        data-sonido
        onClick={alElegir}
        aria-pressed={activa}
        className="w-full rounded-2xl border-2 border-[#E6DDEA] bg-[#F4F0F6] px-5 py-[18px] text-left transition-colors hover:border-uva/40 aria-pressed:border-uva aria-pressed:bg-uva aria-pressed:text-white"
      >
        <span className="flex items-center gap-2.5 text-xl font-semibold">
          {activa && <CursorPixel className="h-3 w-2.5 fill-durazno" />}
          {titulo}
        </span>
        <span className="mt-1 block text-[15px] opacity-85">{resumen}</span>
        <span className="mt-2 block font-terminal text-[22px] leading-none opacity-85">{estado}</span>
      </button>
    </li>
  )
}

function Detalle({ proyecto }: { proyecto: Proyecto }) {
  const equipo = proyecto.tecnologias.map((t) => todasLasSkills.find((s) => s.nombre === t)).filter((s) => s !== undefined)
  return (
    <>
      <div className="marco-pixel bg-[#E6DDEA] p-2">
        {proyecto.imagen ? (
          <img src={proyecto.imagen} alt={`Captura de ${proyecto.nombre}`} className="marco-pixel block aspect-video w-full object-cover" />
        ) : (
          <div className="marco-pixel grid aspect-video max-h-[390px] w-full place-items-center bg-[#F4F0F6] font-terminal text-[28px] text-uva-medio">
            Captura pendiente
          </div>
        )}
      </div>
      <div className="mt-[30px] flex flex-wrap items-end justify-between gap-8">
        <div className="min-w-0">
          <h2 className="text-[clamp(28px,2.5vw,36px)] leading-tight font-semibold">{proyecto.nombre}</h2>
          <p className="mt-2.5 text-[19px] text-[#3D2843]">{proyecto.descripcion}.</p>
          <div className="mt-[18px] flex flex-wrap items-center gap-x-[18px] gap-y-2">
            <span className="font-terminal text-2xl text-uva-medio">Equipo</span>
            {equipo.map((s) => (
              <span key={s.nombre} className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-[9px] border border-[#E6DDEA] bg-white">
                  <Logo logo={s.logo} className="size-[22px]" />
                </span>
                {s.nombre}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <EnlaceExterno href={proyecto.codigo} etiqueta={`Ver código de ${proyecto.nombre}`} className={botonPrimario}>
            Ver código
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </EnlaceExterno>
          <EnlaceExterno href={proyecto.demo} etiqueta={`Ver demo de ${proyecto.nombre}`} className={botonSecundario}>
            Ver demo
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </EnlaceExterno>
        </div>
      </div>
    </>
  )
}

export default function Proyectos() {
  const { sonar } = useJuego()
  const [elegido, setElegido] = useState(proyectos[0]?.nombre ?? PROXIMA)
  const elegir = (id: string) => {
    sonar('seleccion')
    setElegido(id)
  }
  const proyecto = proyectos.find((p) => p.nombre === elegido)

  return (
    <main className="min-h-svh bg-uva p-3 sm:px-10 sm:py-7">
      <div className="flex min-h-[calc(100svh-1.5rem)] flex-col rounded-[36px] bg-hueso px-4 py-6 sm:min-h-[calc(100svh-3.5rem)] sm:px-10 sm:py-10 lg:px-14">
        <CabeceraSeccion titulo="Proyectos" subtitulo="Diario de misiones" />
        <div className="mt-10 grid flex-1 gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12">
          <nav aria-label="Misiones">
            <h2 className="mb-4 font-terminal text-[28px] text-uva-medio">Misiones</h2>
            <ul className="grid gap-3">
              {proyectos.map((p) => (
                <Mision
                  key={p.nombre}
                  titulo={p.nombre}
                  resumen={`${p.descripcion}.`}
                  estado={p.tecnologias.join(' · ')}
                  activa={elegido === p.nombre}
                  alElegir={() => elegir(p.nombre)}
                />
              ))}
              <Mision
                titulo="Próxima misión"
                resumen="Un nuevo proyecto en construcción."
                estado="En construcción"
                activa={elegido === PROXIMA}
                alElegir={() => elegir(PROXIMA)}
              />
            </ul>
          </nav>

          <article aria-live="polite" className="flex min-w-0 flex-col">
            {proyecto ? (
              <Detalle proyecto={proyecto} />
            ) : (
              <div className="grid flex-1 place-items-center rounded-3xl border-2 border-dashed border-[#D9CFE0] bg-[#F4F0F6] px-6 py-16 text-center">
                <div className="max-w-[460px]">
                  <p className="font-pixel text-[clamp(22px,2.2vw,30px)] text-uva uppercase">En construcción</p>
                  <p className="mt-4 text-lg text-[#3D2843]">
                    Un nuevo proyecto está en camino. Mientras tanto, puedes ver mis prácticas en GitHub.
                  </p>
                  <EnlaceExterno href={perfil.enlaces.github} className={`${botonPrimario} mt-[26px]`}>
                    <IconoSimple icono={siGithub} className="size-[22px]" />
                    Ver mi GitHub
                  </EnlaceExterno>
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </main>
  )
}
