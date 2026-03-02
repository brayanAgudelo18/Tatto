import { useInView } from '../hooks/useInView'

export default function Contacto() {
  const [ref, isInView] = useInView({ threshold: 0.08 })

  return (
    <section
      id="contacto"
      ref={ref}
      className={`relative py-14 sm:py-20 md:py-28 pb-20 sm:pb-24 md:pb-32 safe-x safe-bottom overflow-hidden transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="absolute inset-0 bg-zinc-950 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/30 via-transparent to-zinc-950 z-0" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-start">
          <div>
            <p className="font-sans text-amber-400/90 text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-2 sm:mb-3">
              Reserva
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-amber-50 leading-tight">
              Contacto y citas
            </h2>
            <p className="font-sans text-zinc-400 text-base sm:text-lg mt-3 sm:mt-4 max-w-lg leading-relaxed">
              Escríbenos o llámanos para consultar disponibilidad y precios. La primera consulta es gratuita y sin compromiso.
            </p>
            <ul className="mt-6 sm:mt-8 space-y-4">
              <li>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-zinc-300 font-sans text-base sm:text-lg py-2 -my-2 rounded-lg hover:text-amber-400 transition-colors min-h-[2.75rem]"
                >
                  <span className="text-amber-400 flex-shrink-0" aria-hidden>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  Calle del Arte 12, Local 3 · Tu ciudad
                </a>
              </li>
              <li>
                <a
                  href="tel:+34600000000"
                  className="flex items-center gap-3 text-zinc-300 font-sans text-base sm:text-lg py-2 -my-2 rounded-lg hover:text-amber-400 transition-colors min-h-[2.75rem]"
                >
                  <span className="text-amber-400 flex-shrink-0" aria-hidden>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  +34 600 000 000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@estudioink.com"
                  className="flex items-center gap-3 text-zinc-300 font-sans text-base sm:text-lg py-2 -my-2 rounded-lg hover:text-amber-400 transition-colors min-h-[2.75rem]"
                >
                  <span className="text-amber-400 flex-shrink-0" aria-hidden>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  hola@estudioink.com
                </a>
              </li>
            </ul>
            <p className="font-sans text-zinc-500 text-sm mt-6 sm:mt-8">
              Horario: Lunes a Sábado 10:00 – 20:00 (cita previa)
            </p>
          </div>
          <form
            className="bg-zinc-900 border border-zinc-800 rounded-lg sm:rounded-xl p-5 sm:p-6 md:p-8 mb-12 sm:mb-16 md:mb-20"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="nombre" className="block font-sans text-sm font-medium text-zinc-300 mb-2">
                  Nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  autoComplete="name"
                  className="w-full min-h-[2.75rem] sm:min-h-12 px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-amber-50 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors text-base"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="email" className="block font-sans text-sm font-medium text-zinc-300 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  className="w-full min-h-[2.75rem] sm:min-h-12 px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-amber-50 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors text-base"
                  placeholder="tu@email.com"
                />
              </div>
            </div>
            <div className="mt-4 sm:mt-6">
              <label htmlFor="mensaje" className="block font-sans text-sm font-medium text-zinc-300 mb-2">
                Mensaje / idea del tatuaje
              </label>
              <textarea
                id="mensaje"
                rows={5}
                className="w-full min-h-[8rem] px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-amber-50 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors resize-none text-base"
                placeholder="Cuéntanos tu idea, zona del cuerpo, tamaño aproximado..."
              />
            </div>
            <button
              type="submit"
              className="mt-6 w-full sm:w-auto min-h-[2.75rem] sm:min-h-12 px-8 py-3.5 sm:py-4 bg-amber-500 text-zinc-950 font-sans font-medium text-base rounded-lg hover:bg-amber-400 active:bg-amber-600 transition-colors touch-manipulation"
            >
              Enviar solicitud
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
