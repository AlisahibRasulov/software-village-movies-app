import { useRef } from "react";
import SmallMovieCard from "../ui/SmallMovieCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Grid } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const FastLiveColumn = ({ fastMovies, liveMovies }) => {
  const swiperRef = useRef(null);
  const data = fastMovies || liveMovies;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-white">
          {fastMovies ? "Fast" : "Live"}
        </h2>
        <div className="flex gap-3">
          <button onClick={()=>swiperRef.current?.slidePrev()} className="bg-[#222] p-3 rounded-full text-white">
            <FaChevronLeft />
          </button>
          <button onClick={()=>swiperRef.current?.slideNext()} className="bg-[#222] p-3 rounded-full text-white">
            <FaChevronRight />
          </button>
        </div>
      </div>
      <Swiper
        // modules={[Navigation, Grid]}
         modules={[Grid]}
        // navigation
        direction="horizontal"
        slidesPerView={1}
        slidesPerGroup={1}
        grid={{
          rows: 4,
          fill: "column",
        }}
        spaceBetween={16}
        onSwiper={(swiper)=>{swiperRef.current = swiper}}
        style={{
          height: "500px",
        }}
      >
        {data?.map((movie) => (
          <SwiperSlide key={movie.id}>
            <SmallMovieCard movie={movie} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FastLiveColumn;
