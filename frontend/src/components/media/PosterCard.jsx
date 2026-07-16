import { useNavigate } from "react-router-dom";
import { Calendar, Star } from "lucide-react";
import { IMAGE_BASE } from "../../constants/tmdb";

function PosterCard({ media }) {
  const navigate = useNavigate();

  const title = media.title || media.name || "Unknown Title";

  const year = (
    media.release_date ||
    media.first_air_date ||
    ""
  ).slice(0, 4);

  const rating = media.vote_average
    ? media.vote_average.toFixed(1)
    : "N/A";

  const mediaType =
    media.media_type === "tv"
      ? "TV"
      : "Movie";

  const poster = media.poster_path
    ? `${IMAGE_BASE}${media.poster_path}`
    : "https://placehold.co/500x750/18181b/ffffff?text=No+Poster";

  return (
    <button
      onClick={() => navigate(`/details/${media.id}`)}
      className="
        group
        w-[180px]
        flex-shrink-0
        overflow-hidden
        rounded-2xl
        bg-zinc-900
        border
        border-zinc-800
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-violet-500
        hover:shadow-2xl
        hover:shadow-violet-900/30
        text-left
      "
    >
      <div className="relative overflow-hidden">

        <img
          src={poster}
          alt={title}
          className="
            h-[270px]
            w-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black
            via-black/20
            to-transparent
          "
        />

        <div
          className="
            absolute
            top-3
            left-3
            flex
            items-center
            gap-1
            rounded-full
            bg-black/70
            px-2.5
            py-1
            text-xs
            font-semibold
            text-white
            backdrop-blur-md
          "
        >
          <Star
            size={12}
            className="fill-yellow-400 text-yellow-400"
          />

          {rating}
        </div>

      </div>

      <div className="space-y-2 p-4">

        <h3
          className="
            line-clamp-1
            text-base
            font-semibold
            text-white
            transition-colors
            duration-300
            group-hover:text-violet-400
          "
        >
          {title}
        </h3>

        <div className="flex items-center justify-between">

          <span
            className="
              rounded-full
              bg-violet-500/15
              px-2.5
              py-1
              text-xs
              font-medium
              text-violet-300
            "
          >
            {mediaType}
          </span>

          <div className="flex items-center gap-1 text-zinc-400">

            <Calendar size={13} />

            <span className="text-xs">
              {year || "----"}
            </span>

          </div>

        </div>

      </div>
    </button>
  );
}

export default PosterCard;