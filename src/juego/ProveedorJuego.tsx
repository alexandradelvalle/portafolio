import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ContextoJuego, type Avatar, type EstadoJuego } from './contexto'
import { MotorAudio, pistas, type Efecto } from './motorAudio'

const CLAVE = 'adv-portafolio-juego'
const INICIAL: EstadoJuego = { avatar: 'base', musica: true, efectos: false, pista: 0, volumen: 0.6 }
const motor = new MotorAudio()

function leerGuardado(): EstadoJuego {
  try {
    const guardado: EstadoJuego = { ...INICIAL, ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') }
    return { ...guardado, pista: pistas[guardado.pista] ? guardado.pista : INICIAL.pista }
  } catch {
    return INICIAL
  }
}

export default function ProveedorJuego({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState(leerGuardado)

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(estado))
  }, [estado])

  useEffect(() => {
    const pista = pistas[estado.pista]
    if (estado.musica && pista) motor.reproducir(pista)
    else motor.detener()
  }, [estado.musica, estado.pista])

  useEffect(() => {
    motor.volumen = estado.volumen
  }, [estado.volumen])

  useEffect(() => {
    const desbloquear = () => motor.desbloquear()
    window.addEventListener('pointerdown', desbloquear)
    window.addEventListener('keydown', desbloquear)
    return () => {
      window.removeEventListener('pointerdown', desbloquear)
      window.removeEventListener('keydown', desbloquear)
    }
  }, [])

  const sonar = useCallback(
    (efecto: Efecto) => {
      if (estado.efectos) motor.efecto(efecto)
    },
    [estado.efectos],
  )

  // Un clic en cualquier botón o enlace suena, salvo los que piden otro efecto con data-sonido.
  useEffect(() => {
    const alHacerClic = (e: MouseEvent) => {
      const control = (e.target as Element).closest<HTMLElement>('a, button')
      if (control && !control.hasAttribute('data-sonido')) sonar('clic')
    }
    document.addEventListener('click', alHacerClic)
    return () => document.removeEventListener('click', alHacerClic)
  }, [sonar])

  const juego = useMemo(
    () => ({
      ...estado,
      sonar,
      elegirAvatar: (avatar: Avatar) => setEstado((e) => ({ ...e, avatar })),
      setMusica: (musica: boolean) => setEstado((e) => ({ ...e, musica })),
      setEfectos: (efectos: boolean) => {
        if (efectos) motor.efecto('seleccion')
        setEstado((e) => ({ ...e, efectos }))
      },
      setVolumen: (volumen: number) => setEstado((e) => ({ ...e, volumen })),
      alternarPista: (pista: number) =>
        setEstado((e) => (e.musica && e.pista === pista ? { ...e, musica: false } : { ...e, pista, musica: true })),
    }),
    [estado, sonar],
  )

  return <ContextoJuego value={juego}>{children}</ContextoJuego>
}
