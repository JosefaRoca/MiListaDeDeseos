import { ArrowUpRight, Gift, Sparkles } from 'lucide-react';

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream">
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-soft/70 blur-3xl" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-moss/70 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-pink/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-pink-deep" />
            Cumpleaños & Navidad
          </div>

          <h1 className="mt-8 max-w-3xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Regalos que
            <span className="block text-forest">se sienten</span>
            <span className="block text-pink-deep">especiales.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-ink-muted sm:text-lg">
            Una wishlist con ideas, detalles y gustos para regalar con intención. Simple, bonita y fácil de explorar.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#deseos"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-forest-soft hover:shadow-lg hover:shadow-forest/20"
            >
              Explorar deseos
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#tallas"
              className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/70 px-7 py-3.5 text-sm font-semibold text-forest transition duration-300 hover:border-pink-deep/40 hover:bg-pink-soft/50"
            >
              Ver mis gustos
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <div className="rounded-full border border-forest/10 bg-white/80 px-5 py-3 backdrop-blur">
              <p className="text-sm font-bold text-forest">Ideas curadas</p>
              <p className="text-xs text-ink-muted">Con nota y enlace</p>
            </div>
            <div className="rounded-full border border-pink/30 bg-pink-soft/60 px-5 py-3">
              <p className="text-sm font-bold text-forest">2 ocasiones</p>
              <p className="text-xs text-ink-muted">Cumpleaños y Navidad</p>
            </div>
            <div className="rounded-full border border-forest/10 bg-moss/60 px-5 py-3">
              <p className="text-sm font-bold text-forest">Guía rápida</p>
              <p className="text-xs text-ink-muted">Tallas y gustos</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2.5rem] border border-forest/10 bg-white/40" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-cream-deep shadow-2xl shadow-forest/10">
            <img
              src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1200&q=80"
              alt="Regalos envueltos en tonos rosados y verdes"
              className="h-[440px] w-full object-cover sm:h-[560px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/20 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-6 left-6 right-6 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-forest/10 backdrop-blur sm:left-auto sm:right-8 sm:w-72">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-pink-soft text-pink-deep">
                <Gift className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Elige con confianza</p>
                <p className="mt-1 text-sm leading-6 text-ink-muted">Cada deseo tiene precio, detalle y un link directo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
