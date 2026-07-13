import Navbar from "../components/layout/Navbar";

function Watchlist() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="p-8 text-white">
        <h1 className="text-3xl font-bold">Watchlist</h1>
      </div>
    </div>
  );
}

export default Watchlist;