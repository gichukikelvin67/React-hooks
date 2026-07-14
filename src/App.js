import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import moviesData from './movies';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';
function App() {

  const [movies, setMovies] = useState(moviesData);

  const [titleFilter, setTitleFilter] = useState("");

  const [ratingFilter, setRatingFilter] = useState("");

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title
        .toLowerCase()
        .includes(titleFilter.toLowerCase()) &&
      movie.rating >= (ratingFilter || 0)
  );

  return (

    <div className="App">
       <h1 style={{ textAlign: "center" }}>
        🎬 Movie App
      </h1>

      <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
      />

      <AddMovie addMovie={addMovie} />

      <MovieList movies={filteredMovies} />


    </div>
  );
}

export default App;
