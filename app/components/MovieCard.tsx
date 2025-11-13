// app/components/MovieCard.tsx
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Movie } from '@/types/movie';

export default function MovieCard({ movie }: { movie: Movie }) {
  if (!movie.poster_path) return null;
  return (
    <Link href={`/movie/${movie.id}`} className="min-w-[150px] block hover:scale-105 transition">
      <Image
        src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
        alt={movie.title}
        width={150}
        height={225}
        className="rounded shadow-lg"
      />
      <div className="mt-2 text-center text-sm font-medium text-white">{movie.title}</div>
    </Link>
  );
}
