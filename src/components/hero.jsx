import { Sparkles, ArrowDown, Shirt } from 'lucide-react';

function Hero() {
  return (
    <section id="inicio" className="py-12 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Columna izquierda: Texto y botones */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-700 text-xs font-semibold px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-4 h-4" />
            <span>Cumpleaños &amp; Navidad</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Hola, aquí están las cosas que me harían{' '}
            <span className="text-rose-600">Pequeños deseos,
grandes sonrisas.</span>
          </h1>

         

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#deseos"
              className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-medium px-6 py-3 rounded-full transition-colors shadow-sm"
            >
              <span>Explorar lista</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#tallas"
              className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 font-medium px-6 py-3 rounded-full transition-colors"
            >
              <Shirt className="w-4 h-4 text-rose-600" />
              <span>Ver mis tallas</span>
            </a>
          </div>
        </div>

        {/* Columna derecha: Imagen decorativa */}
        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-stone-200 bg-stone-200">
            <img
              src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=900&q=80"
              alt="Cajas de regalo decorativas"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Tarjeta flotante informativa */}
          <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 bg-white p-4 rounded-2xl shadow-md border border-stone-100">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-lg">
              🎁
            </div>
            <div>
              <p className="text-sm font-bold text-stone-800">Sin regalos repetidos</p>
              <p className="text-xs text-stone-500">Puedes reservar tu elección abajo</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;