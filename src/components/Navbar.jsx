import { useState } from 'react';
import { Gift, Menu, X } from 'lucide-react';

const enlaces = [
  { nombre: 'Inicio', href: '#inicio' },
  { nombre: 'Tiendas', href: '#tiendas' },
  { nombre: 'Deseos', href: '#deseos' },
  { nombre: 'Mis gustos', href: '#tallas' },
];

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3 text-ink">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-cream shadow-md shadow-forest/15">
            <Gift className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-pink-deep">Wishlist</p>
            <p className="font-display text-base font-bold text-forest">Mi Lista de Deseos</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm font-medium text-ink-muted">
            {enlaces.map((enlace) => (
              <li key={enlace.nombre}>
                <a href={enlace.href} className="transition-colors hover:text-forest">
                  {enlace.nombre}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#deseos"
            className="inline-flex items-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition duration-300 hover:bg-pink-deep"
          >
            Ver lista
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-forest/15 text-forest transition hover:bg-white md:hidden"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {menuAbierto && (
        <div className="border-t border-forest/10 bg-cream px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {enlaces.map((enlace) => (
              <a
                key={enlace.nombre}
                href={enlace.href}
                onClick={() => setMenuAbierto(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-ink-muted transition hover:bg-moss/50 hover:text-forest"
              >
                {enlace.nombre}
              </a>
            ))}
            <a
              href="#deseos"
              onClick={() => setMenuAbierto(false)}
              className="mt-2 rounded-xl bg-forest px-3 py-3 text-center text-sm font-semibold text-cream transition hover:bg-pink-deep"
            >
              Ver lista
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
