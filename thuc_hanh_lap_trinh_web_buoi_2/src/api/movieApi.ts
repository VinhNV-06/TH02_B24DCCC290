import axios from "axios";

export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Poster: string;
}

export interface MovieDetail extends Movie {
  Plot: string;
  Director: string;
  Actors: string;
}

const API_KEY = "thewdb";

export const searchMovies = async (search: string): Promise<Movie[]> => {
  const res = await axios.get(`https://www.omdbapi.com/`, {
    params: { apikey: API_KEY, s: search },
  });
  return res.data.Search || [];
};

export const getMovieDetail = async (imdbID: string): Promise<MovieDetail> => {
  const res = await axios.get(`https://www.omdbapi.com/`, {
    params: { apikey: API_KEY, i: imdbID, plot: "full" },
  });
  return res.data;
};
