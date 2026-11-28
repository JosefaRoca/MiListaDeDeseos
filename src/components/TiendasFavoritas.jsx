import { ArrowUpRight, Store } from 'lucide-react';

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
    <section id="tiendas" className="border-y border-forest/10 bg-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:px-8">
        <div className="flex items-center gap-4 text-center lg:text-left">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-moss text-forest">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-deep">Tiendas favoritas</p>
            <p className="mt-1 text-lg font-medium text-ink sm:text-xl">
              Ideas donde me encanta todo
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {tiendas.map((tienda) => (
            <a
              key={tienda.nombre}
              href={tienda.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-cream px-5 py-2.5 text-sm font-semibold text-forest transition hover:border-pink-deep/40 hover:bg-pink-soft/60 hover:text-pink-deep"
            >
              {tienda.nombre}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TiendasFavoritas;
