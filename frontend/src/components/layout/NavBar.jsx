import { Link, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const linkClass = (path) =>
    `px-4 py-2 rounded-lg transition ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "text-slate-300 hover:bg-slate-800"
    }`;

  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <Link
          to="/home"
          className="text-2xl font-bold text-blue-400"
        >
          🎬 WatchHub
        </Link>

        <div className="flex gap-2">

          <Link
            to="/home"
            className={linkClass("/home")}
          >
            Home
          </Link>

          <Link
            to="/search"
            className={linkClass("/search")}
          >
            Search
          </Link>

          <Link
            to="/watchlist"
            className={linkClass("/watchlist")}
          >
            Watchlist
          </Link>

          <Link
            to="/profile"
            className={linkClass("/profile")}
          >
            Profile
          </Link>

          <button
            onClick={logout}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;