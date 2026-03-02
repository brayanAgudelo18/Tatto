import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from '../hooks/useInView'

// Imágenes desde public/img (copiadas desde la carpeta img)
const imagenes = [
  { id: 1, src: '/img/1.webp', alt: 'Tatuaje estilo realista' },
  { id: 2, src: '/img/2.jpg', alt: 'Sesión de tatuaje en estudio' },
  { id: 3, src: '/img/3.jpg', alt: 'Tatuaje en brazo' },
  { id: 4, src: '/img/4.jpg', alt: 'Tatuaje blackwork' },
  { id: 5, src: '/img/5.jpg', alt: 'Tatuaje realista' },
  { id: 6, src: '/img/6.webp', alt: 'Tatuaje con significado' },
  { id: 7, src: '/img/7.webp', alt: 'Tatuaje perro' },
  { id: 8, src: '/img/8.jpg', alt: 'Tatuajes con significado' },
  { id: 9, src: '/img/9.webp', alt: 'Tatuaje realista antebrazo' },
  { id: 10, src: '/img/10.webp', alt: 'Tatuaje realista brazo' },
]

function Lightbox({ imagen, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/98 p-4 safe-x safe-y"
      role="dialog"
      aria-modal="true"
      aria-label="Ver imagen ampliada"
      style={{ minHeight: '100dvh', alignItems: 'center', justifyContent: 'center' }}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 z-0"
        aria-label="Cerrar"
      />
      {/* Contenedor centrado en el medio de la pantalla (top/left 50% + translate -50%) */}
      <div
        className="absolute left-1/2 top-1/2 z-10 w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 flex flex-col items-center px-2"
        onClick={(e) => e.stopPropagation()}
        style={{ maxHeight: '90dvh' }}
      >
        <div className="relative flex items-center justify-center rounded-2xl overflow-hidden bg-zinc-900 shadow-2xl border border-zinc-700/60 ring-2 ring-zinc-800/80">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-20 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-zinc-900/80 backdrop-blur-sm text-zinc-200 hover:text-amber-50 hover:bg-zinc-800/90 active:scale-95 transition-colors touch-manipulation border border-zinc-600"
            aria-label="Cerrar imagen"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={imagen.src}
            alt={imagen.alt}
            className="block max-w-full w-auto h-auto max-h-[70dvh] object-contain select-none mx-auto"
            draggable={false}
            style={{ display: 'block' }}
            onError={(e) => { e.target.style.display = 'none' }}
          />
        </div>
        <p className="font-sans text-zinc-400 text-sm sm:text-base text-center max-w-lg mt-4">
          {imagen.alt}
        </p>
      </div>
    </div>
  )
}

export default function Galeria() {
  const [abierta, setAbierta] = useState(null)
  const [ref, isInView] = useInView({ threshold: 0.08 })

  return (
    <section
      id="galeria"
      ref={ref}
      className={`relative py-10 sm:py-14 md:py-20 safe-x overflow-hidden transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="absolute inset-0 bg-zinc-950 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/25 via-transparent to-zinc-950/30 z-0" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-10 md:mb-12">
          <p className="font-sans text-amber-400/90 text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-2 sm:mb-3">
            Portfolio
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-amber-50 leading-tight">
            Galería
          </h2>
          <p className="font-sans text-zinc-400 text-base sm:text-lg mt-3 sm:mt-4 max-w-2xl mx-auto leading-relaxed">
            Toca una imagen para verla en grande.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {imagenes.map((img) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setAbierta(img)}
              className="relative aspect-[4/5] rounded-lg sm:rounded-xl overflow-hidden bg-zinc-800 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 touch-manipulation"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-300 active:scale-[0.98] hover:scale-105"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1611380444262-ef649ca5088c?w=600'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent flex items-end p-3 sm:p-4 pointer-events-none">
                <span className="font-sans text-xs sm:text-sm text-amber-50 font-medium">
                  {img.alt}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Bloque Catálogo profesional: redirige a /catalogo */}
        <div className="mt-12 sm:mt-16 md:mt-20">
          <Link
            to="/catalogo"
            className="group block relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-700/60 hover:border-amber-500/40 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-zinc-900 z-0" />
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-8 md:p-10">
              <div className="text-center sm:text-left">
                <p className="font-sans text-amber-400/90 text-xs uppercase tracking-[0.2em] mb-2">
                  Diseños disponibles
                </p>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-amber-50 leading-tight">
                  Catálogo de tatuajes
                </h3>
                <p className="font-sans text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
                  Explora nuestro catálogo completo de diseños. Encuentra la inspiración para tu próximo tatuaje.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-sans font-medium text-amber-400 group-hover:text-amber-300 transition-colors shrink-0">
                Ver catálogo completo
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </div>
      {abierta && (
        <Lightbox imagen={abierta} onClose={() => setAbierta(null)} />
      )}
    </section>
  )
}
