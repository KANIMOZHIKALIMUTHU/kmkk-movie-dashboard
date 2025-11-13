import { MovieResponse, MovieDetail } from '@/types/movie';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

export async function fetchPopular(): Promise<MovieResponse> {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch popular movies');
  return res.json();
}

export async function fetchNowPlaying(): Promise<MovieResponse> {
  const res = await fetch(`${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch now playing movies');
  return res.json();
}

export async function fetchTopRated(): Promise<MovieResponse> {
  const res = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch top rated movies');
  return res.json();
}

export async function fetchMovieDetail(id: string): Promise<MovieDetail> {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch movie detail');
  return res.json();
}
