import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";

import "swiper/css";
// import "swiper/css/navigation";

import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import SmallMovieCard from "../ui/SmallMovieCard";

const PopularOfWeek = ({ popularWeekMovies }) => {
  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateButtons = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };
  return (
    <div className="w-full py-8 px-6 md:px-16 ">
      <h2 className="mb-4 text-xl font-bold text-white">Popular of the Week</h2>
      <div className="relative">
        {/* Left Button */}
        {!isBeginning && (
          <button onClick={() => swiperRef.current?.slidePrev()} className="absolute left-0 top-1/2 -translate-y-1/2 z-10
            bg-[#222] p-3 rounded-full text-white">
            <FaChevronLeft />
          </button>
        )}
        {/* Right Button */}
        {!isEnd && (
          <button onClick={() => swiperRef.current?.slideNext()} className="absolute right-0 top-1/2 -translate-y-1/2 z-10
            bg-[#222] p-3 rounded-full text-white">
            <FaChevronRight />
          </button>
        )}
        <Swiper
          slidesPerView={1}
          spaceBetween={16}
          // navigation
          // modules={[Navigation]}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateButtons(swiper);
          }}
          onSlideChange={updateButtons}
          onResize={updateButtons}
        >
          {popularWeekMovies.map((movie) => (
            <SwiperSlide key={movie.id}>
              <div className="flex items-center gap-2">
                <span className="text-6xl font-bold text-white">
                  {movie.rank}
                </span>
                <SmallMovieCard movie={movie} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PopularOfWeek;
