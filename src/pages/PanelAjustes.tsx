import { Gamepad2, Pause, Play, SlidersHorizontal, Volume1, Volume2, VolumeX } from 'lucide-react'
import Interruptor from '../components/Interruptor'
import Offcanvas, { TituloSeccion } from '../components/Offcanvas'
import { useJuego } from '../juego/contexto'
import { pistas } from '../juego/motorAudio'

function Ecualizador() {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
      {[0, 180, 90].map((retraso) => (
        <span
          key={retraso}
          className="animate-ecualizador h-full w-[3px] origin-bottom rounded-full bg-salvia"
          style={{ animationDelay: `-${retraso}ms` }}
        />
      ))}
    </span>
  )
}

export default function PanelAjustes() {
  const { musica, efectos, pista, volumen, alternarPista, setMusica, setEfectos, setVolumen } = useJuego()
  const IconoVolumen = volumen === 0 ? VolumeX : volumen < 0.5 ? Volume1 : Volume2

  return (
    <Offcanvas titulo="Ajustes">
      <section aria-labelledby="titulo-musica">
        <TituloSeccion Icono={Gamepad2}>
          <span id="titulo-musica">Música de fondo</span>
        </TituloSeccion>
        {pistas.length === 0 && <p className="mt-4 text-white/70">Sin pistas disponibles.</p>}
        <ul hidden={pistas.length === 0} className="-mx-3 mt-5 space-y-1">
          {pistas.map((p, i) => {
            const sonando = musica && pista === i
            return (
              <li key={p.nombre}>
                <button
                  type="button"
                  onClick={() => alternarPista(i)}
                  aria-pressed={sonando}
                  aria-label={`${sonando ? 'Pausar' : 'Reproducir'} ${p.nombre}`}
                  className="group flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-white/5 aria-pressed:bg-white/10"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-white/15 group-aria-pressed:bg-rosa">
                    {sonando ? (
                      <Pause className="size-4 fill-current" aria-hidden="true" />
                    ) : (
                      <Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{p.nombre}</span>
                    <span className="text-sm text-white/65">
                      {p.artista} · {p.duracion}
                    </span>
                  </span>
                  {sonando && <Ecualizador />}
                </button>
              </li>
            )
          })}
        </ul>
        <label className="mt-5 flex items-center gap-4">
          <IconoVolumen className="size-5 shrink-0 text-white/80" aria-hidden="true" />
          <span className="sr-only">Volumen</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volumen}
            onChange={(e) => setVolumen(Number(e.target.value))}
            className="h-1.5 flex-1 cursor-pointer accent-rosa"
          />
          <span className="w-11 text-right text-sm text-white/65 tabular-nums">{Math.round(volumen * 100)} %</span>
        </label>
      </section>

      <div className="my-8 h-px bg-white/15" />

      <section aria-labelledby="titulo-sonido" className="space-y-6">
        <TituloSeccion Icono={SlidersHorizontal}>
          <span id="titulo-sonido">Sonido</span>
        </TituloSeccion>
        {pistas.length > 0 && (
          <Interruptor etiqueta="Música" descripcion="Suena de fondo mientras exploras" activo={musica} alCambiar={setMusica} />
        )}
        <Interruptor etiqueta="Efectos" descripcion="Un sonido corto al pulsar botones" activo={efectos} alCambiar={setEfectos} />
      </section>
    </Offcanvas>
  )
}
