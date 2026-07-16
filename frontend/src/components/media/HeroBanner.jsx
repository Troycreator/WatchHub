import { useNavigate } from "react-router-dom";
import {
  Play,
  Plus,
  Star,
  Calendar,
} from "lucide-react";

import { BACKDROP_BASE, IMAGE_BASE } from "../../constants/tmdb";
import Button from "../ui/Button";

function HeroBanner({ media }) {
  const navigate = useNavigate();

  if (!media) return null;

  const title = media.title || media.name;

  const year = (
    media.release_date ||
    media.first_air_date ||
    ""
  ).slice(0, 4);

  const rating = media.vote_average
    ? media.vote_average.toFixed(1)
    : "N/A";

  return (
    <section className="relative h-[620px] overflow-hidden rounded-3xl border border-zinc-800 shadow-2xl">

      {/* Backdrop */}
      <img
        src={`${BACKDROP_BASE}${media.backdrop_path}`}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-between px-14">

        {/* Left */}
        <div className="max-w-2xl">

          <span className="inline-flex items-center rounded-full bg-violet-600/20 px-4 py-2 text-sm font-medium text-violet-300 backdrop-blur">
            🔥 Featured This Week
          </span>

          <h1 className="mt-6 text-7xl font-black leading-tight text-white">
            {title}
          </h1>

          <div className="mt-5 flex items-center gap-6 text-zinc-300">

            <div className="flex items-center gap-2">
              <Star
                size={18}
                className="fill-yellow-400 text-yellow-400"
              />
              {rating}
            </div>

            <div className="flex items-center gap-2">
              <Calendar size={18} />
              {year}
            </div>

          </div>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-300 line-clamp-4">
            {media.overview}
          </p>

          <div className="mt-10 flex gap-4">

            <Button
              onClick={() => navigate(`/details/${media.id}`)}
              className="flex items-center gap-2 px-6 py-3"
            >
              <Play size={18} />
              More Info
            </Button>

            <Button
              className="flex items-center gap-2 bg-white text-black hover:bg-zinc-300 px-6 py-3"
            >
              <Plus size={18} />
              Watchlist
            </Button>

          </div>

        </div>

        {/* Poster */}

        <img
          src={`${IMAGE_BASE}${media.poster_path}`}
          alt={title}
          className="
            hidden
            lg:block
            h-[500px]
            rounded-3xl
            shadow-[0_25px_60px_rgba(0,0,0,0.7)]
            transition
            duration-500
            hover:scale-105
          "
        />

      </div>

    </section>
  );
}

export default HeroBanner;