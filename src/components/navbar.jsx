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
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3 text-stone-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-sm shadow-rose-200">
            <Gift className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-wide text-rose-600">Wishlist</p>
            <p className="text-base font-bold">Mi Lista de Deseos</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm font-medium text-stone-600">
            {enlaces.map((enlace) => (
              <li key={enlace.nombre}>
                <a href={enlace.href} className="transition-colors hover:text-stone-900">
                  {enlace.nombre}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#deseos"
            className="inline-flex items-center rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600"
          >
            Ver lista
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 text-stone-700 transition hover:bg-white md:hidden"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {menuAbierto && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {enlaces.map((enlace) => (
              <a
                key={enlace.nombre}
                href={enlace.href}
                onClick={() => setMenuAbierto(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-900"
              >
                {enlace.nombre}
              </a>
            ))}
            <a
              href="#deseos"
              onClick={() => setMenuAbierto(false)}
              className="mt-2 rounded-xl bg-stone-900 px-3 py-3 text-center text-sm font-semibold text-white transition hover:bg-rose-600"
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
