# StoryBit Streaming Dashboard
A simplified Netflix/Hulu-style dashboard built with Next.js 14+, TypeScript, and Tailwind CSS. Displays a hero banner, horizontally scrollable movie rows, and detail pages for each movie using the TMDB API.

## Features
1. Responsive homepage with hero banner and multiple horizontal movie categories

2. Dynamic detail pages for individual movies

3. About page included (/about)

4. Optimized image loading with Next.js <Image />

5. Server components for data fetching

6. Tailwind CSS for rapid UI

7. TypeScript for type safety

8. Deployed on Vercel

## Installation

git clone https://github.com/KANIMOZHIKALIMUTHU/kmkk-movie-dashboard
cd movie-dashboard
npm install

## Production Build

npm run build
npm start

## Project Structure

movie-dashboard/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx                  # Homepage
│  ├─ about/
│  │   └─ page.tsx              # About page
│  ├─ movie/
│  │   └─ [id]/
│  │        └─ page.tsx         # Movie detail
│  └─ components/
│      ├─ Header.tsx
│      ├─ HeroBanner.tsx
│      ├─ MovieCard.tsx
│      └─ MovieRow.tsx
├─ lib/
│  └─ tmdb.ts                    # API helpers
├─ types/
│  └─ movie.ts                   # TypeScript types
├─ public/
│  └─ favicon.ico
├─ .env.local
├─ next.config.js
├─ tailwind.config.js
├─ README.md
└─ AI_Report.md

## Deployment
1. Push code to your GitHub repository

2. Import project into Vercel

3. Set your TMDB_API_KEY as an environment variable in Vercel Project Settings

4. Deploy

## About
Visit /about for project details and team information.

## AI Usage Report
See AI_Report.md for details on AI-based coding tools and automation used in development.