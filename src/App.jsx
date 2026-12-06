import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/layout/Navbar";
import About from "./pages/About";
import { heroMovies, platforms, movieCards, popularWeekMovies, featuredMovies, awardsMovies, smallMovieCards } from "./data/mockData";
import Footer from "./components/layout/Footer";

function App() {
  // const [count, setCount] = useState(0)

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
              // justRelease={movieCards.justRelease}
              // movies={movieCards.movies}
              // series={movieCards.series}
              // koreanSeries={movieCards.koreanSeries}
            />
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
