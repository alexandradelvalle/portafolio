import { Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { siGithub } from 'simple-icons'
import flores from '../assets/fondos/inicio-marco-flores.webp'
import cara from '../assets/stickers/cara.webp'
import CabeceraSeccion from '../components/CabeceraSeccion'
import EnlaceExterno from '../components/EnlaceExterno'
import { IconoSimple, LogoLinkedin } from '../components/Logo'
import { perfil } from '../data/perfil'
import { useJuego } from '../juego/contexto'

const campo =
  'mt-1.5 w-full border-0 border-b-2 border-[#D9CFE0] bg-transparent px-0.5 py-2.5 text-[17px] text-[#2E1A33] outline-none transition-colors placeholder:text-[#8A7590] focus:border-uva'
const etiqueta = 'block text-sm font-semibold text-[#5A4560]'
const icono = 'grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#F4F0F6] text-uva'
const urlBuzon = import.meta.env.VITE_CONTACTO_APPS_SCRIPT_URL?.trim() ?? perfil.enlaces.buzon

// Sello de la carta: círculos repetidos recortan el borde y un rectángulo macizo cubre el interior,
// así los agujeros solo quedan en el contorno.
const perforado =
  'radial-gradient(circle at 5px 5px, transparent 3.2px, #000 3.6px) -5px -5px / 10px 10px, linear-gradient(#000 0 0) center / calc(100% - 10px) calc(100% - 10px) no-repeat'

function Carta() {
  const { sonar } = useJuego()
  const [estado, setEstado] = useState<'editando' | 'preparado' | 'sinCorreo'>('editando')
  const { correo } = perfil.enlaces

  // Sin backend: la carta se arma como un correo y la envía el cliente de correo del visitante.
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    sonar('seleccion')
    if (!correo) {
      setEstado('sinCorreo')
      return
    }
    const datos = new FormData(e.currentTarget)
    const asunto = `Carta desde el portafolio: ${datos.get('nombre')}`
    const cuerpo = `${datos.get('mensaje')}\n\n${datos.get('nombre')} · ${datos.get('correo')}`
    window.location.href = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
    setEstado('preparado')
  }

  return (
    <form
      action={urlBuzon || undefined}
      method={urlBuzon ? 'post' : undefined}
      target={urlBuzon ? '_blank' : undefined}
      onSubmit={urlBuzon ? undefined : enviar}
      aria-label="Carta para Alexandra"
      className="relative flex flex-col rounded-lg border border-[#E6DDEA] bg-[#FFFDF9] px-5 pt-8 pb-7 shadow-[0_16px_34px_rgb(46_26_51/0.12)] sm:px-11 sm:pt-9"
    >
      <div
        aria-hidden="true"
        className="absolute top-6 right-7 hidden h-[124px] w-[104px] rotate-[4deg] bg-white p-[9px] shadow-[0_4px_10px_rgb(46_26_51/0.18)] sm:block"
        style={{ mask: perforado, WebkitMask: perforado }}
      >
        <div className="flex h-full flex-col items-center justify-between bg-rosa px-1 pt-1.5 pb-1">
          <img src={cara} alt="" className="h-16 w-[70px] object-contain" />
          <span className="font-terminal text-[15px] leading-none text-white">Barranquilla</span>
        </div>
      </div>

      <p className="font-terminal text-[26px] text-uva-medio">Para: {perfil.nombre}</p>
      <div className="mt-6 grid max-w-[560px] gap-7 sm:grid-cols-2">
        <label className={etiqueta}>
          Tu nombre
          <input name="nombre" required autoComplete="name" placeholder="¿Cómo te llamas?" className={campo} />
        </label>
        <label className={etiqueta}>
          Tu correo
          <input name="correo" type="email" required autoComplete="email" placeholder="tucorreo@ejemplo.com" className={campo} />
        </label>
      </div>
      <label className={`${etiqueta} mt-7 flex flex-1 flex-col`}>
        Mensaje
        <textarea
          name="mensaje"
          required
          rows={6}
          placeholder="Cuéntame sobre tu vacante, tu proyecto o tu pregunta."
          className={`${campo} min-h-40 flex-1 resize-none leading-relaxed`}
        />
      </label>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
        <p role="status" className="max-w-[44ch] text-sm text-[#5A4560]">
          {estado === 'editando' && (urlBuzon
            ? 'El resultado del envío se abrirá en otra pestaña.'
            : 'Se abrirá tu aplicación de correo con la carta lista para enviar.')}
          {estado === 'preparado' && 'Si se abrió tu aplicación de correo, revisa la carta y envíala desde allí.'}
          {estado === 'sinCorreo' && 'El buzón aún no tiene correo de destino. Mientras tanto, escríbeme por GitHub.'}
        </p>
        <button
          type="submit"
          data-sonido
          className="inline-flex min-h-[52px] items-center gap-2.5 rounded-[14px] bg-uva px-[26px] font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#5a3366]"
        >
          <Send className="size-5" aria-hidden="true" />
          {urlBuzon ? 'Enviar mensaje' : 'Abrir en mi correo'}
        </button>
      </div>
    </form>
  )
}

