// import { Navigate, Route, Routes, useParams } from "react-router-dom";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Navbar from "./components/layout/Navbar";
// import Footer from "./components/layout/Footer";
// import MovieDetails from "./pages/MovieDetails";
// import EpisodeList from "./components/detail/EpisodeList";

// import {
//   heroMovies,
//   platforms,
//   movieCards,
//   popularWeekMovies,
//   featuredMovies,
//   awardsMovies,
//   smallMovieCards,
//   movieDetails,
// } from "./data/mockData";

// function DefaultDetailTabs() {
//   const { type } = useParams();

//   return <Navigate to={type === "Series" ? "episodes" : "universe"} replace />;
// }
// function App() {
//   return (
//     <div className="relative">
//       <Navbar />

//       <Routes>
//         <Route
//           path="/"
//           element={
//             <Home
//               heroMovies={heroMovies}
//               platforms={platforms}
//               movieCards={movieCards}
//               popularWeekMovies={popularWeekMovies}
//               featuredMovies={featuredMovies}
//               awardsMovies={awardsMovies}
//               smallMovieCards={smallMovieCards}
//             />
//           }
//         />

//         <Route path="/about" element={<About />} />

//         <Route
//           path="/:type/:id"
//           element={<MovieDetails movieDetails={movieDetails} />}
//         >
//           <Route index element={<DefaultDetailTabs />} />

//            <Route
//             path="episodes"
//             element={<EpisodeList episodes={movieDetails?.episodes} />}
//           />
//           <Route path="universe" element={<div>Universe Content</div>} />
//           <Route path="similar" element={<div>Similar Movies</div>} />
//           <Route path="reviews" element={<div>Reviews Content</div>} />
//         </Route>
//       </Routes>

//       <Footer />
//     </div>
//   );
// }

// export default App;

import { Navigate, Route, Routes, useParams } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import MovieDetails from "./pages/MovieDetails";
import EpisodeList from "./components/detail/EpisodeList";

import {
  heroMovies,
  platforms,
  movieCards,
  popularWeekMovies,
  featuredMovies,
  awardsMovies,
  smallMovieCards,
  movieDetails,
} from "./data/mockData";

function DefaultDetailTabs() {
  const { type } = useParams();

  return <Navigate to={type === "Series" ? "episodes" : "universe"} replace />;
}

// URL-dəki id-yə görə uyğun serialı tapıb onun .episod massivini ötürür
function EpisodesWrapper() {
  const { id } = useParams();
  const currentSeries = movieDetails.find((item) => item.id === Number(id));

  return <EpisodeList episodes={currentSeries?.episodes || []} />;
}

function App() {
  return (
    <div className="relative">
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              heroMovies={heroMovies}
              platforms={platforms}
              movieCards={movieCards}
              popularWeekMovies={popularWeekMovies}
              featuredMovies={featuredMovies}
              awardsMovies={awardsMovies}
              smallMovieCards={smallMovieCards}
            />
          }
        />

        <Route path="/about" element={<About />} />

        <Route
          path="/:type/:id"
          element={<MovieDetails movieDetails={movieDetails} movieCards={movieCards} />}
        >
          <Route index element={<DefaultDetailTabs />} />

          <Route path="episodes" element={<EpisodesWrapper />} />
          <Route path="universe" element={<div>Universe Content</div>} />
          <Route path="similar" element={<div>Similar Movies</div>} />
          <Route path="reviews" element={<div>Reviews Content</div>} />
        </Route>
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
