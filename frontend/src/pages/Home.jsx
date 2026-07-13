import Navbar from "../components/layout/Navbar";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950">

    <Navbar />

    <main className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-white">
        Welcome back!
      </h1>

      <p className="text-slate-400 mt-2">
        Continue tracking your favourite shows.
      </p>

    </main>

  </div>
);
}

export default Home;