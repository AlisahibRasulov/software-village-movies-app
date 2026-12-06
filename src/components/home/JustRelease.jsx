import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
import "swiper/css";
// import "swiper/css/navigation";

import MovieCard from "../ui/MovieCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const JustRelease = ({ justRelease = [] }) => {
  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const updateButtons = (swiper)=>{
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  }
  return (
    <div className="w-full py-8 px-6 md:px-16">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
        Just Release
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
        // modules={[Navigation]}
        // navigation={true}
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
            slidesPerView: 4,
            spaceBetween: 24,
          },
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updateButtons(swiper);
        }}
        onSlideChange={updateButtons}
        onReSize={updateButtons}
        
        className="w-full"
      >
        {justRelease.map((item, index) => (
          <SwiperSlide key={item.id || index}>
            <MovieCard just={item} />
          </SwiperSlide>
        ))}
      </Swiper>
      </div>

    </div>
  );
};

export default JustRelease;
