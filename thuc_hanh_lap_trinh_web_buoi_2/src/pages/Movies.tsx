import { useState, useEffect } from "react";
import { Routes, Route, useParams } from "react-router-dom";
import {
  searchMovies,
  getMovieDetail,
  Movie,
  MovieDetail,
} from "../api/movieApi";
import MovieCard from "../components/MovieCard";
import MovieDetailComponent from "../components/MovieDetail";

const MovieList = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);

  const handleSearch = async () => {
    const result = await searchMovies(search);
    setMovies(result);
  };

  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      <button onClick={handleSearch}>Tìm</button>
      <ul>
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </ul>
    </div>
  );
};

const MovieDetailWrapper = () => {
  const { imdbID } = useParams<{ imdbID: string }>();
  const [detail, setDetail] = useState<MovieDetail | null>(null);

  useEffect(() => {
    if (imdbID) getMovieDetail(imdbID).then(setDetail);
  }, [imdbID]);

  if (!detail) return <p>Loading...</p>;
  return <MovieDetailComponent movie={detail} />;
};

const Movies = () => (
  <Routes>
    <Route path="/" element={<MovieList />} />
    <Route path="detail/:imdbID" element={<MovieDetailWrapper />} />
  </Routes>
);

export default Movies;
