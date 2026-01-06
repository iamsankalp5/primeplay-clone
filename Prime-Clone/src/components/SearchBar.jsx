import { useState } from "react";
import { searchMovies } from "../services/tmdb";
import debounce from "../utils/debounce";

const SearchBar = ({ onResults }) => {
  const [query, setQuery] = useState("");

  const handleSearch = debounce(async (value) => {
    if (!value) return;
    const data = await searchMovies(value);
    onResults(data.results);
  }, 500);

  return (
    <div className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
        <h1 className="text-red-500 text-2xl font-bold">PrimePlay</h1>

        <input
          className="flex-1 bg-zinc-900 text-white px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-red-500"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            handleSearch(e.target.value);
          }}
        />
      </div>
    </div>
  );
};

export default SearchBar;
