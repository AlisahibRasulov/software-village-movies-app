import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import "swiper/css/navigation"; // Sağ-sol oxların görünməsi üçün vacibdir

const PlatformRow = ({ platforms }) => {
  const swiperRef = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const updateButtons = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <div className="w-full py-8">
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
          spaceBetween={24}
          loop={true}
          navigation={true}
          // modules={[Navigation, Autoplay]}
          modules={[Autoplay]}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateButtons(swiper);
          }}
          onSlideChange={updateButtons}
          onResize={updateButtons}
          className="w-full"
        >
          {platforms.map((logo) => (
            <SwiperSlide
              key={logo.id}
              className="flex! items-center justify-center h-24"
            >
              {/* w-36 (144px) və h-20 (80px) sabit qara kart */}
              <div className="bg-black border border-neutral-800 rounded-xl w-36 h-20 p-3 flex items-center justify-center overflow-hidden transition-all duration-300 hover:border-neutral-600 hover:bg-neutral-950">
                <img
                  src={logo.logoUrl}
                  alt={logo.alt || "Platform logo"}
                  className="w-full object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PlatformRow;
