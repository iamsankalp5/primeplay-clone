import { useEffect, useState } from "react";
import { getTrendingMovies } from "../services/tmdb";

const HeroBanner = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getTrendingMovies().then((data) => {
      setMovie(data?.results?.[0]);
    });
  }, []);

  if (!movie) return null;

  return (
    <section className="relative h-[85vh] w-full">
      {/* BACKDROP */}
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-2xl px-12 pt-60">
        <h1 className="text-5xl font-bold mb-4">
          {movie.title}
        </h1>

        <p className="text-sm opacity-80 line-clamp-3 mb-6">
          {movie.overview}
        </p>

        <div className="flex gap-4">
          <button className="bg-white text-black px-6 py-2 rounded font-semibold">
            ▶ Play
          </button>
          <button className="bg-gray-700 px-6 py-2 rounded">
            More Info
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
