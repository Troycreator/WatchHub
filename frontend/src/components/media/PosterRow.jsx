import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

import PosterCard from "./PosterCard";

function PosterRow({ title, items = [] }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (!rowRef.current) return;

    rowRef.current.scrollBy({
      left: direction === "left" ? -900 : 900,
      behavior: "smooth",
    });
  };

  return (
    <section className="mb-16">

      <div className="mb-6 flex items-center justify-between">

        <h2 className="text-3xl font-bold text-white">
          {title}
        </h2>

        <div className="flex gap-2">

          <button
            onClick={() => scroll("left")}
            className="
              rounded-full
              bg-zinc-800
              p-2
              transition
              hover:bg-violet-600
            "
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="
              rounded-full
              bg-zinc-800
              p-2
              transition
              hover:bg-violet-600
            "
          >
            <ChevronRight size={20} />
          </button>

        </div>

      </div>

      <div
        ref={rowRef}
        className="
          flex
          gap-6
          overflow-x-auto
          scroll-smooth
          pb-2
          scrollbar-hide
        "
      >
        {items.map((item) => (
          <PosterCard
            key={item.id}
            media={item}
          />
        ))}
      </div>

    </section>
  );
}

export default PosterRow;