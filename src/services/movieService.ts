import axios from "axios";
import type { Movie } from "../types/movie";

export interface MoviesResponse {
  results: Movie[];
  total_pages: number;
  total_results: number;
  page: number;
}

async function getMovie(
  searchQuery: string,
  page: number,
): Promise<MoviesResponse> {
  if (!searchQuery.trim()) {
    return { results: [], total_pages: 0, total_results: 0, page: 1 };
  }

  const { data } = await axios.get<MoviesResponse>(
    `https://api.themoviedb.org/3/search/movie`,
    {
      params: {
        query: searchQuery,
        page,
      },
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    },
  );
  return data;
}

export default getMovie;
