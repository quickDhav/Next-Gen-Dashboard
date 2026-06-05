# Nexus - Next-Gen Learning Dashboard

A high-fidelity "Student Dashboard" prototype that fetches live data from Supabase. Built with a focus on "new edge" design, hardware-accelerated animations, zero layout shifts, and a buttery-smooth user experience.

## Features

- **Bento Grid Layout**: A dynamic grid containing responsive tiles.
- **Dark Mode Aesthetics**: Deep background tones (near-blacks and dark grays) accented by subtle, glowing gradients and abstract meshes.
- **Framer Motion Animations**: 
  - Staggered page load animations for Bento tiles.
  - Card hover states with spring physics and zero layout shifts.
  - Micro-interactions on sidebar navigation with `layoutId`.
- **Server Components (RSC)**: Securely fetches dynamic course data from a Supabase PostgreSQL database.
- **Suspense & Skeleton Loaders**: Implements `<Suspense>` boundaries to show skeleton loaders with a pulsing animation while data is being fetched.
- **Graceful Error Handling**: Fallbacks using Next.js `error.tsx` if the database connection fails.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Database/BaaS**: Supabase
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Setup Instructions

1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Create a Supabase project and run the SQL schema in `database.sql` to setup your `courses` table and seed data.
4. Copy `.env.example` to `.env.local` and add your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Run `npm run dev` to start the development server.

## Architectural Choices

- **Server/Client Component Split**: 
  - Data fetching is handled entirely on the server within `src/app/page.tsx` using Next.js Server Components. This keeps the database connection secure and removes the need for client-side API calls.
  - Interactive UI elements (like `Sidebar`, `HeroTile`, `CourseTile`, `ActivityTile`, and `BentoGrid`) are marked with `"use client"` because they rely heavily on Framer Motion hooks and state for animations. 
- **Animation Strategy**: To achieve zero layout shifts on hover, all hover animations rely on CSS `transform` (via Framer Motion's `scale`) and `opacity` for gradient glows. By avoiding properties like `padding` or `margin` changes on hover, the layout remains completely stable.
- **Tailwind v4 Integration**: Instead of the traditional `tailwind.config.ts`, this project uses the new Tailwind v4 approach with `@theme` directives directly in `globals.css` to define custom colors and custom utilities for the glassmorphism effects.
