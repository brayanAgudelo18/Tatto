export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[85vh] min-h-[85dvh] md:min-h-screen-mobile flex items-center justify-center bg-zinc-950 overflow-hidden pt-14 sm:pt-16 md:pt-20 pb-16 md:pb-20 safe-bottom"
    >
      {/* Imagen de fondo: ligero desenfoque para textura */}
      <div
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565058379802-bbe93b2f703f?w=1920')] bg-cover bg-center scale-105"
        style={{ filter: 'blur(2px)' }}
        aria-hidden
      />
      {/* Overlay profesional: gradiente suave de arriba a abajo */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950 z-10" />
      {/* Vigneta muy sutil en bordes */}
      <div className="absolute inset-0 shadow-[inset_0_0_12rem_5rem_rgba(0,0,0,0.25)] z-10 pointer-events-none" aria-hidden />
      <div className="relative z-20 text-center safe-x px-4 sm:px-6 max-w-4xl mx-auto animate-fade-in">
        <p className="font-sans text-amber-400/90 text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] mb-3 sm:mb-4">
          Estudio de tatuajes
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl md:text-7xl lg:text-8xl font-semibold text-amber-50 tracking-tight leading-[1.1]">
          Arte en tu piel
        </h1>
        <p className="font-sans text-zinc-400 text-base sm:text-lg md:text-xl mt-4 sm:mt-6 max-w-xl mx-auto font-light leading-relaxed">
          Diseños únicos, higiene y profesionalidad. Reserva tu cita y haz realidad tu idea.
        </p>
        <div className="mt-8 sm:mt-10 flex flex-col gap-3 sm:gap-4 sm:flex-row justify-center">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center min-h-[2.75rem] sm:min-h-[3rem] px-6 sm:px-8 py-3.5 sm:py-4 bg-amber-500 text-zinc-950 font-sans font-medium text-base rounded-md hover:bg-amber-400 active:bg-amber-600 transition-colors touch-manipulation"
          >
            Reservar cita
          </a>
          <a
            href="#galeria"
            className="inline-flex items-center justify-center min-h-[2.75rem] sm:min-h-[3rem] px-6 sm:px-8 py-3.5 sm:py-4 border border-zinc-600 text-zinc-300 font-sans font-medium text-base rounded-md hover:border-amber-500/50 hover:text-amber-400 active:bg-zinc-800/50 transition-colors touch-manipulation"
          >
            Ver galería
          </a>
        </div>
      </div>
      <a
        href="#servicios"
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-10 h-10 text-zinc-500 hover:text-amber-400 transition-colors touch-target"
        aria-label="Ir a servicios"
      >
        <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  )
}
