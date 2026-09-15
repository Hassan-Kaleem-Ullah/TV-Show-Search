import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ShowDetails = ({ favorites, toggleFavorite }) => {
  const { id } = useParams();

  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchShow() {
    try {
      setLoading(true);

      const response = await fetch(`https://api.tvmaze.com/shows/${id}`);

      if (!response.ok) {
        throw new Error("Show not found");
      }

      const data = await response.json();

      setShow(data);
    } catch (error) {
      setError("Failed to load show.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchShow();
  }, [id]);

  if (loading) {
    return (
      <p className="mt-10 text-center text-xl font-semibold">Loading...</p>
    );
  }

  if (error) {
    return (
      <p className="mt-10 text-center text-xl font-semibold text-red-600">
        {error}
      </p>
    );
  }

  const isFavorite = favorites.some((favorite) => favorite.id === show.id);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <Link to="/" className="text-slate-600 hover:text-slate-950">
        ← Back to Search
      </Link>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          {show.image ? (
            <img
              src={show.image.original}
              alt={show.name}
              className="w-full rounded-xl shadow-lg"
            />
          ) : (
            <div className="flex h-96 items-center justify-center rounded-xl bg-slate-300">
              No Image
            </div>
          )}
        </div>

        <div>
          <h1 className="text-4xl font-bold text-slate-900">{show.name}</h1>

          {show.rating?.average && (
            <p className="mt-4 text-lg font-semibold">
              ⭐ {show.rating.average}
            </p>
          )}

          {show.genres?.length > 0 && (
            <p className="mt-3 text-slate-600">{show.genres.join(" • ")}</p>
          )}

          {show.premiered && (
            <p className="mt-3 text-slate-600">Premiered: {show.premiered}</p>
          )}

          <div
            className="prose mt-6"
            dangerouslySetInnerHTML={{
              __html: show.summary || "No summary available.",
            }}
          />

          <button
            onClick={() => toggleFavorite(show)}
            className="mt-6 rounded-xl bg-slate-950 px-6 py-3 font-medium text-white hover:bg-slate-800"
          >
            {isFavorite ? "★ Remove Favorite" : "☆ Add Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShowDetails;
