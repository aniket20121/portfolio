# Aniket Bhati — 3D Portfolio (React)

A playful 3D portfolio: floating Ghibli-style island with a chibi avatar,
torii gate, lanterns, orbiting project orbs and a Scorpio constellation.
Dark theme, pink + cyan. Inspiration (feel/techniques only, no copied
assets): Bruno Simon, Lusion, Active Theory, lyrc.studio.

## Features (all live in the preview build)

1. **Reels on hover** — phone-frame cards play muted on hover/tap, click for
   fullscreen player with sound toggle.
2. **Before / After slider** — drag RAW ↔ EDITED to compare the colour grade.
3. **Hire Me form** — opens WhatsApp with a ready-to-send message (no backend).
4. **Avatar actions** — Wave / Dance / Jump / Random + Hinglish speech bubble
   (click the avatar), optional voice.
5. **Music + beat-reactive island** — original royalty-free loops; lanterns,
   EQ ring, ripples and bloom pulse with the beat; avatar dance locks to it.
6. **Weather** — Clear / Rain (lightning + thunder) / Snow / Sunset / Night,
   smooth-blended, works with Scorpio mode.
7. **Scorpio star game** — 45s catch-the-stars, combos, golden stars, local
   top-10 scoreboard.
8. **Drive the island** — WASD/arrows + Space drift (phone: joystick + drift
   button), knockable cones/crates/balls, chase camera.

Plus: preloader, control dock (Weather/Avatar/Music/Game/Drive), Scorpio
ember mode, kinetic hero type, live mini-app projects (Music, Social,
Shopping, Solar System), adaptive quality (DPR cap + FPS governor),
reduced-motion support, WebGL photo fallback (never a black screen).

## Stack

React 18 + Vite 5 + Three.js + @react-three/fiber/drei +
@react-three/postprocessing (bloom) + GSAP + cannon-es (drive props).
Code-split: initial bundle is React + UI only; the 3D Stage, bloom, game
and drive chunks lazy-load.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the build
```

Deep links for testing: `?weather=rain|snow|sunset|night`, `?scorpio`,
`?game=1`, `?drive=1`, `#reels`, `#hire`, …

## Editing content (no component code needed)

All editable text/lists live in `src/config/`:

| File | What it controls |
| --- | --- |
| `src/config/content.js` | Name/role, avatar Hinglish lines, Hire Me form (labels, services, budgets, deadlines, errors) and **`hire.whatsappNumber`** — the ONE WhatsApp number constant (digits only, country code first) used by the form and every WhatsApp link on the site |
| `src/config/reels.js` | Reel cards: title, tag, kind, `src`, `poster`, duration. Add/remove entries to change the grid |
| `src/config/compare.js` | Before/after pairs: `raw`, `edited`, `poster` per pair |
| `src/config/tracks.js` | Music playlist: title, artist, `src` per track |

## Swapping assets

Drop files in `public/assets/…` and point the config entry at them
(paths are relative, e.g. `assets/reels/my-reel.mp4`). Rules in `ASSETS.md`:

- **Reels / compare clips** → `public/assets/reels/`, `public/assets/compare/`
  — H.264 MP4, 720×1280, 15–30s, ≤4 MB, WebP poster. Current compare "raw"
  clips are flat/ungraded renders of the same edit (grade demo); replace with
  true raw footage when available.
- **Audio** → `public/assets/audio/` — MP3 128 kbps. **Own / royalty-free /
  licensed only** (current 3 loops are original, generated for this site).
- **Photos** → `public/assets/profile.jpg` (About + WebGL fallback).
- **3D models** → `.glb` compressed with gltf-transform (meshopt/draco +
  WebP textures). The avatar/island are code-built; no GLB is loaded.

After swapping, `npm run build` and re-check the section in a browser.

## Deploy (GitHub Actions → GitHub Pages)

Live: https://aniket20121.github.io/portfolio/ — every push to `main`
runs `.github/workflows/deploy.yml`: decode `assets-b64/` into `public/`,
`npm ci`, `npm run build`, publish `dist/` to Pages.

**Binary assets:** the push tooling used for this repo is text-only, so
videos/audio/photos are stored as base64 text under `assets-b64/`
mirroring `public/` (e.g. `assets-b64/assets/reels/x.mp4.b64` →
`public/assets/reels/x.mp4`). To swap an asset locally: put the new file
in `public/...`, then regenerate its `.b64` with
`base64 -w 76 public/assets/reels/x.mp4 > assets-b64/assets/reels/x.mp4.b64`
and commit both the config change and the `.b64`. `public/` itself is
gitignored (generated in CI).

`base: './'` is already set in `vite.config.js`, so the build works on
GitHub Pages project paths (`aniket20121.github.io/portfolio/`).


## Known limits

- Single-file preview (`aniket-3d-portfolio.html`, videos/audio inlined) is
  ~16 MB and loads slowly — the deployed build serves separate files and is
  much faster.
- Compare "raw" clips are simulated flat grades until real raw footage is
  swapped in (see above).
- Music loops are original synth loops, not commercial songs (copyright).
- Game/drive/scores are local-only (localStorage); no backend, no accounts.
- Avatar voice needs a Hindi speechSynthesis voice on the device; silently
  skipped otherwise.
