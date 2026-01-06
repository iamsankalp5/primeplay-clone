import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then(setMovie);
  }, [id]);

  if (!movie) return null;

  return (
    <div className="details">
      <img src={IMAGE_BASE + movie.poster_path} />
      <div>
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>
        <p>⭐ {movie.vote_average}</p>
      </div>
    </div>
  );
};

export default MovieDetails;
