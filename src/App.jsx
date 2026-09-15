import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import SearchBar from "./Home/SearchBar";
import Api from "./Home/Api";
import Favorites from "./Home/Favorites";
import Showdetails from "./Home/Showdetails";

const App = () => {
  const [search, setSearch] = useState("girls");

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  function toggleFavorite(show) {
    setFavorites((current) => {
      const alreadyFavorite = current.some((item) => item.id === show.id);

      const updated = alreadyFavorite
        ? current.filter((item) => item.id !== show.id)
        : [...current, show];

      localStorage.setItem("favorites", JSON.stringify(updated));

      return updated;
    });
  }

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SearchBar setSearch={setSearch} />
              <Api
                search={search}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            </>
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites favorites={favorites} toggleFavorite={toggleFavorite} />
          }
        />

        <Route
          path="/show/:id"
          element={
            <Showdetails
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />
      </Routes>
    </>
  );
};

export default App;
