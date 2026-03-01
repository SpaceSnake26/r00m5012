# Room 5012 🎹

A modern web app practice room for learning and creating music.

## Features
- **Notes Trainer**: Learn staff reading and keyboard mapping. Supports International and German naming systems.
- **Music Tools**: A built-in metronome (BPM 40-220) and a reference web-audio piano.
- **Journal**: A place to keep daily notes, ideas, or teacher comments.
- **Calendar**: Plan your practice sessions and view a simple monthly breakdown of your focuses.

## Tech Stack
- **Framework**: Next.js (App Router), React, TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State & Storage**: Zustand (persisted via `localStorage`)
- **Utilities**: `date-fns` for calendar math, `lucide-react` for icons

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Run the development server**:
   ```bash
   npm run dev
   ```
3. **Open the App**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Global Shortcuts
- `m`: Toggle Metronome globally across pages.
- `d`: Toggle Dark/Light mode theme.

## Customizing

### 1. Adjusting Note Naming Rules
- The translation rules are located in `src/lib/utils/notes.ts`.
- Look for the `formatNoteName` function if you need to add custom localizations or alternative flat/sharp mappings.

### 2. Difficulty Stages
- The stages logic exists in `src/lib/utils/notes.ts` under `getNotesForStage(stage: number)`.
- Currently, Stage 1 is Naturals, Stage 2 adds Sharps, Stage 3 adds Flats, and Stage 4 is everything mixed. You can modify these arrays to focus on specific scales (e.g., C Minor).

### 3. State & Persistence
- You can find the main Global State logic in `src/lib/store.ts`.
- It uses Zustand's `persist` middleware which automatically saves data to `localStorage`.
- In the future, this file is where you would hook in Supabase queries. Replace the simple array manipulations with async Supabase fetch/insert methods.

### 4. Styling & Theme
- The overall look and feel relies on `shadcn/ui` theme variables in `src/app/globals.css`.
- The interface components use standard React Server/Client split components found in `src/components/layout`.
