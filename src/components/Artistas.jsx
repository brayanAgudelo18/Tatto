import { useInView } from '../hooks/useInView'

const artista = {
  nombre: 'María López',
  rol: 'Tatuadora y dueña del estudio',
  especialidad: 'Realismo, retratos, blackwork y diseños personalizados. Más de 10 años de experiencia.',
  foto: 'https://images.unsplash.com/photo-1594489577394-2f843e25f383?w=600',
}

export default function Artistas() {
  const [ref, isInView] = useInView({ threshold: 0.08 })

  return (
    <section
      id="artistas"
      ref={ref}
      className={`relative py-14 sm:py-20 md:py-28 safe-x overflow-hidden transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="absolute inset-0 bg-zinc-900 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-800/10 via-transparent to-zinc-900/15 z-0" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-14">
          <p className="font-sans text-amber-400/90 text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-2 sm:mb-3">
            Quién te tatúa
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-amber-50 leading-tight">
            Nuestro tatuador
          </h2>
          <p className="font-sans text-zinc-400 text-base sm:text-lg mt-3 sm:mt-4 max-w-2xl mx-auto leading-relaxed">
            Un solo artista, toda la atención a tu diseño y a tu experiencia.
          </p>
        </div>
        <article className="max-w-md mx-auto text-center">
          <div className="mx-auto w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-2 border-zinc-700 ring-2 ring-amber-500/20">
            <img
              src={artista.foto}
              alt={artista.nombre}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-amber-50 mt-6 sm:mt-8">
            {artista.nombre}
          </h3>
          <p className="font-sans text-amber-400/90 text-sm sm:text-base mt-1">
            {artista.rol}
          </p>
          <p className="font-sans text-zinc-400 text-sm sm:text-base mt-3 sm:mt-4 leading-relaxed">
            {artista.especialidad}
          </p>
        </article>
      </div>
    </section>
  )
}
