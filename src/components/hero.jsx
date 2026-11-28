import { ArrowDown, Gift, Sparkles } from 'lucide-react';

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(244,63,94,0.12),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(120,113,108,0.12),_transparent_40%)]" />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24 lg:px-8">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Cumpleaños & Navidad
          </div>

          <div className="space-y-5">
            <h1 className="max-w-xl text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Pequeños deseos,
              <span className="block text-rose-600">grandes sonrisas.</span>
            </h1>
            <p className="max-w-lg text-base leading-7 text-stone-600 sm:text-lg">
              Una guía sencilla con las ideas que más me harían feliz. Aquí encontrarás opciones, detalles y mis gustos para acertar sin complicaciones.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#deseos"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
            >
              Explorar deseos
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#tallas"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:text-stone-900"
            >
              Ver mis gustos
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-stone-200 pt-6">
            <div>
              <p className="text-2xl font-bold text-stone-900">6</p>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Ideas</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-stone-900">2</p>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Ocasiones</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-stone-900">100%</p>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Con cariño</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-stone-100 shadow-2xl shadow-stone-200/70">
            <img
              src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1200&q=80"
              alt="Regalos envueltos con estilo elegante"
              className="h-[420px] w-full object-cover sm:h-[500px]"
            />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-stone-200/80 bg-white/95 p-4 shadow-lg backdrop-blur sm:left-6 sm:right-auto sm:w-72">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <Gift className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-900">Fácil de elegir</p>
                <p className="text-xs text-stone-500">Detalles, precios y enlaces en cada deseo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
