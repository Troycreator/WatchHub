import { useEffect, useState } from "react";

import Navbar from "../components/layout/Navbar";
import HeroBanner from "../components/media/HeroBanner";
import PosterRow from "../components/media/PosterRow";

import {
  getTrending,
  getPopularMovies,
  getPopularTV,
  getTopRatedMovies,
  getNowPlaying,
} from "../services/api";

function Home() {
  const [trending, setTrending] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularTV, setPopularTV] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);

  useEffect(() => {
    async function loadHome() {
      try {
        const [
          trendingData,
          popularMovieData,
          popularTVData,
          topRatedData,
          nowPlayingData,
        ] = await Promise.all([
          getTrending(),
          getPopularMovies(),
          getPopularTV(),
          getTopRatedMovies(),
          getNowPlaying(),
        ]);

        setTrending(trendingData.results || []);
        setPopularMovies(popularMovieData.results || []);
        setPopularTV(popularTVData.results || []);
        setTopRated(topRatedData.results || []);
        setNowPlaying(nowPlayingData.results || []);
      } catch (error) {
        console.error(error);
      }
    }

    loadHome();
  }, []);

  return (
    <div className="min-h-screen bg-black">

      <Navbar />

      <main className="mx-auto w-full max-w-[1600px] space-y-20 px-8 py-10">
        <HeroBanner media={trending[0]} />

        <PosterRow
          title="🔥 Trending This Week"
          items={trending}
        />

        <PosterRow
          title="⭐ Top Rated Movies"
          items={topRated}
        />

        <PosterRow
          title="📺 Popular TV Shows"
          items={popularTV}
        />

        <PosterRow
          title="🍿 Now Playing"
          items={nowPlaying}
        />

      </main>

    </div>
  );
}

export default Home;