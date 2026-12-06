// La música son archivos de public/audio; los efectos se sintetizan con Web Audio para no cargar más archivos.

declare const __ARCHIVOS_AUDIO__: string[]

export interface Pista {
  nombre: string
  artista: string
  duracion: string
  src: string
}

export const pistas: Pista[] = [
  { nombre: 'The queen’s garden', artista: 'Pair Piano', duracion: '2:07', src: '/audio/the-queens-garden.ogg' },
  { nombre: 'When the morning comes', artista: 'Pair Piano', duracion: '2:28', src: '/audio/when-the-morning-comes.ogg' },
].filter((pista) => __ARCHIVOS_AUDIO__.includes(pista.src))

export type Efecto = 'clic' | 'seleccion' | 'atras'

const EFECTOS: Record<Efecto, [hz: number, segundos: number][]> = {
  clic: [[880, 0.05]],
  seleccion: [[660, 0.06], [990, 0.09]],
  atras: [[660, 0.06], [440, 0.09]],
}

export class MotorAudio {
  private ctx: AudioContext | null = null
  private musica: HTMLAudioElement | null = null
  private quiereSonar = false
  private nivel = 0.6

  // La música va al 75 % del nivel elegido para que los efectos se oigan por encima.
  set volumen(nivel: number) {
    this.nivel = nivel
    if (this.musica) this.musica.volume = nivel * 0.75
  }

  // Los navegadores no dejan sonar audio hasta el primer gesto del usuario.
  desbloquear() {
    if (this.ctx?.state === 'suspended') void this.ctx.resume()
    if (this.quiereSonar && this.musica?.paused) void this.musica.play().catch(() => {})
  }

  reproducir(pista: Pista) {
    if (!this.musica || !this.musica.src.endsWith(pista.src)) {
      this.musica?.pause()
      this.musica = new Audio(pista.src)
      this.musica.loop = true
      this.musica.volume = this.nivel * 0.75
    }
    this.quiereSonar = true
    void this.musica.play().catch(() => {})
  }

  detener() {
    this.quiereSonar = false
    this.musica?.pause()
  }

  efecto(tipo: Efecto) {
    this.ctx ??= new AudioContext()
    const ctx = this.ctx
    let t = ctx.currentTime
    for (const [hz, dur] of EFECTOS[tipo]) {
      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      osc.type = 'square'
      osc.frequency.value = hz
      env.gain.setValueAtTime(0.0001, t)
      env.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.1 * this.nivel), t + 0.01)
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      osc.connect(env).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + dur + 0.02)
      t += dur
    }
  }
}
