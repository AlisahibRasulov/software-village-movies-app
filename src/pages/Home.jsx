import React from "react";
import HeroBanner from "../components/home/HeroBanner";
import PlatformRow from "../components/home/PlatformRow";
import JustRelease from "../components/home/JustRelease";
import PopularOfWeek from "../components/home/PopularOfWeek";
import MovieSection from "../components/home/MovieSection";
import FeaturedSection from "../components/home/FeaturedSection";
import AwardsSlider from "../components/home/AwardsSlider";
import FastLiveColumn from "../components/home/FastLiveColumn";

const Home = ({
  heroMovies,
  platforms,
  movieCards,
  popularWeekMovies,
  featuredMovies,
  awardsMovies,
  smallMovieCards,
}) => {
  return (
    <div className="w-full">
      <HeroBanner heroMovies={heroMovies} />
      <PlatformRow platforms={platforms} />
      <JustRelease justRelease={movieCards.justRelease} />
      <PopularOfWeek popularWeekMovies={popularWeekMovies} />
      <FeaturedSection featuredMovies={featuredMovies} />
      <MovieSection movies={movieCards.movies} />
      <MovieSection series={movieCards.series} />
      <MovieSection koreanSeries={movieCards.koreanSeries} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-6 md:px-16">
        <div className="lg:col-span-6">
          <AwardsSlider awardsMovies={awardsMovies} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-6 gap-4">
          <FastLiveColumn fastMovies={smallMovieCards.fastMovies} />
          <FastLiveColumn liveMovies={smallMovieCards.liveMovies} />
        </div>
      </div>
    </div>
  );
};

export default Home;