export default function Contacto() {
  const { correo, github, linkedin } = perfil.enlaces
  return (
    <main className="min-h-svh bg-uva p-3 sm:px-10 sm:py-7">
      <div
        className="flex min-h-[calc(100svh-1.5rem)] flex-col rounded-[36px] bg-cover bg-center px-3 py-4 sm:min-h-[calc(100svh-3.5rem)] sm:px-8 sm:py-8 lg:px-[60px] lg:py-10"
        style={{ backgroundImage: `url(${flores})` }}
      >
        <div className="rounded-[50px] bg-hueso/92 p-3.5 pr-7">
          <CabeceraSeccion titulo="Contacto" subtitulo="Buzón" />
        </div>
        <div className="mt-7 grid flex-1 grid-cols-1 gap-10 rounded-[33px] border border-vino bg-[#FBFBF9] p-5 sm:p-8 lg:grid-cols-[400px_minmax(0,1fr)] lg:px-12 lg:py-11">
          <section aria-labelledby="titulo-escribeme">
            <h2 id="titulo-escribeme" className="text-[30px] leading-tight font-semibold">
              Escríbeme
            </h2>
            <p className="mt-3.5 text-lg leading-relaxed text-[#3D2843]">
              Si tienes una vacante, un proyecto o una pregunta, escríbeme.
            </p>
            <h3 className="mt-10 mb-3.5 font-terminal text-[26px] text-uva-medio">Otras formas de encontrarme</h3>
            <ul className="grid gap-1.5 text-[17px]">
              <li>
                <EnlaceExterno href={correo && `mailto:${correo}`} etiqueta="Correo" className="flex min-h-[52px] items-center gap-3.5 hover:text-uva">
                  <span className={icono}>
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <span className="wrap-anywhere">{correo ?? 'Correo'}</span>
                </EnlaceExterno>
              </li>
              <li>
                <EnlaceExterno href={linkedin} etiqueta="LinkedIn" className="flex min-h-[52px] items-center gap-3.5 hover:text-uva">
                  <span className={icono}>
                    <LogoLinkedin className="size-5" fondo="bg-[#2E1A33]" letra="bg-white" />
                  </span>
                  LinkedIn
                </EnlaceExterno>
              </li>
              <li>
                <EnlaceExterno href={github} etiqueta="GitHub" className="flex min-h-[52px] items-center gap-3.5 hover:text-uva">
                  <span className={icono}>
                    <IconoSimple icono={siGithub} className="size-5 text-[#2E1A33]" />
                  </span>
                  <span className="wrap-anywhere">github.com/alexandradelvalle</span>
                </EnlaceExterno>
              </li>
            </ul>
          </section>
          <Carta />
        </div>
      </div>
    </main>
  )
}
