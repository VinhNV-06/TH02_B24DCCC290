import { MovieDetail } from "../api/movieApi";

const MovieDetailComponent = ({ movie }: { movie: MovieDetail }) => (
  <div>
    <h2>
      {movie.Title} ({movie.Year})
    </h2>
    <img src={movie.Poster} alt={movie.Title} width={200} />
    <p>{movie.Plot}</p>
    <p>Director: {movie.Director}</p>
    <p>Actors: {movie.Actors}</p>
  </div>
);

export default MovieDetailComponent;
