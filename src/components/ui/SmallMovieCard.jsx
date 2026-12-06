import React from 'react'
import { FaStar } from 'react-icons/fa'
import { IoMdFilm } from 'react-icons/io'

const SmallMovieCard = ({movie}) => {
  return (
    // <div>
   <div className="flex items-center gap-4 rounded-lg p-3">
            {/* <h2 className="text-6xl font-bold text-white">{movie.rank}</h2> */}
              {/* Poster */}
              <img
                className="h-24 w-20 shrink-0 rounded-md object-cover"
                src={movie.posterImage}
                alt={movie.title}
              />

              {/* Movie Info */}
              <div className="flex min-w-0 flex-col gap-2">
                <span className="flex h-6 w-10 items-center justify-center rounded-lg border border-gray-300 text-[10px] font-bold text-gray-400">
                  {movie.ageRating}
                </span>

                <h3 className="text-sm font-semibold text-white">
                  {movie.title}
                </h3>

                {/* Genres */}
                <div className="flex flex-wrap items-center gap-1">
                  <IoMdFilm className="text-gray-500" />
                     <span className="text-gray-500 text-sm">
                    {movie.genres?.join(" • ")}
                  </span>
                </div>

                {/* Rating / Type */}
                <div className="flex items-center gap-1">
                  <span className="flex items-center gap-1 text-xs text-gray-300">
                    <FaStar className="text-yellow-400" />
                    {movie.rating}
                  </span>

                  <span className="text-sm text-gray-500">|</span>

                  <span className="text-xs text-gray-500">{movie.type}</span>
                </div>
              </div>
            </div>
    // </div>
  )
}

export default SmallMovieCard