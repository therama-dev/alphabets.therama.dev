# Happy Letters (`alphabets.therama.dev`)

An interactive educational web application designed to help children learn the English alphabet (`A`–`Z`) and numbers (`0`–`9`) through physical or on-screen typing, letter animations, sound effects, Web Speech pronunciation, and word-image pairings.

Live site: [https://alphabets.therama.dev](https://alphabets.therama.dev)

## Features

- **Interactive Virtual & Physical Keyboard**: Supports pressing keys on a physical keyboard (`A`–`Z`, `0`–`9`) or tapping keys on the on-screen keyboard (`src/components/Keyboard.tsx`).
- **Animated Letter & Word Display**: Side-by-side animated letter display (`src/components/AnimatedLetter.tsx`) and matching word/image card (`src/components/ImageDisplay.tsx`).
- **Word Cycling & Static Mode**: Each letter cycles through up to 10 curated words (`A`–`Z`), with an optional static-word toggle via `WordSelectionContext`.
- **Voice Pronunciation & Sound Effects**: Uses the browser's `SpeechSynthesis` API with configurable male and female voice profiles (`src/components/VoiceSelector.tsx`), paired with pooled audio pop effects and a Web Audio API fallback.
- **Configurable Image Sources**: Supports local fallback assets (`/assets/images/<CHAR>.jpg`, 259 image files in `public/images/`) as well as dynamic lookups via `https://api.therama.dev/functions/v1/random-word-image` across providers (`local`, `openverse`, `lorem_picsum`, `pixabay`, `pexels`).
- **Light & Dark Theme**: System-aware light/dark mode toggle (`src/pages/Index.tsx`).
- **Dev Placeholder Route**: Development-only `/image-placeholders` route (`src/pages/ImagePlaceholders.tsx`) for generating placeholder assets.

## Tech Stack

- **Framework**: React 19 (`react`, `react-dom` `^19.2.4`)
- **Build Tool**: Vite 7 (`vite` `^7.3.1`, `@vitejs/plugin-react-swc`)
- **Language**: TypeScript (`^5.9.3`)
- **Styling & UI**: Tailwind CSS (`^3.4.17`), `tailwindcss-animate`, shadcn/ui (Radix UI primitives), `lucide-react`, `sonner`
- **Routing & State**: React Router DOM (`^7.13.0`), TanStack Query (`^5.90.20`), React Hook Form + Zod (`^4.3.6`)
- **Analytics & SEO**: `react-ga4`, `react-helmet`
- **Backend Data & Scripts**: Read-only reference API at `https://apps-api.therama.dev` (`src/lib/staticApi.ts`, configurable via `VITE_APPS_API_URL`), dynamic image endpoint at `https://api.therama.dev/functions/v1/random-word-image`, and Appwrite migration scripts (`scripts/migrations/`).

## Getting Started

### Prerequisites

- Node.js (with `npm` or `bun`)

### Local Development

```bash
# Install dependencies
npm install

# Start the Vite dev server
npm run dev
```

### Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production
- `npm run build:dev` — Build in development mode
- `npm run lint` — Run ESLint across the repository
- `npm run preview` — Preview the production build locally

## Project Structure

```text
├── public/                 # Static assets, sounds, and local word images
├── scripts/migrations/     # Appwrite database migration scripts and schema docs
└── src/
    ├── components/         # TypingGame, Keyboard, AnimatedLetter, ImageDisplay, SettingsMenu, ui/
    ├── contexts/           # WordSelectionContext
    ├── hooks/              # Custom hooks (use-mobile, use-toast)
    ├── lib/                # staticApi client and utility helpers
    ├── pages/              # Index, ImagePlaceholders (dev-only), NotFound
    └── services/           # appSettingsService, imageSourceService, letterWordsService, voiceSettingsService
```

## License

MIT (see `package.json`).
