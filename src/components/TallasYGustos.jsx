import { Ban, Palette, Ruler, Sparkles } from 'lucide-react';
import { misTallasYGustos } from '../data/deseos';

function TallasYGustos() {
  return (
    <section id="tallas" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-pink-deep">Mis gustos</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">Detalles para acertar</h2>
          <p className="mt-4 text-base leading-7 text-ink-muted">
            Una referencia rápida de tallas, colores y preferencias para que cualquier regalo se sienta pensado para mí.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-forest/10 bg-white/80 p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-cream">
                <Ruler className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">Tallas</h3>
            </div>
            <dl className="mt-6 space-y-4">
              {misTallasYGustos.tallas.map((item) => (
                <div key={item.tipo} className="flex items-center justify-between gap-4 border-b border-forest/10 pb-4 last:border-0 last:pb-0">
                  <dt className="text-sm text-ink-muted">{item.tipo}</dt>
                  <dd className="text-sm font-semibold text-forest">{item.valor}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[2rem] border border-forest/10 bg-white/80 p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-soft text-pink-deep">
                <Palette className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">Colores favoritos</h3>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {misTallasYGustos.coloresFavoritos.map((color) => (
                <span key={color} className="rounded-full border border-forest/10 bg-moss/40 px-4 py-2 text-sm font-medium text-forest">
                  {color}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Sparkles className="h-4 w-4 text-pink-deep" />
                También me gusta
              </div>
              <ul className="mt-4 space-y-3">
                {misTallasYGustos.gustosExtra.map((gusto) => (
                  <li key={gusto} className="flex gap-3 text-sm text-ink-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-deep" />
                    {gusto}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[2rem] border border-pink/25 bg-pink-soft/35 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-pink-deep">
              <Ban className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-ink">Mejor evitar</h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {misTallasYGustos.evitar.map((item) => (
              <span key={item} className="rounded-full border border-pink/20 bg-white/80 px-4 py-2 text-sm text-ink-muted">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TallasYGustos;
