import { fetchPopular, fetchNowPlaying, fetchTopRated } from '@/lib/tmdb';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';

export default async function HomePage() {
  const [popular, nowPlaying, topRated] = await Promise.all([
    fetchPopular(),
    fetchNowPlaying(),
    fetchTopRated(),
  ]);

  return (
    <div>
      <HeroBanner movie={popular.results[0]} />
      <MovieRow movies={popular.results.slice(1, 11)} categoryTitle="Popular" />
      <MovieRow movies={nowPlaying.results.slice(0, 10)} categoryTitle="Now Playing" />
      <MovieRow movies={topRated.results.slice(0, 10)} categoryTitle="Top Rated" />
    </div>
  );
}
