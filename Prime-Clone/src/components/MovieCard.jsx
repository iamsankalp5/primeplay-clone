import { useState } from "react";

const MovieCard = ({ movie, rank }) => {
  const [hovered, setHovered] = useState(false);

  const image =
    movie.backdrop_path || movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${
          movie.backdrop_path || movie.poster_path
        }`
      : "";

  return (
    <div
      className="relative min-w-[260px] h-[150px] rounded-xl overflow-visible group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Rank */}
      {rank && (
        <span className="absolute -left-10 bottom-2 text-7xl font-extrabold text-gray-700 z-10">
          {rank}
        </span>
      )}

      {/* Poster */}
      <img
        src={image}
        alt={movie.title}
        className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
      />

      {/* HOVER DETAILS */}
      {hovered && (
        <div className="absolute top-full left-0 mt-3 w-[320px] bg-[#0f171e] rounded-xl shadow-2xl z-[999] p-4 animate-fade-in">
          <h3 className="text-white font-semibold text-lg">
            {movie.title}
          </h3>

          <p className="text-green-400 text-sm mt-1">
            #{movie.vote_average?.toFixed(1)} rating
          </p>

          <div className="flex items-center gap-3 mt-3">
            <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200">
              ▶
            </button>

            <button className="w-10 h-10 rounded-full bg-gray-700 text-white flex items-center justify-center hover:bg-gray-600">
              +
            </button>
          </div>

          <p className="text-gray-300 text-sm mt-3 line-clamp-3">
            {movie.overview}
          </p>

          <p className="text-yellow-400 text-xs mt-2">
            🔒 Watch with Prime membership
          </p>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
