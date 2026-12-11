import React from "react";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "swiper/css";
import EpisodeCard from "./EpisodeCard";

const EpisodeList = ({ episodes }) => {
  console.log(episodes);
console.log(episodes?.length);
  const swiperRef = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateButtons = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };
  return (
    <div className="w-full py-8 px-6 md:px-16">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
        1-{episodes?.length} episodes
      </h2>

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
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 4.5,
              spaceBetween: 24,
            },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateButtons(swiper);
          }}
          onSlideChange={updateButtons}
          onResize={updateButtons}
          className="w-full"
        >
          {episodes?.map((movie, index) => (
            <SwiperSlide key={movie.id || index}>
              <EpisodeCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default EpisodeList;
