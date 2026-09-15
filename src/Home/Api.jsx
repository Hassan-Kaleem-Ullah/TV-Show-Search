import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Api = ({ search, favorites, toggleFavorite }) => {
  const [display, setDisplay] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchApi() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(search)}`,
      );

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const data = await response.json();

      setDisplay(data);
    } catch (error) {
      setError("Failed to load shows.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (search) {
      fetchApi();
    }
  }, [search]);

  if (loading) {
    return (
      <p className="mt-10 text-center text-xl font-semibold">
        Loading shows...
      </p>
    );
  }

  if (error) {
    return (
      <p className="mt-10 text-center text-xl font-semibold text-red-600">
        {error}
      </p>
    );
  }

  if (display.length === 0) {
    return (
      <p className="mt-10 text-center text-xl font-semibold">No shows found.</p>
    );
  }

  return (
    <div>
      <div className="text-center font-medium text-3xl text-slate-800">
        <h1>Search Results</h1>
      </div>

      <div className="flex flex-wrap justify-center m-3 gap-6 p-4">
        {display.slice(0, 5).map((item) => {
          const show = item.show;

          const isFavorite = favorites.some(
            (favorite) => favorite.id === show.id,
          );

          return (
            <div
              key={show.id}
              className="w-full max-w-xs overflow-hidden rounded-xl bg-amber-100 shadow-lg"
            >
              <Link to={`/show/${show.id}`}>
                {show.image ? (
                  <img
                    src={show.image.medium}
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
                  <p className="text-xl font-bold text-slate-900 hover:underline">
                    {show.name}
                  </p>
                </Link>

                {show.rating?.average && (
                  <p className="mt-2 font-semibold">⭐ {show.rating.average}</p>
                )}

                {show.genres?.length > 0 && (
                  <p className="mt-2 text-sm text-slate-600">
                    {show.genres.join(" • ")}
                  </p>
                )}

                <button
                  onClick={() => toggleFavorite(show)}
                  className="mt-4 w-full rounded-lg bg-slate-950 px-4 py-2 font-medium text-white hover:bg-slate-800"
                >
                  {isFavorite ? "★ Remove Favorite" : "☆ Add Favorite"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Api;
