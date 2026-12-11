import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
// import 'swiper/css/pagination';
import "swiper/css/navigation";

import { Keyboard, Navigation } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
const TopCast = ({ cast }) => {
  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

   const updateButtons = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };
  return (
    <div className="w-full py-8 px-6 md:px-16">
      <h2 className="text-2xl font-bold mb-4">Top Cast</h2>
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
          slidesPerView={6}
          spaceBetween={10}
          keyboard={{
            enabled: true,
          }}
          navigation={true}
          modules={[Keyboard]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateButtons(swiper)
          }}
          onSlideChange={updateButtons}
          onResize={updateButtons}

          className="mySwiper"
        >
          {cast.map((actor) => (
            <SwiperSlide key={actor.id} className="py-4 px-2 rounded-lg">
              <div className="flex justify-evenly">
                <img
                  src={actor.photo}
                  alt={actor.actorName}
                  className="rounded-full w-20 h-20 object-cover"
                />
                <div className="flex flex-col justify-center items-center">
                  <p className="text-white text-lg font-semibold">
                    {actor.actorName}
                  </p>
                  <span className="text-gray-400 text-sm">
                    {actor.characterName}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default TopCast;
