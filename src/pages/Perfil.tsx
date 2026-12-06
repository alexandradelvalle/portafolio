import { ArrowUpRight, Download, Gamepad2, Mail, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link } from 'react-router'
import { siGithub } from 'simple-icons'
import hero from '../assets/fondos/perfil-lago.webp'
import foto from '../assets/foto-alexandra.webp'
import cara from '../assets/stickers/cara.webp'
import CursorPixel from '../components/CursorPixel'
import EnlaceExterno from '../components/EnlaceExterno'
import Logo, { IconoSimple, LogoLinkedin } from '../components/Logo'
import { useDialogo } from '../hooks/useDialogo'
import { categoriasSkills, facetas, habilidadesBlandas, perfil, proyectos } from '../data/perfil'

const secciones = [
  { id: 'sobre-mi', texto: 'Sobre mí' },
  { id: 'skills', texto: 'Skills' },
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'contacto', texto: 'Contacto' },
]

// Alto del tramo en que la ficha se monta sobre la ilustración y el degradado la funde con la página.
const FUNDIDO = 'clamp(120px, 15vw, 220px)'

const ANIO = new Date().getFullYear()

const contenedor = 'mx-auto max-w-[1296px] px-5 sm:px-[clamp(20px,5vw,72px)]'
const tituloSeccion = 'font-pixel text-[clamp(28px,2.6vw,36px)] leading-[1.1] text-uva'
const botonPrimario =
  'inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-uva px-[22px] font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#5a3366]'
const botonSecundario =
  'inline-flex min-h-12 items-center gap-2.5 rounded-xl border-[1.5px] border-uva px-[22px] font-medium text-uva transition hover:-translate-y-0.5 hover:bg-uva/5'

function useSeccionActiva() {
  const [activa, setActiva] = useState<string | null>(null)
  useEffect(() => {
    // Activa es la última sección cuyo borde superior pasó el 30 % de la ventana; al final de la página,
    // la última sección, que por ser corta nunca llega a esa línea.
    const calcular = () => {
      const linea = innerHeight * 0.3
      let actual: string | null = null
      for (const { id } of secciones) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= linea) actual = id
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) actual = secciones[secciones.length - 1].id
      setActiva(actual)
    }
    calcular()
    addEventListener('scroll', calcular, { passive: true })
    addEventListener('resize', calcular)
    return () => {
      removeEventListener('scroll', calcular)
      removeEventListener('resize', calcular)
    }
  }, [])
  return activa
}

function irA(e: MouseEvent, id: string) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  history.replaceState(history.state, '', `#${id}`)
}

function Marca({ clara = false }: { clara?: boolean }) {
  return (
    <span className={`flex items-center gap-3 font-medium ${clara ? 'text-white' : 'text-[#2E1A33]'}`}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-rosa p-[3px]">
        <img src={cara} alt="" className="size-full object-contain" />
      </span>
      {perfil.nombre}
    </span>
  )
}

