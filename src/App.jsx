import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <p className="text-center text-stone-500">
          Aquí irá la portada (Hero) y tu lista de deseos...
        </p>
      </main>
    </div>
  );
}

export default App;