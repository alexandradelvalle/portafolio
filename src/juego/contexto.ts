import { createContext, useContext } from 'react'
import type { Efecto } from './motorAudio'

export type Avatar = 'base' | 'desarrolladora' | 'administradora' | 'creativa'

export interface EstadoJuego {
  avatar: Avatar
  musica: boolean
  efectos: boolean
  pista: number
  volumen: number
}

export interface Juego extends EstadoJuego {
  elegirAvatar: (avatar: Avatar) => void
  setMusica: (activa: boolean) => void
  setEfectos: (activos: boolean) => void
  alternarPista: (indice: number) => void
  setVolumen: (volumen: number) => void
  sonar: (efecto: Efecto) => void
}

export const ContextoJuego = createContext<Juego | null>(null)

export function useJuego() {
  const juego = useContext(ContextoJuego)
  if (!juego) throw new Error('useJuego necesita estar dentro de <ProveedorJuego>')
  return juego
}
