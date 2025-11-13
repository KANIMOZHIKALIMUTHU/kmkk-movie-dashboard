import { fetchMovieDetail } from '@/lib/tmdb';
import Image from 'next/image';

// The type for params must match what Next.js expects
type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function MovieDetailPage({ params }: PageProps) {
  // Await params as it is a Promise in Next.js 16+
  const { id } = await params;

  const movie = await fetchMovieDetail(id);

  return (
    <section className="flex flex-col md:flex-row gap-8 py-10">
      {movie.poster_path && (
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          width={300}
          height={450}
          className="rounded"
          priority
        />
      )}
      <div>
        <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
        <p className="mb-4 text-gray-100">{movie.overview}</p>
        <div className="mb-2">
          <span className="font-semibold">Release Date:</span> {movie.release_date}
        </div>
        <div className="mb-2">
          <span className="font-semibold">Rating:</span> {movie.vote_average}
        </div>
        <div>
          <span className="font-semibold">Genres:</span>{' '}
          {movie.genres ? movie.genres.map((g: { id: number; name: string }) => g.name).join(', ') : 'N/A'}
        </div>
      </div>
    </section>
  );
}
