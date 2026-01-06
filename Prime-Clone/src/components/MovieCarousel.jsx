import MovieCard from "./MovieCard";

const MovieCarousel = ({ title, movies = [], variant }) => {
  const validMovies = movies.filter(
    (m) => m && (m.backdrop_path || m.poster_path)
  );

  if (!validMovies.length) return null;

  return (
    <section className="px-10 mt-12 relative">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white text-lg font-semibold">{title}</h2>
        <span className="text-gray-400 text-sm cursor-pointer hover:text-white">
          See more →
        </span>
      </div>

      <div className="relative flex gap-5 overflow-x-scroll overflow-y-visible scrollbar-hide pb-24">
        {validMovies.map((movie, index) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            rank={variant === "top10" ? index + 1 : null}
          />
        ))}
      </div>
    </section>
  );
};

export default MovieCarousel;
