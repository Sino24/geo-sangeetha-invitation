# Geo & Sangeetha – Invitation (React + Vite + TypeScript)

- `/`            Wedding invitation (Sat 2 Jan 2027, 11:00 a.m.)
- `/engagement`  Engagement invitation (Sat 26 Dec 2026, 12:00 p.m.)

## Run locally
    npm install
    npm run dev

## Add photos
- Cover + hero background: replace `src/assets/hero.jpg` (placeholder now; use a portrait 2:3 photo, ~1500px tall).
- Slider: 6 placeholders are in `src/assets/gallery/` (01.jpg-06.jpg). Overwrite them with your photos using the same names, or delete them and add your own (jpg, png, webp).
  They appear in the slider automatically, sorted by filename (01.jpg, 02.jpg, 03.jpg ...).
  Viewers can swipe, drag, use the arrows, or tap a photo to open it full screen.
- Link preview (WhatsApp): replace the placeholder `public/images/og-thumb.jpg` (1200x630).
- Venue QR code: replace `public/images/qr.png`.
- Background music: `public/audio/music.mp3` (soft piano loop included). Replace it with any mp3 using the same name. Starts when guests tap "Open Invitation"; the speaker button toggles it.

## Change text, dates, venues
Everything is in `src/invites.ts`. Colours are the CSS variables at the top of `src/styles.css`.

## Deploy to Vercel
Push to GitHub and import the repo (Vercel detects Vite), or run `npx vercel`.
`vercel.json` already routes /engagement to the app.
