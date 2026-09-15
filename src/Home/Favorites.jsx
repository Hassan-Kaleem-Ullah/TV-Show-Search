import { Link } from "react-router-dom";

const Favorites = ({ favorites, toggleFavorite }) => {
  if (favorites.length === 0) {
    return (
      <div className="px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-900">No Favorites Yet</h1>

        <p className="mt-3 text-slate-500">Add some shows to your favorites.</p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-slate-950 px-6 py-3 font-medium text-white"
        >
          Find Shows
        </Link>
      </div>
    );
  }

  return (
    <div className="px-6 py-10">
      <h1 className="text-center text-3xl font-bold text-slate-900">
        My Favorites
      </h1>

      <div className="mt-8 flex flex-wrap justify-center gap-6">
        {favorites.map((show) => (
          <div
            key={show.id}
            className="w-full max-w-xs overflow-hidden rounded-xl bg-amber-100 shadow-lg"
          >
            <Link to={`/show/${show.id}`}>
              {show.image ? (
                <img
                  src={show.image.medium}
                  alt={show.name}
                  className="h-54 w-full object-cover"
                />
              ) : (
                <div className="flex h-54 items-center justify-center bg-slate-300">
                  No Image
                </div>
              )}
            </Link>

            <div className="p-4">
              <Link to={`/show/${show.id}`}>
                <h2 className="text-xl font-bold hover:underline">
                  {show.name}
                </h2>
              </Link>

              {show.rating?.average && (
                <p className="mt-2 font-semibold">⭐ {show.rating.average}</p>
              )}

              <button
                onClick={() => toggleFavorite(show)}
                className="mt-4 w-full rounded-lg bg-slate-950 px-4 py-2 font-medium text-white hover:bg-slate-800"
              >
                ★ Remove Favorite
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
