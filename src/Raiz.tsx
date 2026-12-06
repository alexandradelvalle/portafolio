import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import ProveedorJuego from './juego/ProveedorJuego.tsx'

const titulos: Record<string, string> = {
  '/inicio': 'Selecciona tu personaje',
  '/skills': 'Skills',
  '/proyectos': 'Proyectos',
  '/contacto': 'Contacto',
  '/perfil': 'Mi perfil',
  '/ajustes': 'Ajustes',
  '/conexion': 'Conexión',
}

export default function Raiz() {
  const { pathname } = useLocation()
  useEffect(() => {
    const seccion = titulos[pathname]
    document.title = seccion ? `${seccion} · Alexandra Del Valle` : 'Alexandra Del Valle · Portafolio'
  }, [pathname])
  return (
    <ProveedorJuego>
      <ScrollRestoration />
      <Outlet />
    </ProveedorJuego>
  )
}
