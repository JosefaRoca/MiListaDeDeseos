import { Ban, Palette, Ruler, Sparkles } from 'lucide-react';
import { misTallasYGustos } from '../data/deseos';

function TallasYGustos() {
  return (
    <section id="tallas" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">Mis gustos</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">Detalles para acertar</h2>
          <p className="mt-4 text-base leading-7 text-stone-600">
            Una referencia rápida de tallas, colores y preferencias para que cualquier regalo se sienta pensado para mí.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-900 text-white">
                <Ruler className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900">Tallas</h3>
            </div>
            <dl className="mt-6 space-y-4">
              {misTallasYGustos.tallas.map((item) => (
                <div key={item.tipo} className="flex items-center justify-between gap-4 border-b border-stone-100 pb-4 last:border-0 last:pb-0">
                  <dt className="text-sm text-stone-500">{item.tipo}</dt>
                  <dd className="text-sm font-semibold text-stone-900">{item.valor}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <Palette className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900">Colores favoritos</h3>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {misTallasYGustos.coloresFavoritos.map((color) => (
                <span key={color} className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-medium text-stone-700">
                  {color}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-stone-900">
                <Sparkles className="h-4 w-4 text-rose-600" />
                También me gusta
              </div>
              <ul className="mt-4 space-y-3">
                {misTallasYGustos.gustosExtra.map((gusto) => (
                  <li key={gusto} className="flex gap-3 text-sm text-stone-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                    {gusto}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Ban className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-stone-900">Mejor evitar</h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {misTallasYGustos.evitar.map((item) => (
              <span key={item} className="rounded-full border border-amber-200 bg-white px-4 py-2 text-sm text-stone-700">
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
