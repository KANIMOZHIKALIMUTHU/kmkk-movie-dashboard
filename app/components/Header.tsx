'use client';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-gray-900 text-white fixed top-0 w-full z-10 shadow">
      <Link href="/" className="text-2xl font-bold tracking-tight">
        StoryBit
      </Link>
      <nav className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link> {/* Added About link */}
      </nav>
    </header>
  );
}
