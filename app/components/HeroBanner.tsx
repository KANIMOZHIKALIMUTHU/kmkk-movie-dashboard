import Image from 'next/image';
import { Movie } from '@/types/movie';

export default function HeroBanner({ movie }: { movie: Movie }) {
  if (!movie.backdrop_path) return null;
  return (
    <section className="relative w-full h-[350px] md:h-[500px] mb-8">
      <Image
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute bottom-8 left-8 bg-black bg-opacity-60 p-6 rounded">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">{movie.title}</h2>
        <p className="text-white text-sm md:text-base line-clamp-3">{movie.overview}</p>
      </div>
    </section>
  );
}
