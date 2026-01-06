import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import MovieCarousel from "../components/MovieCarousel";
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies
} from "../services/tmdb";
import { useEffect, useState } from "react";

const Home = () => {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      const t = await getTrendingMovies();
      const p = await getPopularMovies();
      const r = await getTopRatedMovies();

      setTrending(t?.results || []);
      setPopular(p?.results || []);
      setTopRated(r?.results || []);
    };

    loadMovies();
  }, []);

  return (
    <div className="bg-black min-h-screen">
      <Navbar />

      <div className="pt-16">
        <HeroBanner />

        <MovieCarousel
          title="Trending Now"
          movies={trending}
          variant="top10"
        />

        <MovieCarousel
          title="Popular Movies"
          movies={popular}
        />

        <MovieCarousel
          title="Top Rated"
          movies={topRated}
        />
      </div>
    </div>
  );
};

export default Home;
