import { Movie } from "../api/movieApi";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }: { movie: Movie }) => (
  <li>
    <Link to={`/movies/detail/${movie.imdbID}`}>
      {movie.Title} ({movie.Year})
    </Link>
  </li>
);

export default MovieCard;
