import { siBootstrap, siCss, siFigma, siHtml5, siJavascript, type SimpleIcon } from 'simple-icons'
import administradora from '../assets/avatares/administradora.webp'
import creativa from '../assets/avatares/creativa.webp'
import desarrolladora from '../assets/avatares/desarrolladora.webp'
import giftcraft from '../assets/giftcraft.jpg'
import java from '../assets/logos/java.png'
import planificador from '../assets/mi-planificador-de-tareas.jpg'

// Un enlace en null se muestra deshabilitado con el aviso «Enlace pendiente».
export const perfil = {
  nombre: 'Alexandra Del Valle',
  titular: 'Desarrolladora Junior Full-Stack',
  rol: 'Desarrolladora Full-Stack',
  zona: 'Barranquilla, Colombia',
  nivel: 'lvl Junior',
  // La formación sale de su perfil de GitHub: «Administradora de Empresas».
  formacion: 'Administración de Empresas',
  presentacion:
    'Desarrolladora junior full-stack. Vengo de la administración de empresas y hoy construyo interfaces web con JavaScript, HTML y CSS, y programo en Java.',
  sobreMi:
    'Mi enfoque es transformar ideas u oportunidades de mejora en soluciones digitales creativas y funcionales, que aporten valor al facilitar tareas, mejorar procesos y satisfacer necesidades.',
  enlaces: {
    github: 'https://github.com/alexandradelvalle' as string | null,
    linkedin: 'https://www.linkedin.com/in/alexandra-vanessa-del-valle-aragon-desarrolladora-fullstack' as string | null,
    correo: 'alexandra.delvalle.351@gmail.com' as string | null,
    hojaDeVida: '/hoja-de-vida.pdf' as string | null,
    buzon: 'https://script.google.com/macros/s/AKfycbwm6qmPY4VascLP-O5OER3HCGi49VBLKpBNR1M5GEdaT9dfz6jyMbBgOFRIjSLiehP8/exec',
  },
}

export const habilidadesBlandas = [
  { nombre: 'Creatividad', color: 'var(--color-rosa)' },
  { nombre: 'Atención al detalle', color: 'var(--color-salvia)' },
  { nombre: 'Resolución de problemas', color: 'var(--color-uva-medio)' },
]

export const facetas = [
  { nombre: 'Desarrolladora web', descripcion: 'Interfaces con JavaScript, HTML y CSS.', imagen: desarrolladora },
  { nombre: 'Administradora', descripcion: 'Procesos y organización, desde mi formación en Administración de Empresas.', imagen: administradora },
  { nombre: 'Creativa', descripcion: 'Diseño mis interfaces en Figma antes de programarlas.', imagen: creativa },
]

export type Logo = { tipo: 'simple'; icono: SimpleIcon } | { tipo: 'imagen'; src: string }

export interface Skill {
  nombre: string
  tipo: 'Lenguaje' | 'Framework' | 'Herramienta'
  // Dónde lo usa: sale de GiftCraft, de sus repositorios de GitHub o del diseño de este portafolio.
  uso: string
  logo: Logo
}

const enGiftCraft = 'Lo uso en GiftCraft, mi tienda online.'

export const categoriasSkills: { nombre: string; skills: Skill[] }[] = [
  {
    nombre: 'Lenguajes',
    skills: [
      { nombre: 'JavaScript', tipo: 'Lenguaje', uso: enGiftCraft, logo: { tipo: 'simple', icono: siJavascript } },
      { nombre: 'HTML', tipo: 'Lenguaje', uso: enGiftCraft, logo: { tipo: 'simple', icono: siHtml5 } },
      { nombre: 'CSS', tipo: 'Lenguaje', uso: enGiftCraft, logo: { tipo: 'simple', icono: siCss } },
      {
        nombre: 'Java',
        tipo: 'Lenguaje',
        uso: 'Lo practico en mis talleres y laboratorios de programación.',
        logo: { tipo: 'imagen', src: java },
      },
    ],
  },
  {
    nombre: 'Frameworks',
    skills: [
      {
        nombre: 'Bootstrap',
        tipo: 'Framework',
        uso: 'Lo practico en mis laboratorios de maquetación.',
        logo: { tipo: 'simple', icono: siBootstrap },
      },
    ],
  },
  {
    nombre: 'Herramientas',
    skills: [
      {
        nombre: 'Figma',
        tipo: 'Herramienta',
        uso: 'Con él diseñé este portafolio antes de programarlo.',
        logo: { tipo: 'simple', icono: siFigma },
      },
    ],
  },
]

export const todasLasSkills = categoriasSkills.flatMap((c) => c.skills)

export interface Proyecto {
  nombre: string
  descripcion: string
  tecnologias: string[]
  codigo: string | null
  demo: string | null
  imagen: string | null
}

export const proyectos: Proyecto[] = [
  {
    nombre: 'GiftCraft',
    descripcion: 'Proyecto académico de una tienda en línea de figuras de madera personalizables inspiradas en Minecraft, con catálogo y carrito',
    tecnologias: ['JavaScript', 'HTML', 'CSS'],
    codigo: 'https://github.com/Maurux01/GiftCraft-frontend',
    demo: 'https://giftcraft-drab.vercel.app/index.html',
    imagen: giftcraft,
  },
  {
    nombre: 'Mi Planificador de Tareas',
    descripcion: 'Aplicación web para organizar tareas con un calendario mensual, categorías y prioridades. Permite filtrar por estado y guarda las tareas en el navegador',
    tecnologias: ['JavaScript', 'HTML', 'CSS', 'Bootstrap'],
    codigo: 'https://github.com/alexandradelvalle/mi-planificador-de-tareas',
    demo: 'https://mi-planificador-de-tareas.vercel.app/',
    imagen: planificador,
  },
]
