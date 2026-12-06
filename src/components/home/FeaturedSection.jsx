import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";

import "swiper/css";
// import "swiper/css/navigation";

import MovieCard from "../ui/MovieCard";
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlayCircle,
  FaRegBookmark,
} from "react-icons/fa";

const FeaturedSection = ({ featuredMovies = [] }) => {
  const swiperRef = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [activeMovie, setActiveMovie] = useState(featuredMovies[0]);
  const updateButtons = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  const formatTime = (mins) =>
    mins ? `${Math.floor(mins / 60)}h ${mins % 60}m` : "";

  if (!featuredMovies.length) return null;

  return (
    <div className="relative w-full min-h-175 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0">
        {/* Top gradient */}
        <div className="absolute inset-x-0 top-0 h-[70%] bg-[linear-gradient(to_bottom,#0d0d0f_0%,rgba(13,13,15,0.8)_20%,rgba(13,13,15,0.5)_45%,rgba(13,13,15,0.2)_75%,transparent_100%)]" />
        <img
          src={activeMovie?.backdropImage}
          alt={activeMovie?.title}
          className="h-full w-full object-cover object-center"
        />

        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-[#0d0d0f] via-[#0d0d0f]/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-175 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center px-6 py-16 md:px-16">
        {/* Left: Movie Information */}
        <div className="lg:col-span-5 flex flex-col gap-5 text-white">
          <h1 className="text-3xl font-bold">Featured in Saintream</h1>
          <h2 className="text-lg font-semibold">Best featured for you today</h2>

          <div>
            <span className="rounded-xl bg-transparent-black/50 px-4 py-2 text-sm">
              {activeMovie?.tagline}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
            <span>{formatTime(activeMovie?.durationMinutes)}</span>
            <span>•</span>
            <span>{activeMovie?.releaseYear}</span>
            <span>•</span>

            <span className="text-gray-400 text-sm">
              {activeMovie.genres?.join(" • ")}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
            {activeMovie?.title}
          </h1>

          <p className="max-w-xl text-sm md:text-base text-gray-200 line-clamp-4">
            {activeMovie?.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-lg bg-[#00925D] px-6 py-3 font-semibold hover:bg-[#007C4F] transition">
              <FaPlayCircle />
              Watch Trailer
            </button>

            <button className="flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 font-semibold backdrop-blur-sm hover:bg-white/10 transition">
              <FaRegBookmark />
              Add Watchlist
            </button>
          </div>
        </div>

        {/* Right: Movie Slider */}
        <div className="lg:col-span-7 min-w-0">
          <div className="relative">
            {/* Left Button */}
            {!isBeginning && (
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10
                      bg-[#222] p-3 rounded-full text-white"
              >
                <FaChevronLeft />
              </button>
            )}

            {/* Right Button */}
            {!isEnd && (
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10
                      bg-[#222] p-3 rounded-full text-white"
              >
                <FaChevronRight />
              </button>
            )}
            <Swiper
              // modules={[Navigation]}
              // navigation
              spaceBetween={16}
              slidesPerView={2}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 3 },
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                updateButtons(swiper);
              }}
              onSlideChange={updateButtons}
              onResize={updateButtons}
              className="featured-swiper"
            >
              {featuredMovies.map((item) => (
                <SwiperSlide key={item.id}>
                  <div
                    onClick={() => setActiveMovie(item)}
                    className={`cursor-pointer transition duration-300 rounded-xl ${
                      activeMovie?.id === item.id
                        ? "scale-100 opacity-100"
                        : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    <MovieCard featured={item} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;
