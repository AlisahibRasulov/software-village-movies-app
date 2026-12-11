import React from "react";

const EpisodeCard = ({ movie }) => {
  return (
    <div className="group min-w-0 cursor-pointer">
      {/* Poster */}
      <div className="relative aspect-video overflow-hidden rounded-xl bg-[#1c1c1c]">
        <img
          src={movie.thumbnail}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Title and Description */}
        <div className="absolute bottom-0 left-0 z-10 w-full overflow-hidden bg-linear-to-t from-black/90 to-transparent p-3">
          <h3 className="truncate text-sm font-semibold text-white">
            Chapter {movie.chapterNumber}
          </h3>

          <p className="line-clamp-2 text-xs font-semibold text-gray-400">
            {movie.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EpisodeCard;
