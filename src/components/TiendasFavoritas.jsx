import { Store } from 'lucide-react';

const tiendas = [
  {
    nombre: 'Isadora',
    href: 'https://cl.isadoraonline.com/',
  },
  {
    nombre: 'CasaIdeas',
    href: 'https://www.casaideas.cl/',
  },
];

function TiendasFavoritas() {
  return (
    <section id="tiendas" className="border-y border-stone-200 bg-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:flex-row sm:justify-center sm:px-6 lg:px-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
          <Store className="h-5 w-5" />
        </div>
        <p className="text-base font-medium text-stone-700 sm:text-lg">
          Ideas de tiendas donde me encanta todo:{' '}
          {tiendas.map((tienda, index) => (
            <span key={tienda.nombre}>
              <a
                href={tienda.href}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-rose-600 underline decoration-rose-200 underline-offset-4 transition hover:text-rose-700 hover:decoration-rose-400"
              >
                {tienda.nombre}
              </a>
              {index < tiendas.length - 1 ? ' y ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export default TiendasFavoritas;
