import { Link } from "react-router-dom";

const Navbar = () => {
    return(
        <nav className="flex items-center justify-between bg-slate-950 px-5 py-4 sm:px-8">
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                ShowFinder
            </h1>

            <Link
                to="/favorites"
                className="rounded-lg px-3 py-2 text-sm font-medium text-white transition hover:bg-white/10 sm:text-base"
            >
                ♥ Favorites
            </Link>
        </nav>
    );
}

export default Navbar;