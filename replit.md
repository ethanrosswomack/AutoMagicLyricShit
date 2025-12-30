# Hawk Eye The Rapper - Official Website

## Overview
This is the official website for Hawk Eye The Rapper, a conscious hip-hop artist. The site features a dark theme with golden yellow (#ffc107) branding, music streaming with lyrics, and a merchandise store.

## Project Structure
```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   └── Layout.tsx  # Main layout with nav and footer
│   │   ├── pages/          # Page components
│   │   │   ├── Home.tsx    # Landing page with hero and featured content
│   │   │   ├── Music.tsx   # Discography with album/track browser
│   │   │   ├── Store.tsx   # Merchandise store
│   │   │   └── About.tsx   # Artist biography
│   │   ├── lib/            # Utilities (queryClient)
│   │   ├── App.tsx         # Main app with routing and player context
│   │   ├── main.tsx        # Entry point
│   │   └── index.css       # Global styles with Tailwind
│   └── index.html
├── server/                 # Express backend
│   ├── index.ts            # Server entry point
│   ├── routes.ts           # API routes
│   └── storage.ts          # In-memory data storage
├── shared/                 # Shared types/schemas
│   └── schema.ts           # Data models (albums, tracks, merch)
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS config
└── package.json
```

## Tech Stack
- **Frontend**: React 18, Vite, TypeScript
- **Styling**: TailwindCSS with custom dark theme
- **Routing**: Wouter (lightweight router)
- **Data Fetching**: TanStack Query
- **Audio Player**: react-h5-audio-player
- **Backend**: Express.js with in-memory storage
- **Icons**: React Icons (Font Awesome)

## Key Features
1. **Music Player**: Global audio player with album artwork, accessible across all pages
2. **Discography**: Browse 4 albums (Full Disclosure, Behold A Pale Horse, MILABs, Shadow Banned)
3. **Lyrics Display**: Expandable lyrics view for each track
4. **Merchandise Store**: 6 products with R2-hosted images, category filtering
5. **Responsive Design**: Mobile-friendly layout

## Running the Project
```bash
npm run dev
```
The website runs on port 5000.

## Album Data
- Full Disclosure (2020) - 15 tracks - Dedicated to Max Spiers
- Behold A Pale Horse (2021) - 11 tracks - Dedicated to William Cooper
- MILABs (2022) - 13 tracks - Dedicated to Dr. Karla Turner
- Shadow Banned (2024) - 13 tracks - Dedicated to The Silenced

## Asset URLs
**Music Assets** (audio & album covers):
- Base: `https://assets.omniversalmedia.vip/_imports`
- Audio: `ACTUAL_MUSIC/audio/{SKU}/{filename}.mp3`
- Album covers: `ACTUAL_IMAGES/images/covers/{SKU}/album_art.png`

**Merchandise Images** (unchanged):
- `https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/`

## User Preferences
- Dark theme with golden yellow (#ffc107) accent color
- Professional, clean design
- #Reincarnated2Resist branding

## Recent Changes
- December 2024: Initial website build with React/Vite
- Added global music player with react-h5-audio-player
- Integrated merchandise catalog with R2 images
- Set up in-memory storage for albums, tracks, and merch
- December 25, 2024: Integrated lyrics from exported markdown files for MILABs and Behold A Pale Horse
- December 25, 2024: Updated music assets to use assets.omniversalmedia.vip bucket
