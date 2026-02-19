# Velmora Estates

A frontend-only architectural art installation built with React + Vite.
The experience is designed as a slow editorial journey through curated residences.

## Experience Direction

- Full-screen vertical storytelling sections
- One-property-at-a-time exhibition flow
- Monumental serif typography and restrained UI
- Slow reveal motion and subtle parallax depth
- Cinematic image treatment: desaturation, vignette, grain, warm tone shift
- Optional ambient mode toggle (muted by default)

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router
- Static local property data (`src/data/properties.js`)

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Refactored Structure

```text
src/
+-- components/
¦   +-- AmbientModeToggle.jsx
¦   +-- EditorialPropertySection.jsx
¦   +-- Footer.jsx
¦   +-- HeroSection.jsx
¦   +-- InquiryForm.jsx
¦   +-- Navbar.jsx
¦   +-- ScrollReveal.jsx
+-- data/
¦   +-- properties.js
¦   +-- unsplashPools.js
+-- hooks/
¦   +-- useParallaxOffset.js
+-- pages/
¦   +-- About.jsx
¦   +-- Contact.jsx
¦   +-- Home.jsx
¦   +-- Listings.jsx
¦   +-- PropertyDetails.jsx
+-- styles/
¦   +-- designTokens.js
+-- App.jsx
+-- index.css
+-- main.jsx
```

## Design + Motion System

- `src/styles/designTokens.js`: color, typography, spacing, and motion tokens
- `src/components/ScrollReveal.jsx`: 800ms fade-up reveal (`opacity 0 -> 1`, `20px -> 0`)
- `src/hooks/useParallaxOffset.js`: lightweight ~5% scroll parallax on active sections only
- `src/index.css`: cinematic utilities, grain overlay, vignette, edge shadow, editorial controls

## Notes

- Frontend only.
- No backend, database, API, Firebase, or Supabase.
- All filtering and interactions are handled client-side.
- Ambient mode is optional and disabled by default.