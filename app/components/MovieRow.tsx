'use client';
import MovieCard from '././MovieCard';
import { Movie } from '@/types/movie';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  return (
    <section className="mb-10">
      <h3 className="mb-4 text-xl font-semibold">{categoryTitle}</h3>
      <div className="flex gap-4 overflow-x-auto py-2">
        {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
      </div>
    </section>
  );
}
