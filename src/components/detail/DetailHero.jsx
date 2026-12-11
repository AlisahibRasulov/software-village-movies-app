

import React, { useState, useEffect } from "react";
import { AiOutlineLike } from "react-icons/ai";
import { FaPlayCircle, FaRegBookmark } from "react-icons/fa";
import { MdOutlineFileDownload, MdOutlineShare } from "react-icons/md";

const DetailHero = ({ movie }) => {
  const formatTime = (mins) =>
    mins
      ? `${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, "0")}m`
      : "";

  const storageKey = `watched_${movie?.id}`;

  const [isWatched, setIsWatched] = useState(false);

  useEffect(() => {
    const savedStatus = localStorage.getItem(storageKey);
    setIsWatched(savedStatus === "true");
  }, [storageKey]);

  // Datadakı YouTube linki (açar söz fərqlidirsə buraya əlavə et)
  const youtubeUrl =
    movie?.youtubeUrl ||
    movie?.trailerUrl ||
    movie?.videoUrl ||
    movie?.url ||
    "#";

  const handlePlayClick = () => {
    setIsWatched(true);
    localStorage.setItem(storageKey, "true");
  };

  return (
    <div className="relative w-full min-h-175 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[70%] bg-[linear-gradient(to_bottom,#0d0d0f_0%,rgba(13,13,15,0.8)_20%,rgba(13,13,15,0.5)_45%,rgba(13,13,15,0.2)_75%,transparent_100%)]" />
        <img
          src={movie?.backgroundImage}
          alt={movie?.title}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-[#0d0d0f] via-[#0d0d0f]/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-175 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center px-6 py-16 md:px-16">
        <div className="lg:col-span-12 flex flex-col gap-5 text-white">
          <div className="mb-3">
            <span className="py-2 px-4 rounded-2xl bg-bg-main leading-5">
              {movie.type}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
            {movie?.type === "Movie" ? (
              <span>{formatTime(movie?.durationMinutes)}</span>
            ) : (
              <span>{movie?.episodeCount} Episodes</span>
            )}
            <span>•</span>
            <span>{movie?.releaseYear}</span>
            <span>•</span>
            <span className="text-gray-400 text-sm">
              {movie?.genres?.join(" • ")}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
            {movie?.title}
          </h1>

          <p className="max-w-xl text-sm md:text-base text-gray-200 line-clamp-4">
            {movie?.description || movie?.storyline}
          </p>

          <div className="w-full flex justify-between items-center">
            <div className="flex flex-wrap gap-4">
              <a
                href={movie?.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handlePlayClick}
                className="flex items-center gap-2 rounded-lg bg-[#00925D] px-6 py-3 font-semibold hover:bg-[#007C4F] transition cursor-pointer"
              >
                <FaPlayCircle />
                {isWatched ? "Continue Watching" : "Play Now"}
              </a>

              <button className="flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 font-semibold backdrop-blur-sm hover:bg-white/10 transition cursor-pointer">
                <FaRegBookmark />
                Add Watchlist
              </button>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 rounded-lg bg-black px-6 py-3 font-semibold backdrop-blur-sm hover:bg-black/80 transition cursor-pointer">
                <MdOutlineFileDownload />
                Download
              </button>
                <button className="flex items-center gap-2 rounded-lg bg-black px-6 py-3 font-semibold backdrop-blur-sm hover:bg-black/80 transition cursor-pointer">
                <MdOutlineShare />
                Share
              </button>
            
               <button className="flex items-center gap-2 rounded-lg bg-black px-6 py-3 font-semibold backdrop-blur-sm hover:bg-black/80 transition cursor-pointer">
                <AiOutlineLike />
                Like
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailHero;
