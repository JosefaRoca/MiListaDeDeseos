import { useState } from 'react';
import { Gift, Menu, X } from 'lucide-react';

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const enlaces = [
    { nombre: 'Inicio', href: '#inicio' },
    { nombre: 'Lista de deseos', href: '#deseos' },
    { nombre: 'Mis tallas y gustos', href: '#tallas' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-stone-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2 text-stone-800 font-bold text-lg">
          <span className="p-2 bg-rose-100 text-rose-600 rounded-xl">
            <Gift className="w-5 h-5" />
          </span>
          <span>Mi Lista de Deseos</span>
        </a>

        {/* Enlaces en computador */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6 text-sm font-medium text-stone-600">
            {enlaces.map((enlace) => (
              <li key={enlace.nombre}>
                <a
                  href={enlace.href}
                  className="hover:text-rose-600 transition-colors"
                >
                  {enlace.nombre}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#deseos"
            className="bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors shadow-sm"
          >
            Ver deseos
          </a>
        </div>

        {/* Botón hamburguesa para celular */}
        <button
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100"
          aria-label="Abrir menú"
        >
          {menuAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Menú desplegable en celular */}
      {menuAbierto && (
        <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-4 space-y-2">
          {enlaces.map((enlace) => (
            <a
              key={enlace.nombre}
              href={enlace.href}
              onClick={() => setMenuAbierto(false)}
              className="block py-2 px-3 rounded-lg text-stone-700 font-medium hover:bg-rose-50 hover:text-rose-600"
            >
              {enlace.nombre}
            </a>
          ))}
          <a
            href="#deseos"
            onClick={() => setMenuAbierto(false)}
            className="block text-center bg-rose-600 text-white font-medium py-2.5 rounded-xl mt-2"
          >
            Ver deseos
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;