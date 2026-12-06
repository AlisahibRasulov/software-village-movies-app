import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { FaPlayCircle, FaRegBookmark } from "react-icons/fa";

const HeroBanner = ({ heroMovies }) => {
  const formatTime = (mins) => `${Math.floor(mins / 60)}h ${mins % 60}m`;
  return (
    <div className="relative w-full overflow-hidden">
      <Swiper
        style={{
          "--swiper-pagination-color": "#fff",
        }}
        spaceBetween={0}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="w-full h-112.5 md:h-150
    [&_.swiper-pagination]:hidden
    sm:[&_.swiper-pagination]:block
    sm:[&_.swiper-pagination]:left-auto!
    sm:[&_.swiper-pagination]:right-16!
    sm:[&_.swiper-pagination]:top-auto!
    sm:[&_.swiper-pagination]:bottom-24!
    sm:[&_.swiper-pagination]:w-auto!
    [&_.swiper-pagination-bullet]:bg-gray-500!
    [&_.swiper-pagination-bullet]:opacity-100!
    [&_.swiper-pagination-bullet-active]:bg-white!"
      >
        {heroMovies?.map((hero, index) => (
          <SwiperSlide
            key={hero.id || index}
            className="relative w-full h-full"
          >
            {/* Arxa fon poster şəkli */}
            <img
              src={hero.backdropImage}
              alt={hero.title || "Hero Banner"}
              className="w-full h-full object-cover object-center [mask:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.65)_30%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.12)_75%,rgba(0,0,0,0.02)_90%,transparent_100%)]"
            />

            {/* Şəklin üzərindəki yazılar və düymələr */}
            <div className="absolute inset-0 z-10 flex flex-col justify-end pb-14 md:pb-24 px-6 md:px-16">
              <div className="max-w-2xl flex flex-col gap-5 text-white">
                <div className="mb-3">
                  <span className="py-2 px-4 rounded-2xl bg-bg-main leading-5">
                    {hero.type}
                  </span>
                </div>
                {/* Filmin Başlığı */}
                <h1 className="text-xl md:text-4xl font-bold mb-4 drop-shadow-lg">
                  {hero.title}
                </h1>
                {/* Kateqoriya / İl / Reytinq */}
                <div className="flex items-center gap-1 text-sm md:text-base text-gray-400 mb-3">
                  <span className="flex items-center">
                    {formatTime(hero.durationMinutes)}
                  </span>
                  <span className="">•</span>
                  <span className="flex items-center">{hero.releaseYear}</span>
                  <span className="">•</span>
                      <span className="text-gray-400 text-sm">
                    {hero.genres?.join(" • ")}
                  </span>
                </div>


                {/* Qısa Məzmun (Təsvir) */}
                {hero.description && (
                  <p className="text-sm md:text-lg text-gray-200 line-clamp-3 mb-6 drop-shadow">
                    {hero.description}
                  </p>
                )}

                {/* Düymələr */}
                <div className="flex flex-col sm:flex-row items-stats sm:items-center gap-3 sm:gap-4">
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-[#00925D] hover:bg-[#007C4F] text-white font-semibold rounded-lg transition cursor-pointer">
                    <FaPlayCircle />
                    Watch Trailer
                  </button>
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 py-3 border bg-transparent hover:bg-black/20 backdrop-blur-sm text-white font-semibold rounded-lg transition cursor-pointer">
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

export default HeroBanner;


// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/pagination";
// import { Pagination } from "swiper/modules";
// import { FaPlayCircle, FaRegBookmark } from "react-icons/fa";

// const HeroBanner = ({ heroMovies }) => {
//   const formatTime = (mins) => `${Math.floor(mins / 60)}h ${mins % 60}m`;
//   return (
//     <div className="relative w-full overflow-hidden">
//       <Swiper
//         style={{
//           "--swiper-pagination-color": "#fff",
//         }}
//         spaceBetween={0}
//         pagination={{
//           clickable: true,
//         }}
//         modules={[Pagination]}
//         className="w-full h-112.5 md:h-150 
//         [&_.swiper-pagination]:left-auto!
//         [&_.swiper-pagination]:right-16!
//         [&_.swiper-pagination]:top-auto!
//         [&_.swiper-pagination]:bottom-24!
//         [&_.swiper-pagination]:w-auto!
//       [&_.swiper-pagination-bullet]:bg-gray-500!
//         [&_.swiper-pagination-bullet]:opacity-100!
//       [&_.swiper-pagination-bullet-active]:bg-white!"
//       >
//         {heroMovies?.map((hero, index) => (
//           <SwiperSlide
//             key={hero.id || index}
//             className="relative w-full h-full"
//           >
//             {/* Arxa fon poster şəkli */}
//             <img
//               src={hero.backdropImage}
//               alt={hero.title || "Hero Banner"}
//               className="w-full h-full object-cover object-center [mask:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.65)_30%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.12)_75%,rgba(0,0,0,0.02)_90%,transparent_100%)]"
//             />

//             {/* Şəklin üzərindəki yazılar və düymələr */}
//             <div className="absolute inset-0 z-10 flex flex-col justify-end pb-14 md:pb-24 px-6 md:px-16">
//               <div className="max-w-2xl flex flex-col gap-5 text-white">
//                 <div className="mb-3">
//                   <span className="py-2 px-4 rounded-2xl bg-bg-main leading-5">
//                     {hero.type}
//                   </span>
//                 </div>
//                 {/* Filmin Başlığı */}
//                 <h1 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg">
//                   {hero.title}
//                 </h1>
//                 {/* Kateqoriya / İl / Reytinq */}
//                 <div className="flex items-center gap-1 text-sm md:text-base text-gray-400 mb-3">
//                   <span className="flex items-center">
//                     {formatTime(hero.durationMinutes)}
//                   </span>
//                   <span className="">•</span>
//                   <span className="flex items-center">{hero.releaseYear}</span>
//                   <span className="">•</span>
//                       <span className="text-gray-400 text-sm">
//                     {hero.genres?.join(" • ")}
//                   </span>
//                 </div>


//                 {/* Qısa Məzmun (Təsvir) */}
//                 {hero.description && (
//                   <p className="text-sm md:text-lg text-gray-200 line-clamp-3 mb-6 drop-shadow">
//                     {hero.description}
//                   </p>
//                 )}

//           <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
//   <button className="flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-[#00925D] text-white font-semibold rounded-lg w-full sm:w-auto">
//     <FaPlayCircle />
//     Watch Trailer
//   </button>

//   <button className="flex items-center justify-center gap-2 px-4 sm:px-6 py-3 border border-white/50 text-white font-semibold rounded-lg w-full sm:w-auto">
//     <FaRegBookmark />
//     Add Watchlist
//   </button>
// </div>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default HeroBanner;

// burdada 3 olcude responsivlik verTo make the `HeroBanner` component responsive at three different breakpoints, you can use Tailwind CSS's responsive utility classes. Below is an updated version of the `HeroBanner` component that includes responsive design for small, medium, and large <screens className=""></screens>