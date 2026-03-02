import { Link } from 'react-router-dom'

const links = [
  { to: '/#inicio', label: 'Inicio' },
  { to: '/#servicios', label: 'Servicios' },
  { to: '/#galeria', label: 'Galería' },
  { to: '/#artistas', label: 'Tatuador' },
  { to: '/#contacto', label: 'Contacto' },
  { to: '/catalogo', label: 'Catálogo' },
]

export default function Footer() {
  return (
    <footer className="bg-zinc-900 safe-x safe-bottom">
      {/* Separación completa: banda superior + línea */}
      <div className="pt-12 sm:pt-16 md:pt-20 border-t-2 border-zinc-700/80" aria-hidden />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Bloque principal */}
        <div className="pt-12 sm:pt-14 md:pt-16 pb-12 sm:pb-14 md:pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Marca */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-xl font-semibold text-amber-50 tracking-tight">
              Estudio Ink
            </p>
            <p className="font-sans text-zinc-400 text-sm mt-2 max-w-xs leading-relaxed">
              Tatuajes con estilo. Diseño, higiene y profesionalidad en cada sesión.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">
              Navegación
            </h3>
            <nav aria-label="Enlaces del pie">
              <ul className="space-y-3">
{links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-sans text-sm text-zinc-400 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              </ul>
            </nav>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+34600000000"
                  className="font-sans text-sm text-zinc-400 hover:text-amber-400 transition-colors"
                >
                  +34 600 000 000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@estudioink.com"
                  className="font-sans text-sm text-zinc-400 hover:text-amber-400 transition-colors break-all"
                >
                  hola@estudioink.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea y copyright */}
        <div className="border-t border-zinc-800 py-6 sm:py-8">
          <p className="font-sans text-zinc-500 text-xs sm:text-sm text-center">
            © {new Date().getFullYear()} Estudio Ink. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
