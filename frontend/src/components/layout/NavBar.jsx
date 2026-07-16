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
        ? "bg-violet-600 text-white"
        : "text-slate-300 hover:bg-slate-800"
    }`;

  return (
    <nav  className=" sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-10">

        <Link
          to="/home"
          className="text-3xl font-black tracking-tight text-white"
        >
          🎬 WATCHHUB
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