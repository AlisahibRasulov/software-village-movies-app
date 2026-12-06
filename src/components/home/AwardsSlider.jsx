import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaPlayCircle, FaRegBookmark, FaStar } from "react-icons/fa";

import "swiper/css";

const AwardsSection = ({ awardsMovies = [] }) => {
  const swiperRef = useRef(null);
  const formatTime = (mins) =>
    mins ? `${Math.floor(mins / 60)}h ${mins % 60}m` : "";

  return (
    <div className="w-full max-w-225 py-8 px-6 md:px-16 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-white">Movies On Awards</h2>

        <div className="flex gap-3">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="bg-[#222] p-3 rounded-full text-white"
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="bg-[#222] p-3 rounded-full text-white"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Slider */}
      <Swiper
        slidesPerView={1}
        spaceBetween={0}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {awardsMovies.map((movie) => (
          <SwiperSlide key={movie.id} className="w-full! shrink-0">
            <div className="w-full relative">
              <img src={movie.platformLogo} alt={movie.platformName} className="absolute top-30 left-20 w-20 md:w-28 object-contain z-10"/>
              {/* Banner */}
              <img
                src={movie.backdropImage}
                alt={movie.title}
                className="w-full h-62.5 md:h-75 object-cover rounded-lg"
              />

              {/* Content */}
              <div className="mt-6">
                <span className="inline-block border border-[#333] rounded-full px-4 py-2 text-sm text-white">
                  {movie.label}
                </span>

                <h1 className="text-4xl font-bold text-white mt-4">
                  {movie.title}
                </h1>

                {/* Info */}
                <div className="flex flex-wrap items-center gap-1 text-sm text-gray-400 mt-3">
                  <FaStar className="text-yellow-400" />

                  <span>{movie.rating}</span>
                  <span>|</span>
                  <span>{formatTime(movie.durationMinutes)}</span>
                  <span>•</span>
                  <span>{movie.releaseYear}</span>
                  <span>•</span>
                  <span className="text-gray-400 text-sm">
                    {movie.genres?.join(" • ")}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm mt-3 line-clamp-4">
                  {movie.description}
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-6">
                  <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg">
                    <FaPlayCircle />
                    Play Now
                  </button>

                  <button className="flex items-center gap-2 border border-gray-500 text-white px-6 py-3 rounded-lg">
                    <FaRegBookmark />
                    Add Watchlist
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default AwardsSection;
