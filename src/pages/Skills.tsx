import { CodeXml, MousePointerClick } from 'lucide-react'
import { useState } from 'react'
import fondo from '../assets/fondos/skills-tienda.webp'
import BotonRegresar from '../components/BotonRegresar'
import CursorPixel from '../components/CursorPixel'
import IdentidadJugadora from '../components/IdentidadJugadora'
import Logo from '../components/Logo'
import { categoriasSkills, type Skill } from '../data/perfil'
import { useJuego } from '../juego/contexto'

// Posición de cada estante en la ilustración, en % del ancho y alto de la imagen (1363×970 en el Figma).
const estantes = [
  { left: '11.9%', width: '18.8%' },
  { left: '42.3%', width: '17%' },
  { left: '69.6%', width: '18.6%' },
]

function Articulo({ skill, activo, alElegir }: { skill: Skill; activo: boolean; alElegir: () => void }) {
  return (
    <li>
      <button
        type="button"
        data-sonido
        onClick={alElegir}
        aria-pressed={activo}
        aria-label={skill.nombre}
        className="grid aspect-square w-[5.72cqw] place-items-center rounded-[1.1cqw] bg-white shadow-[0_4px_10px_rgb(46_26_51/0.2)] transition hover:-translate-y-[0.3cqw] aria-pressed:-translate-y-[0.44cqw] aria-pressed:shadow-[0_12px_20px_rgb(46_26_51/0.35)] aria-pressed:outline-[0.3cqw] aria-pressed:outline-offset-[0.22cqw] aria-pressed:outline-rosa aria-pressed:outline-solid"
      >
        <Logo logo={skill.logo} className="size-[3.66cqw]" />
      </button>
    </li>
  )
}

export default function Skills() {
  const { sonar } = useJuego()
  const [elegida, setElegida] = useState<Skill | null>(null)
  const elegir = (s: Skill) => {
    sonar('seleccion')
    setElegida(s)
  }

  return (
    <main className="min-h-svh bg-uva p-3 sm:px-[38px] sm:py-[27px]">
      <div className="relative mx-auto max-w-[1363px]">
        <header className="z-10 flex items-center gap-5 rounded-full bg-hueso/88 p-3 md:absolute md:inset-x-[3.7%] md:top-[2%]">
          <BotonRegresar />
          <IdentidadJugadora />
        </header>

        {/* Escritorio y tableta: vitrina sobre la ilustración, escalada con unidades de contenedor. */}
        <section
          aria-labelledby="titulo-skills"
          className="@container relative hidden aspect-[1363/970] rounded-[36px] bg-cover bg-center md:block"
          style={{ backgroundImage: `url(${fondo})` }}
        >
          <h1
            id="titulo-skills"
            className="absolute top-[17.1%] left-[33%] flex h-[9.5%] w-[34.1%] items-center justify-center gap-[1.6cqw] rounded-[0.7cqw] bg-uva font-pixel text-[2.9cqw] text-white uppercase"
          >
            <CodeXml className="size-[3.4cqw]" aria-hidden="true" />
            Skills
          </h1>
          {categoriasSkills.map((categoria, i) => (
            <div key={categoria.nombre} className="absolute top-[38.7%]" style={estantes[i]}>
              <h2 className="flex h-[5.1cqw] items-center justify-center rounded-[0.7cqw] bg-uva font-terminal text-[2.9cqw] text-white">
                {categoria.nombre}
              </h2>
              <ul className="mt-[1.83cqw] ml-[0.9cqw] flex flex-wrap gap-[0.3cqw]" aria-label={categoria.nombre}>
                {categoria.skills.map((s) => (
                  <Articulo key={s.nombre} skill={s} activo={s === elegida} alElegir={() => elegir(s)} />
                ))}
              </ul>
            </div>
          ))}

          <section
            aria-live="polite"
            aria-label="Mostrador"
            className="absolute bottom-[5.8%] left-1/2 flex w-[60%] -translate-x-1/2 items-center gap-[1.9cqw] rounded-[1.5cqw] border-2 border-vino bg-hueso px-[2.2cqw] py-[1.6cqw] shadow-[0_14px_30px_rgb(46_26_51/0.3)]"
          >
            {elegida ? (
              <>
                <span className="grid size-[6.75cqw] shrink-0 place-items-center rounded-[1.3cqw] border-2 border-[#E6DDEA] bg-white">
                  <Logo logo={elegida.logo} className="size-[4.25cqw]" />
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-[0.7cqw] font-terminal text-[1.76cqw] leading-none text-uva-medio">
                    <CursorPixel className="h-[0.9cqw] w-[0.73cqw]" />
                    {elegida.tipo}
                  </p>
                  <h3 className="mt-[0.45cqw] text-[2.2cqw] leading-tight font-semibold">{elegida.nombre}</h3>
                  <p className="mt-[0.45cqw] text-[1.25cqw] text-[#3D2843]">{elegida.uso}</p>
                </div>
              </>
            ) : (
              <>
                <span className="grid size-[6.75cqw] shrink-0 place-items-center rounded-[1.3cqw] border-2 border-dashed border-[#D9CFE0] text-uva-medio">
                  <MousePointerClick className="size-[3cqw]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-terminal text-[1.76cqw] leading-none text-uva-medio">Mostrador</p>
                  <h3 className="mt-[0.45cqw] text-[2.2cqw] leading-tight font-semibold">Elige un artículo</h3>
                  <p className="mt-[0.45cqw] text-[1.25cqw] text-[#3D2843]">Pulsa un logo de la vitrina para ver qué es y dónde lo uso.</p>
                </div>
              </>
            )}
          </section>
        </section>

        {/* Móvil: la vitrina quedaría ilegible, así que cada artículo muestra su uso en una tarjeta. */}
        <section className="mt-6 space-y-4 md:hidden" aria-label="Skills">
          <h1 className="flex items-center justify-center gap-3 rounded-xl bg-uva-medio py-4 font-pixel text-2xl text-white uppercase">
            <CodeXml className="size-7" aria-hidden="true" />
            Skills
          </h1>
          {categoriasSkills.map((categoria) => (
            <div key={categoria.nombre} className="rounded-2xl bg-hueso p-4">
              <h2 className="font-terminal text-3xl text-uva">{categoria.nombre}</h2>
              <ul className="mt-3 space-y-3">
                {categoria.skills.map((s) => (
                  <li key={s.nombre} className="flex items-start gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#E6DDEA] bg-white">
                      <Logo logo={s.logo} className="size-7" />
                    </span>
                    <span>
                      <span className="block font-medium">{s.nombre}</span>
                      <span className="block text-sm text-[#5A4560]">{s.uso}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}
