import { ExternalLink, Heart, Lock } from 'lucide-react';
import { deseos } from '../data/deseos';

const prioridadStyles = {
  'Prioridad alta': 'bg-pink-soft text-pink-deep border-pink/30',
  'ME ENCANTARIA !!!!': 'bg-moss text-forest border-forest/15',
  'ME ENCANTARIA !!!': 'bg-moss text-forest border-forest/15',
  'Me encantaría': 'bg-moss text-forest border-forest/15',
  'Me encantaria': 'bg-moss text-forest border-forest/15',
  'Idea extra': 'bg-cream-deep text-ink-muted border-forest/10',
  'Idea Extra': 'bg-cream-deep text-ink-muted border-forest/10',
  'Prioridad Alta': 'bg-pink-soft text-pink-deep border-pink/30',
};

function WishList() {
  const deseosUnicos = deseos.filter((deseo, index, lista) => {
    const nombre = deseo.nombre?.trim().toLowerCase();
    return lista.findIndex((item) => item.id === deseo.id || item.nombre?.trim().toLowerCase() === nombre) === index;
  });

  return (
    <section id="deseos" className="bg-white/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-pink-deep">Lista de deseos</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">Ideas que me harían feliz</h2>
            <p className="mt-4 text-base leading-7 text-ink-muted">
              Cada detalle está pensado para ayudarte a elegir con confianza, desde el estilo hasta la ocasión.
            </p>
          </div>
          <div className="rounded-2xl border border-forest/10 bg-cream px-5 py-4 text-sm text-ink-muted shadow-sm">
            <span className="font-display text-lg font-bold text-forest">{deseosUnicos.length}</span> ideas disponibles
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {deseosUnicos.map((deseo) => (
            <article
              key={deseo.id}
              className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-forest/10 bg-cream/50 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
                <img
                  src={deseo.imagen}
                  alt={deseo.nombre}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute left-4 top-4 flex gap-2">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest shadow-sm backdrop-blur">
                    {deseo.ocasion}
                  </span>
                </div>
                {deseo.reservado && (
                  <div className="absolute inset-0 flex items-center justify-center bg-forest/35">
                    <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-ink shadow">
                      <Lock className="h-4 w-4" />
                      Reservado
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{deseo.categoria}</p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">{deseo.nombre}</h3>
                  </div>
                  <p className="shrink-0 rounded-full bg-moss/70 px-3 py-1 text-sm font-bold text-forest">{deseo.precio}</p>
                </div>

                <p className="mt-4 flex-1 text-sm leading-6 text-ink-muted">{deseo.nota}</p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${prioridadStyles[deseo.prioridad] || 'bg-cream-deep text-ink-muted border-forest/10'}`}>
                    {deseo.prioridad}
                  </span>
                </div>

                <a
                  href={deseo.enlace}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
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
