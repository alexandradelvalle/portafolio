import BotonRegresar from './BotonRegresar'

export default function CabeceraSeccion({ titulo, subtitulo }: { titulo: string; subtitulo: string }) {
  return (
    <header className="flex items-center gap-4 md:gap-6">
      <BotonRegresar />
      <div className="min-w-0">
        <h1 className="font-pixel text-[24px] leading-none text-uva uppercase sm:text-[32px] md:text-[44px]">{titulo}</h1>
        <p className="mt-1.5 font-terminal text-[22px] leading-none text-uva-medio md:mt-2 md:text-[28px]">{subtitulo}</p>
      </div>
    </header>
  )
}
