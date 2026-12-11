import { FaStar, FaPlay } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ just, movie, featured }) => {
  const navigate = useNavigate();
  return (
    <>
      {just && (
        <div className="group w-full cursor-pointer">
          <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-[#1c1c1c]">
            {/* Poster */}
            <img
              src={just.posterImage}
              alt={just.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Dark Gradient */}
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-black/30" />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#a3e635] text-black">
                <FaPlay className="ml-1" />
              </div>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 z-10 w-full p-3">
              {/* Season */}
              {just.seasonLabel && (
                <p className="mb-1 text-xs font-medium text-[#a3e635]">
                  {just.seasonLabel}
                </p>
              )}

              {/* Title */}
              <h3 className="mb-2 line-clamp-2 text-base font-bold text-white">
                {just.title}
              </h3>

              {/* Type / Genres / Rating */}
              <div className="flex items-center gap-1">
                {/* Rating */}
                <span className="flex items-center gap-1 rounded text-sm text-white">
                  <FaStar className="text-yellow-400" />
                  {just.rating}
                </span>
                <span className="text-gray-500">|</span>
                <span className="text-xs text-gray-500">{just.type}</span>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-gray-500 text-xs">
                  {just.genres?.join(" • ")}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {movie && (
        <div className="group min-w-0 cursor-pointer" onClick={() => navigate(`/${movie.type}/${movie.id}`)}>
          {/* Poster */}
          <div className="relative aspect-video overflow-hidden rounded-xl bg-[#1c1c1c]">
            <img
              src={movie.posterImage}
              alt={movie.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Title */}
          <h3 className="mt-2 truncate text-sm font-semibold text-white">
            {movie.title}
          </h3>

          {/* Rating and Genres */}
          <div className="mt-1 flex items-center gap-1 text-xs">
            <FaStar className="text-yellow-400" />

            <span className="text-white">{movie.rating}</span>

            <span className="text-gray-500">|</span>

            <div className="flex min-w-0 items-center gap-1 overflow-hidden">
              {movie.genres.map((genre, index) => (
                <span key={index} className="truncate text-gray-500">
                  {genre}
                  {index < movie.genres.length - 1 && " •"}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {featured && (
        <div className="group w-full cursor-pointer">
          <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-[#1c1c1c]">
            {/* Poster */}
            <img
              src={featured.posterImage}
              alt={featured.title}
              className="absolute inset-0 h-full w-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
            />

            {/* Dark Gradient */}
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-black/30" />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#a3e635] text-black">
                <FaPlay className="ml-1" />
              </div>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 z-10 w-full p-3">
              {/* Season */}
              {featured.seasonLabel && (
                <p className="mb-1 text-xs font-medium text-[#a3e635]">
                  {featured.seasonLabel}
                </p>
              )}

              {/* Title */}
              <h3 className="mb-2 line-clamp-2 text-base font-bold text-white">
                {featured.title}
              </h3>

              {/* Type / Genres / Rating */}
              <div className="flex items-center gap-1">
                {/* Rating */}
                <span className="flex items-center gap-1 rounded text-sm text-white">
                  <FaStar className="text-yellow-400" />
                  {featured.rating}
                </span>
                <span className="text-gray-500">|</span>

                <span className="text-gray-500 text-xs">
                  {featured.genres?.join(" • ")}
                </span>
                <span className="text-gray-500 text-xs">•</span>
                <span className="text-xs text-gray-500">{featured.type}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MovieCard;
