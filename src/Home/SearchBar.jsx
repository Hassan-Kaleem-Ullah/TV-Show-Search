import { useState } from "react";

const SearchBar = ({ setSearch }) => {
  const [input, setInput] = useState("");

  function inputs(e) {
    setInput(e.target.value);
  }

  function searchShow() {
    if (!input.trim()) return;

    setSearch(input);
    setInput("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      searchShow();
    }
  }

  return (
    <div className="px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Discover your next show
        </h1>

        <p className="mt-4 text-lg text-slate-500">
          Find something worth watching tonight.
        </p>

        <div className="mx-auto mt-10 flex max-w-2xl gap-3">
          <input
            value={input}
            onChange={inputs}
            onKeyDown={handleKeyDown}
            type="search"
            placeholder="Search for a show..."
            className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 text-lg outline-none transition duration-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          />

          <button
            onClick={searchShow}
            className="rounded-xl bg-slate-950 px-6 py-3 text-lg font-medium text-white transition duration-300 hover:bg-slate-800"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