function MenuCompleto({ activa, alCerrar }: { activa: string | null; alCerrar: () => void }) {
  const dialogo = useRef<HTMLDivElement>(null)
  useDialogo(dialogo, alCerrar)
  return (
    <div
      ref={dialogo}
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      tabIndex={-1}
      className="animate-aparecer fixed inset-0 z-50 flex flex-col overflow-y-auto bg-uva px-5 pt-6 pb-8 text-white outline-none sm:px-12"
    >
      <div className="flex items-center justify-between gap-4">
        <Marca clara />
        <button
          type="button"
          onClick={alCerrar}
          aria-label="Cerrar menú"
          className="grid size-12 place-items-center rounded-xl transition-colors hover:bg-white/10"
        >
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Secciones" className="mt-[clamp(40px,10vw,72px)]">
        <ul className="grid gap-1">
          {secciones.map(({ id, texto }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => {
                  alCerrar()
                  irA(e, id)
                }}
                aria-current={activa === id ? 'location' : undefined}
                className="flex min-h-16 items-center gap-3.5 border-b border-[#6A4C70] text-[30px] font-medium text-[#E9DDEE] aria-[current]:font-semibold aria-[current]:text-white"
              >
                {activa === id ? <CursorPixel className="h-[15px] w-3" /> : <span className="w-3" aria-hidden="true" />}
                {texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-5 pt-10">
        <Link to="/inicio" className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-white px-5 font-medium text-uva">
          <Gamepad2 className="size-5" aria-hidden="true" />
          Volver al juego
        </Link>
        <span className="flex gap-1.5">
          <EnlaceExterno href={perfil.enlaces.github} etiqueta="GitHub" className="grid size-11 place-items-center">
            <IconoSimple icono={siGithub} className="size-6 text-white" />
          </EnlaceExterno>
          <EnlaceExterno href={perfil.enlaces.linkedin} etiqueta="LinkedIn" className="grid size-11 place-items-center">
            <LogoLinkedin className="size-[22px]" fondo="bg-white" letra="bg-uva" />
          </EnlaceExterno>
        </span>
      </div>
    </div>
  )
}

function BarraFlotante({ activa }: { activa: string | null }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  return (
    <>
      <header className="fixed inset-x-3 top-3 z-30 mx-auto flex max-w-[1296px] items-center justify-between gap-4 rounded-2xl border border-[#E6DDEA] bg-hueso/95 py-2 pr-2 pl-3 shadow-[0_10px_30px_rgb(46_26_51/0.14)] sm:inset-x-6 lg:top-4 xl:inset-x-[72px]">
        <Link to="/inicio" aria-label="Volver al selector de personaje">
          <Marca />
        </Link>
        <nav aria-label="Secciones" className="hidden items-center gap-[26px] text-[15px] min-[900px]:flex">
          {secciones.map(({ id, texto }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => irA(e, id)}
              aria-current={activa === id ? 'location' : undefined}
              className="relative flex items-center text-[#5A4560] transition-colors hover:text-uva aria-[current]:font-semibold aria-[current]:text-[#2E1A33]"
            >
              {activa === id && <CursorPixel className="absolute -left-4 h-2.5 w-2" />}
              {texto}
            </a>
          ))}
        </nav>
        <Link
          to="/inicio"
          className="hidden min-h-11 items-center gap-2 rounded-[10px] bg-uva px-4 text-[15px] font-medium text-white transition-colors hover:bg-[#5a3366] min-[900px]:flex"
        >
          <Gamepad2 className="size-5" aria-hidden="true" />
          Volver al juego
        </Link>
        <button
          type="button"
          onClick={() => setMenuAbierto(true)}
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          className="grid size-11 place-items-center rounded-[10px] bg-uva text-white min-[900px]:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </header>
      {menuAbierto && <MenuCompleto activa={activa} alCerrar={() => setMenuAbierto(false)} />}
    </>
  )
}

export default function Perfil() {
  const activa = useSeccionActiva()
  const { correo, hojaDeVida, github, linkedin } = perfil.enlaces

  return (
    <div className="overflow-x-clip bg-hueso text-[#2E1A33]">
      <BarraFlotante activa={activa} />

      <section aria-label="Ilustración de Alexandra" className="relative h-[clamp(420px,60vw,860px)] overflow-hidden bg-uva">
        <img
          src={hero}
          alt="Ilustración pixel art de Alexandra sentada frente a un lago al atardecer"
          className="absolute inset-0 size-full object-cover object-[50%_38%] [image-rendering:pixelated]"
        />
      </section>

      <main>
        <section
          aria-labelledby="titulo-ficha"
          className="relative"
          style={{
            marginTop: `calc(-1 * ${FUNDIDO})`,
            paddingTop: FUNDIDO,
            background: `linear-gradient(to bottom, rgb(250 250 248 / 0) 0, rgb(250 250 248 / 0.72) calc(${FUNDIDO} * 0.55), #FAFAF8 ${FUNDIDO})`,
          }}
        >
          <div className={`${contenedor} flex flex-wrap items-end gap-x-[clamp(32px,5vw,72px)] gap-y-8 pb-[clamp(48px,6vw,96px)]`}>
            <div className="min-w-0 flex-[1_1_520px]">
              <p className="mb-3.5 font-terminal text-2xl leading-none text-uva-medio">Ficha de personaje</p>
              <h1 id="titulo-ficha" className="font-pixel text-[clamp(38px,5.2vw,72px)] leading-[1.02] text-uva">
                Alexandra
                <br />
                Del Valle
              </h1>
              <p className="mt-[22px] max-w-[36ch] text-[clamp(17px,1.4vw,19px)] leading-relaxed text-[#3D2843]">{perfil.presentacion}</p>
            </div>
            <div className="min-w-0 flex-[1_1_420px]">
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-7 gap-y-2 border-y border-[#E6DDEA] py-[18px]">
                {[
                  ['Rol', perfil.rol],
                  ['Nivel', 'Junior'],
                  ['Zona', perfil.zona],
                  ['Formación', perfil.formacion],
                ].map(([dato, valor]) => (
                  <div key={dato} className="contents">
                    <dt className="font-terminal text-[22px] leading-tight text-uva-medio">{dato}</dt>
                    <dd className="font-medium">{valor}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex flex-wrap items-center gap-x-[22px] gap-y-3.5">
                <a href="#contacto" onClick={(e) => irA(e, 'contacto')} className={botonPrimario}>
                  <Mail className="size-5" aria-hidden="true" />
                  Escríbeme
                </a>
                <a
                  href="#proyectos"
                  onClick={(e) => irA(e, 'proyectos')}
                  className="font-medium text-uva underline decoration-rosa decoration-2 underline-offset-[5px] hover:decoration-uva"
                >
                  Ver proyectos
                </a>
                <span className="ml-auto flex gap-1.5">
                  <EnlaceExterno href={github} etiqueta="GitHub" className="grid size-11 place-items-center">
                    <IconoSimple icono={siGithub} className="size-6" />
                  </EnlaceExterno>
                  <EnlaceExterno href={linkedin} etiqueta="LinkedIn" className="grid size-11 place-items-center">
                    <LogoLinkedin className="size-[22px]" fondo="bg-[#2E1A33]" letra="bg-white" />
                  </EnlaceExterno>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre-mi" aria-labelledby="titulo-sobre-mi" className="scroll-mt-28 bg-[#F4F0F6]">
          <div className={`${contenedor} flex flex-wrap items-start gap-[clamp(36px,6vw,96px)] py-[clamp(56px,7vw,112px)]`}>
            <div className="marco-pixel min-w-0 flex-[0_1_360px] bg-rosa p-2">
              <img src={foto} alt={`Fotografía de ${perfil.nombre}`} className="marco-pixel block aspect-[4/5] w-full object-cover" />
            </div>
            <div className="min-w-0 flex-[1_1_480px]">
              <h2 id="titulo-sobre-mi" className={tituloSeccion}>
                Sobre mí
              </h2>
              <p className="mt-5 max-w-[52ch] text-[clamp(17px,1.4vw,20px)] leading-[1.7]">{perfil.sobreMi}</p>
              <h3 className="mt-11 text-lg font-semibold">Mis facetas</h3>
              <ul className="mt-[18px] flex flex-wrap gap-x-8 gap-y-7 border-b-2 border-[#D9CFE0]">
                {facetas.map((f) => (
                  <li key={f.nombre} className="min-w-0 flex-[1_1_150px]">
                    <img src={f.imagen} alt="" className="mx-auto -mb-0.5 block h-[170px] w-auto" />
                    <div className="border-t-2 border-[#D9CFE0] pt-3.5 pb-[18px]">
                      <p className="font-terminal text-2xl leading-none text-uva">{f.nombre}</p>
                      <p className="mt-1.5 text-sm text-[#5A4560]">{f.descripcion}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" aria-labelledby="titulo-skills" className="scroll-mt-28 bg-uva text-white">
          <div className={`${contenedor} py-[clamp(56px,7vw,112px)]`}>
            <h2 id="titulo-skills" className={`${tituloSeccion} text-white`}>
              Skills
            </h2>
            <p className="mt-3.5 text-lg text-[#E9DDEE]">Lo que uso hoy para diseñar y construir.</p>
            <div className="mt-10 flex flex-wrap gap-x-[clamp(28px,4vw,64px)] gap-y-8">
              {categoriasSkills.map((c) => (
                <div key={c.nombre} className="min-w-0 flex-[1_1_260px] border-t border-[#7A5A80] pt-5">
                  <h3 className="mb-4 font-terminal text-[26px] leading-none text-[#E9DDEE]">{c.nombre}</h3>
                  <ul className="grid gap-3">
                    {c.skills.map((s) => (
                      <li key={s.nombre} className="flex items-center gap-3.5 text-[17px]">
                        <span className="grid size-10 place-items-center rounded-[10px] bg-white">
                          <Logo logo={s.logo} className="size-6" />
                        </span>
                        {s.nombre}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-11 border-t border-[#7A5A80] pt-[22px] text-[17px] text-[#E9DDEE]">
              <span className="mr-3.5 font-terminal text-2xl text-white">Habilidades blandas</span>
              {habilidadesBlandas.map((h) => h.nombre).join(' · ')}
            </p>
          </div>
        </section>

        <section id="proyectos" aria-labelledby="titulo-proyectos" className="scroll-mt-28">
          <div className={`${contenedor} py-[clamp(56px,7vw,112px)]`}>
            <h2 id="titulo-proyectos" className={tituloSeccion}>
              Proyectos
            </h2>
            {proyectos.map((p) => (
              <article key={p.nombre} className="mt-10 flex flex-wrap items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8">
                <div className="marco-pixel min-w-0 flex-[1_1_560px] bg-[#E6DDEA] p-2">
                  {p.imagen ? (
                    <img src={p.imagen} alt={`Captura de ${p.nombre}`} className="marco-pixel block aspect-video w-full object-cover" />
                  ) : (
                    <div className="marco-pixel grid aspect-video place-items-center bg-[#F4F0F6] font-terminal text-2xl text-uva-medio">
                      Captura pendiente
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-[1_1_360px]">
                  <h3 className="text-[clamp(26px,2.2vw,32px)] leading-tight font-semibold">{p.nombre}</h3>
                  <p className="mt-3 text-lg text-[#3D2843]">{p.descripcion}.</p>
                  <p className="mt-3.5 font-terminal text-2xl leading-tight text-uva-medio">{p.tecnologias.join(' · ')}</p>
                  <div className="mt-[26px] flex flex-wrap gap-3">
                    <EnlaceExterno href={p.codigo} etiqueta={`Ver código de ${p.nombre}`} className={botonPrimario}>
                      Ver código
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </EnlaceExterno>
                    <EnlaceExterno href={p.demo} etiqueta={`Ver demo de ${p.nombre}`} className={botonSecundario}>
                      Ver demo
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </EnlaceExterno>
                  </div>
                </div>
              </article>
            ))}
            <p className="mt-12 flex items-center gap-2.5 text-[#5A4560]">
              <CursorPixel />
              Un nuevo proyecto está en construcción.
            </p>
          </div>
        </section>

        <section id="contacto" aria-labelledby="titulo-contacto" className="scroll-mt-28 bg-durazno">
          <div className={`${contenedor} pt-[clamp(56px,7vw,112px)] pb-10`}>
            <h2 id="titulo-contacto" className="font-pixel text-[clamp(36px,4.4vw,60px)] leading-[1.05] text-uva">
              Hablemos
            </h2>
            <p className="mt-[18px] max-w-[44ch] text-[clamp(17px,1.4vw,20px)]">Si tienes una vacante, un proyecto o una pregunta, escríbeme.</p>
            <div className="mt-[30px] flex flex-wrap gap-3">
              <EnlaceExterno href={correo && `mailto:${correo}`} etiqueta="Escribir un correo" className={botonPrimario}>
                <Mail className="size-5" aria-hidden="true" />
                {correo ?? 'Escríbeme'}
              </EnlaceExterno>
              <EnlaceExterno href={hojaDeVida} descargar etiqueta="Descargar hoja de vida" className={botonSecundario}>
                <Download className="size-5" aria-hidden="true" />
                Descargar hoja de vida
              </EnlaceExterno>
            </div>
            <footer className="mt-[clamp(56px,7vw,96px)] flex flex-wrap items-center justify-between gap-4 border-t border-[#E5BFA0] pt-[22px] text-sm text-[#5A3E49]">
              <span>
                © {ANIO} {perfil.nombre}
              </span>
              <span className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
                <EnlaceExterno href={github} className="text-uva underline-offset-4 hover:underline">
                  GitHub
                </EnlaceExterno>
                <EnlaceExterno href={linkedin} className="text-uva underline-offset-4 hover:underline">
                  LinkedIn
                </EnlaceExterno>
                <Link to="/inicio" className="text-uva underline-offset-4 hover:underline">
                  Volver al juego
                </Link>
              </span>
            </footer>
          </div>
        </section>
      </main>
    </div>
  )
}
