import type { ReactNode } from 'react'

interface Props {
  href: string | null
  className?: string
  etiqueta?: string
  descargar?: boolean
  children: ReactNode
}

// Sin href, el control se ve atenuado y explica que el enlace aún no existe.
export default function EnlaceExterno({ href, className = '', etiqueta, descargar, children }: Props) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        aria-label={etiqueta ? `${etiqueta} (enlace pendiente)` : undefined}
        title="Enlace pendiente"
        className={`${className} cursor-not-allowed opacity-50`}
      >
        {children}
      </span>
    )
  }
  const externo = /^https?:/.test(href)
  return (
    <a
      href={href}
      aria-label={etiqueta}
      className={className}
      download={descargar || undefined}
      target={externo ? '_blank' : undefined}
      rel={externo ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  )
}
