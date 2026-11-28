import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TiendasFavoritas from './components/TiendasFavoritas';
import WishList from './components/tarjetas';
import TallasYGustos from './components/TallasYGustos';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <TiendasFavoritas />
        <WishList />
        <TallasYGustos />
      </main>
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-medium text-stone-700">Mi Lista de Deseos</p>
          <p>Hecho con cariño para compartir ideas especiales.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
