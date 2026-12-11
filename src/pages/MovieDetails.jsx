import React from 'react'
import { useParams } from 'react-router-dom';
import DetailHero from '../components/detail/DetailHero';
import StoryLine from '../components/detail/StoryLine';
import TopCast from '../components/detail/TopCast';
import ContentTabs from '../components/detail/ContentTabs';
import EpisodeList from '../components/detail/EpisodeList';
import SimilarMovies from '../components/detail/SimilarMovies';

const MovieDetails = ({ movieDetails, movieCards }) => {
     const { type, id } = useParams();

  const movie = movieDetails.find(
    (item) => item.id === Number(id) && item.type === type
  );
  return (
    <div className="container mx-auto py-8">
      <DetailHero movie={movie} />
      <StoryLine storyline={movie.storyline} />
      <TopCast cast={movie.cast} />
      <ContentTabs type={type}/>
      <SimilarMovies similar={movie.similarMovieIds} movie={movieCards}/>
    </div>
  )
}

export default MovieDetails