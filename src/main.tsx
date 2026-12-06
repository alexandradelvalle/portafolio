import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import base from './assets/avatares/base.webp'
import flores from './assets/fondos/inicio-marco-flores.webp'
import lagoPerfil from './assets/fondos/perfil-lago.webp'
import lagoPortada from './assets/fondos/portada-lago.webp'
import tienda from './assets/fondos/skills-tienda.webp'
import foto from './assets/foto-alexandra.webp'
import java from './assets/logos/java.png'
import linkedin from './assets/logos/linkedin.png'
import cara from './assets/stickers/cara.webp'
import laptop from './assets/stickers/laptop.webp'
import maletin from './assets/stickers/maletin.webp'
import pincel from './assets/stickers/pincel.webp'
import { facetas } from './data/perfil.ts'
import './index.css'
import Contacto from './pages/Contacto.tsx'
import Inicio from './pages/Inicio.tsx'
import PanelAjustes from './pages/PanelAjustes.tsx'
import PanelConexion from './pages/PanelConexion.tsx'
import Perfil from './pages/Perfil.tsx'
import Portada from './pages/Portada.tsx'
import Proyectos from './pages/Proyectos.tsx'
import { precargar } from './precarga.ts'
import Raiz from './Raiz.tsx'
import Skills from './pages/Skills.tsx'

const avatares = facetas.map((f) => f.imagen)

const router = createBrowserRouter([
  {
    element: <Raiz />,
    hydrateFallbackElement: <div className="min-h-svh bg-uva" />,
    children: [
      {
        path: '/',
        element: <Portada />,
        loader: precargar(lagoPortada),
        children: [
          { path: 'ajustes', element: <PanelAjustes /> },
          { path: 'conexion', element: <PanelConexion />, loader: precargar(cara, linkedin) },
        ],
      },
      { path: '/inicio', element: <Inicio />, loader: precargar(flores, base, ...avatares, cara, laptop, maletin, pincel) },
      { path: '/skills', element: <Skills />, loader: precargar(tienda, java) },
      { path: '/proyectos', element: <Proyectos />, loader: precargar() },
      { path: '/contacto', element: <Contacto />, loader: precargar(flores, cara) },
      { path: '/perfil', element: <Perfil />, loader: precargar(lagoPerfil, foto, cara, ...avatares, java, linkedin) },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
