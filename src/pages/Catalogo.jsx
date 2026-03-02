import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from '../hooks/useInView'

const categorias = ['Todos', 'Realista', 'Minimalista', 'Japonés', 'Geométrico', 'Acuarela', 'Blackwork']

const diseños = [
  { id: 1, src: '/img/1.webp', nombre: 'Realista', categoria: 'Realista' },
  { id: 2, src: '/img/2.jpg', nombre: 'Sesión estudio', categoria: 'Realista' },
  { id: 3, src: '/img/3.jpg', nombre: 'Brazo', categoria: 'Realista' },
  { id: 4, src: '/img/4.jpg', nombre: 'Blackwork', categoria: 'Blackwork' },
  { id: 5, src: '/img/5.jpg', nombre: 'Realista', categoria: 'Realista' },
  { id: 6, src: '/img/6.webp', nombre: 'Con significado', categoria: 'Realista' },
  { id: 7, src: '/img/7.webp', nombre: 'Tatuaje perro', categoria: 'Realista' },
  { id: 8, src: '/img/8.jpg', nombre: 'Con significado', categoria: 'Realista' },
  { id: 9, src: '/img/9.webp', nombre: 'Antebrazo', categoria: 'Realista' },
  { id: 10, src: '/img/10.webp', nombre: 'Brazo', categoria: 'Realista' },
]

export default function Catalogo() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [ref, isInView] = useInView({ threshold: 0.05 })

  const filtrados = categoriaActiva === 'Todos'
    ? diseños
    : diseños.filter((d) => d.categoria === categoriaActiva)

  return (
    <div className="pt-14 sm:pt-16 md:pt-20">
      {/* Hero del catálogo */}
      <section className="relative py-16 sm:py-20 md:py-28 bg-zinc-950 safe-x overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/30 to-zinc-950 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <p className="font-sans text-amber-400/90 text-xs sm:text-sm uppercase tracking-[0.25em] mb-3">
            Estudio Ink
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-amber-50 tracking-tight leading-tight">
            Catálogo de tatuajes
          </h1>
          <p className="font-sans text-zinc-400 text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
            Diseños realizados en nuestro estudio. Inspírate y reserva tu cita para hacer realidad el tuyo.
          </p>
          <Link
            to="/#contacto"
            className="inline-flex items-center justify-center min-h-[2.75rem] px-6 py-3.5 mt-8 bg-amber-500 text-zinc-950 font-sans font-medium rounded-lg hover:bg-amber-400 transition-colors"
          >
            Reservar cita
          </Link>
        </div>
      </section>

      {/* Filtros y grid */}
      <section
        ref={ref}
        className={`relative py-12 sm:py-16 md:py-20 bg-zinc-900 safe-x transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaActiva(cat)}
                className={`px-4 py-2 rounded-lg font-sans text-sm font-medium transition-colors ${
                  categoriaActiva === cat
                    ? 'bg-amber-500 text-zinc-950'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-amber-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filtrados.map((d) => (
              <article
                key={d.id}
                className="group rounded-xl overflow-hidden bg-zinc-800/60 border border-zinc-700/40 hover:border-amber-500/30 transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden bg-zinc-800">
                  <img
                    src={d.src}
                    alt={d.nombre}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1611380444262-ef649ca5088c?w=600'; }}
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <p className="font-sans text-xs text-amber-400/80 uppercase tracking-wider">{d.categoria}</p>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-amber-50 mt-0.5">{d.nombre}</h3>
                </div>
              </article>
            ))}
          </div>

          {filtrados.length === 0 && (
            <p className="font-sans text-zinc-400 text-center py-12">
              No hay diseños en esta categoría.
            </p>
          )}

          <div className="mt-14 sm:mt-16 text-center">
            <Link
              to="/#galeria"
              className="inline-flex items-center gap-2 font-sans text-sm font-medium text-zinc-400 hover:text-amber-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver a la galería
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
