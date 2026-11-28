import { ExternalLink, Heart, Lock } from 'lucide-react';
import { deseos } from '../data/deseos';

const prioridadStyles = {
  'Prioridad alta': 'bg-rose-100 text-rose-700 border-rose-200',
  'Me encantaría': 'bg-amber-100 text-amber-700 border-amber-200',
  'Idea extra': 'bg-stone-100 text-stone-700 border-stone-200',
};

function WishList() {
  const deseosUnicos = deseos.filter((deseo, index, lista) => {
    const nombre = deseo.nombre?.trim().toLowerCase();
    return lista.findIndex((item) => item.id === deseo.id || item.nombre?.trim().toLowerCase() === nombre) === index;
  });

  return (
    <section id="deseos" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">Lista de deseos</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">Ideas que me encantaría recibir</h2>
            <p className="mt-4 text-base leading-7 text-stone-600">
              Cada detalle está pensado para ayudarte a elegir con confianza, desde el estilo hasta la ocasión.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-600">
            <span className="font-semibold text-stone-900">{deseosUnicos.length}</span> ideas disponibles
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {deseosUnicos.map((deseo) => (
            <article
              key={deseo.id}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src={deseo.imagen}
                  alt={deseo.nombre}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute left-4 top-4 flex gap-2">
                  <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-stone-700 shadow-sm backdrop-blur">
                    {deseo.ocasion}
                  </span>
                </div>
                {deseo.reservado && (
                  <div className="absolute inset-0 flex items-center justify-center bg-stone-900/35">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-800 shadow">
                      <Lock className="h-4 w-4" />
                      Reservado
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{deseo.categoria}</p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-stone-900">{deseo.nombre}</h3>
                  </div>
                  <p className="shrink-0 text-sm font-bold text-stone-900">{deseo.precio}</p>
                </div>

                <p className="mt-4 flex-1 text-sm leading-6 text-stone-600">{deseo.nota}</p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${prioridadStyles[deseo.prioridad] || 'bg-stone-100 text-stone-700 border-stone-200'}`}>
                    {deseo.prioridad}
                  </span>
                </div>

                <a
                  href={deseo.enlace}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:border-stone-900 hover:bg-stone-900 hover:text-white"
                >
                  <Heart className="h-4 w-4" />
                  Ver idea
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WishList;
