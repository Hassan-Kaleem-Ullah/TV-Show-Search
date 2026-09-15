import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
      <Link to="/" className="text-2xl font-bold text-slate-900">
        ShowFinder
      </Link>

      <div className="flex gap-6">
        <Link
          to="/"
          className="font-medium text-slate-700 hover:text-slate-950"
        >
          Home
        </Link>

        <Link
          to="/favorites"
          className="font-medium text-slate-700 hover:text-slate-950"
        >
          Favorites
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
