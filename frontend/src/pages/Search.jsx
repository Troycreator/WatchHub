import { useEffect, useMemo, useState } from "react";
import { Clock } from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Input from "../components/ui/Input";
import PosterCard from "../components/media/PosterCard";
import PosterSkeleton from "../components/media/PosterSkeleton";
import PosterRow from "../components/media/PosterRow";

import {
  apiRequest,
  getTrending,
  getPopularMovies,
  getTopRatedMovies,
} from "../services/api";


const TRENDING_SEARCHES = [
  "Superman",
  "The Batman",
  "Oppenheimer",
  "Wednesday",
  "The Boys",
  "Stranger Things",
];

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [trending, setTrending] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRated, setTopRated] = useState([]);

  const [filter, setFilter] = useState("all");

  const [recentSearches, setRecentSearches] = useState(() => {
    return JSON.parse(localStorage.getItem("recent-searches")) || [];
  });

  async function search(searchQuery) {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);

      const data = await apiRequest(
        `/search?query=${encodeURIComponent(searchQuery)}`
      );

      setResults(data.results || []);

      const updated = [
        searchQuery,
        ...recentSearches.filter((item) => item !== searchQuery),
      ].slice(0, 6);

      setRecentSearches(updated);

      localStorage.setItem(
        "recent-searches",
        JSON.stringify(updated)
      );

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      search(query);
    }, 450);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    async function loadContent() {
        try {
        const [
            trendingData,
            popularData,
            topRatedData,
        ] = await Promise.all([
            getTrending(),
            getPopularMovies(),
            getTopRatedMovies(),
        ]);

        setTrending(trendingData.results || []);
        setPopularMovies(popularData.results || []);
        setTopRated(topRatedData.results || []);
        } catch (err) {
        console.error(err);
        }
    }

    loadContent();
    }, []);

  const filteredResults = useMemo(() => {
    return results.filter((item) => {
      if (filter === "movie") return item.media_type === "movie";
      if (filter === "tv") return item.media_type === "tv";
      return true;
    });
  }, [results, filter]);

  return (
    <div className="min-h-screen bg-zinc-950">

      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-8">

        <h1 className="mb-6 text-4xl font-bold text-white">
          Search
        </h1>

        <div className="mb-10 max-w-3xl">

            <Input
                icon
                value={query}
                placeholder="Search movies and TV shows..."
                onChange={(e) => setQuery(e.target.value)}
            />

        </div>

        {!query && (
            <div className="space-y-16">

                <section>

                <h2 className="mb-4 text-xl font-bold text-white">
                    Trending Searches
                </h2>

                <div className="flex flex-wrap gap-3">

                    {TRENDING_SEARCHES.map((item) => (

                    <button
                        key={item}
                        onClick={() => setQuery(item)}
                        className="
                        rounded-full
                        border
                        border-zinc-700
                        bg-zinc-900
                        px-5
                        py-2
                        text-zinc-300
                        transition
                        hover:border-violet-500
                        hover:bg-violet-600
                        hover:text-white
                        "
                    >
                        {item}
                    </button>

                    ))}

                </div>

                </section>

                {recentSearches.length > 0 && (

                <section>

                    <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">

                    <Clock size={20} />

                    Recent Searches

                    </h2>

                    <div className="flex flex-wrap gap-3">

                    {recentSearches.map((item) => (

                        <button
                        key={item}
                        onClick={() => setQuery(item)}
                        className="
                            rounded-full
                            bg-zinc-800
                            px-5
                            py-2
                            text-zinc-300
                            transition
                            hover:bg-violet-600
                        "
                        >
                        {item}
                        </button>

                    ))}

                    </div>

                </section>

                )}

                <PosterRow
                title="🔥 Trending This Week"
                items={trending}
                />

                <PosterRow
                title="🎬 Popular Movies"
                items={popularMovies}
                />

                <PosterRow
                title="⭐ Top Rated Movies"
                items={topRated}
                />

            </div>
            )}

        {query && (

          <div className="mt-6 flex gap-3">

            {["all", "movie", "tv"].map((type) => (

              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`
                  rounded-full
                  px-5
                  py-2
                  transition
                  ${
                    filter === type
                      ? "bg-violet-600 text-white"
                      : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"
                  }
                `}
              >
                {type.toUpperCase()}
              </button>

            ))}

          </div>

        )}

        {loading && (

          <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

            {Array.from({ length: 12 }).map((_, index) => (

              <PosterSkeleton key={index} />

            ))}

          </div>

        )}

        {!loading && filteredResults.length > 0 && (

          <>
            <div className="mt-10 mb-8 flex items-center justify-between">

                <h2 className="text-3xl font-bold text-white">
                    Results ({filteredResults.length})
                </h2>

                <span className="text-zinc-400">
                    Showing {filteredResults.length} titles
                </span>

            </div>

            <div className="grid gap-8 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

              {filteredResults.map((item) => (

                <PosterCard
                  key={`${item.media_type}-${item.id}`}
                  media={item}
                />

              ))}

            </div>

          </>

        )}

        {!loading && query && filteredResults.length === 0 && (

          <div className="py-24 text-center">

            <h2 className="text-4xl font-bold text-white">
              No results found
            </h2>

            <p className="mt-4 text-zinc-400">
              Try another movie or TV show.
            </p>

          </div>

        )}

      </main>

    </div>
  );

}



export default Search;