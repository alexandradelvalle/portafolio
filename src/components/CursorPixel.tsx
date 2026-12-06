// Flecha de menú de videojuego: marca la sección activa en Mi perfil.
export default function CursorPixel({ className = 'h-2.5 w-2' }: { className?: string }) {
  return (
    <svg viewBox="0 0 4 5" shapeRendering="crispEdges" aria-hidden="true" className={`shrink-0 fill-rosa ${className}`}>
      <path d="M0 0h1v1h1v1h1v1h-1v1h-1v1h-1z" />
    </svg>
  )
}
