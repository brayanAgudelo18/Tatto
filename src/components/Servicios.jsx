import { useInView } from '../hooks/useInView'

const servicios = [
  {
    title: 'Tatuajes personalizados',
    description: 'Diseños a medida. Consulta previa sin compromiso.',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: 'Cover-up',
    description: 'Transformamos tatuajes anteriores en piezas nuevas.',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Piercings',
    description: 'Orejas, cuerpo y facial. Material quirúrgico.',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function Servicios() {
  const [ref, isInView] = useInView({ threshold: 0.08 })

  return (
    <section
      id="servicios"
      ref={ref}
      className={`relative py-10 sm:py-14 md:py-20 safe-x overflow-hidden transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      {/* Fondo: base sólida + gradiente muy sutil */}
      <div className="absolute inset-0 bg-zinc-900 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-800/15 via-transparent to-zinc-900/20 z-0" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-10 md:mb-12">
          <p className="font-sans text-amber-400/90 text-[11px] sm:text-xs uppercase tracking-[0.2em] mb-1.5 sm:mb-2">
            Qué hacemos
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-amber-50 leading-tight">
            Servicios
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {servicios.map((s) => (
            <article
              key={s.title}
              className="flex items-start gap-3 sm:flex-col sm:gap-4 bg-zinc-800/40 border border-zinc-700/40 rounded-lg p-4 sm:p-5 md:p-6 hover:border-amber-500/20 transition-colors"
            >
              <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg bg-amber-500/10 text-amber-400" aria-hidden>
                {s.icon}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base sm:text-lg font-semibold text-amber-50 mb-0.5 sm:mb-1">
                  {s.title}
                </h3>
                <p className="font-sans text-zinc-400 text-xs sm:text-sm leading-snug">
                  {s.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

