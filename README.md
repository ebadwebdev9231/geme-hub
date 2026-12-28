# Game Hub

A responsive game discovery web application built with React, TypeScript, TanStack React Query, Zustand, Chakra UI, and the RAWG REST API.

**Live Demo:** https://game-hub-eight-blush.vercel.app

## Features

- Browse games with infinite scrolling and cached API queries via TanStack React Query
- Filter by genre and platform, sort results, and search by title using Zustand state management
- Dynamic game detail pages featuring descriptions, screenshots, and trailers (React Router)
- Dark/light theme support powered by Chakra UI

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **UI:** Chakra UI, Emotion, Framer Motion, React Icons
- **State & Data:** TanStack React Query, Zustand, Axios, React Router

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy .env.example to .env and add your RAWG API key from [rawg.io/apidocs](https://rawg.io/apidocs):
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_RAWG_API_KEY=your_rawg_api_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

> **Note for Vercel deployment:** Add VITE_RAWG_API_KEY under **Project Settings → Environment Variables** before merging this PR so production builds can access the RAWG API. Also note that Vite bundles VITE_* variables into client-side JS; for stricter key secrecy, proxy requests through a serverless function.
