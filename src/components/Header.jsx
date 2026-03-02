import { useState } from 'react'
import { Link } from 'react-router-dom'

const navLinks = [
  { to: '/', hash: '#inicio', label: 'Inicio' },
  { to: '/', hash: '#servicios', label: 'Servicios' },
  { to: '/', hash: '#galeria', label: 'Galería' },
  { to: '/', hash: '#artistas', label: 'Tatuador' },
  { to: '/', hash: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 safe-top bg-zinc-950/95 backdrop-blur-lg border-b border-zinc-800/60">
      <nav className="max-w-6xl mx-auto safe-x flex items-center justify-between h-14 sm:h-16 md:h-20">
        <Link
          to="/"
          className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-amber-50 tracking-tight py-2 -my-2"
        >
          Estudio Ink
        </Link>

        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <li key={link.hash}>
              <Link
                to={link.to + link.hash}
                className="font-sans text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors py-2"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/catalogo"
              className="font-sans text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors py-2"
            >
              Catálogo
            </Link>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="touch-target md:hidden flex items-center justify-center p-3 -m-2 text-zinc-300 hover:text-amber-400 active:bg-zinc-800/50 rounded-lg transition-colors"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Menú móvil: pantalla completa, fácil de tocar */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <nav className="bg-zinc-900/98 border-t border-zinc-800 safe-x safe-bottom">
          <ul className="py-4 flex flex-col">
            {navLinks.map((link) => (
              <li key={link.hash}>
                <Link
                  to={link.to + link.hash}
                  onClick={() => setOpen(false)}
                  className="flex items-center font-sans text-zinc-200 hover:text-amber-400 hover:bg-zinc-800/50 text-base py-4 px-4 -mx-4 rounded-lg active:bg-zinc-800 transition-colors min-h-[2.75rem]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/catalogo"
                onClick={() => setOpen(false)}
                className="flex items-center font-sans text-amber-400 hover:bg-zinc-800/50 text-base py-4 px-4 -mx-4 rounded-lg font-medium min-h-[2.75rem]"
              >
                Catálogo
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
