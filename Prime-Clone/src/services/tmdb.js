const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

if (!API_KEY) {
  console.error("TMDB API KEY IS MISSING");
}

export const fetchFromTMDB = async (endpoint) => {
  const res = await fetch(`${BASE_URL}${endpoint}?api_key=${API_KEY}`);
  if (!res.ok) throw new Error("TMDB request failed");
  return res.json();
};

export const getTrendingMovies = () =>
  fetchFromTMDB("/trending/movie/week");

export const getPopularMovies = () =>
  fetchFromTMDB("/movie/popular");

export const getTopRatedMovies = () =>
  fetchFromTMDB("/movie/top_rated");

export const getMoviesByGenre = (genreId) =>
  fetchFromTMDB(`/discover/movie&with_genres=${genreId}`);
