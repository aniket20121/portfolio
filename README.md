# Aniket Bhati — Liquid Glass Portfolio

A personal portfolio and collection of interactive web experiments by
[Aniket Bhati](https://github.com/aniket20121), built with plain HTML, CSS and
JavaScript — no build step required.

## Projects

| Project | What it is | Page |
| --- | --- | --- |
| Liquid Glass Portfolio | Animated portfolio home page with a 3D avatar (Three.js), globe and glassmorphism UI | [`index.html`](index.html) |
| DHH Music Player | Hip-hop music player UI with playlist, seek bar and visualiser-style artwork | [`projects/music.html`](projects/music.html) |
| InstaGlass | Social "public lounge" experiment with a glass UI and realtime-style feed | [`projects/social.html`](projects/social.html) |
| Explore Solar System | Interactive 3D solar system (Three.js) with planet data and a flight mode | [`projects/explore-solar-system.html`](projects/explore-solar-system.html) |

The old root-level URLs (`music.html`, `social.html`,
`explore-solar-system.html`) are kept as small redirect pages so existing
links continue to work.

## Tech stack

- HTML5, CSS3, vanilla JavaScript
- [Three.js](https://threejs.org/) for the 3D avatar, globe and solar system
- [GSAP](https://gsap.com/) for page animations
- Tailwind CSS (CDN) and MQTT.js in the InstaGlass experiment
- Google Fonts

Libraries are loaded from CDNs, so an internet connection is needed for the
full experience.

## Repository structure

```text
.
├── index.html                    # Portfolio home page
├── projects/
│   ├── music.html                # DHH music player
│   ├── social.html               # InstaGlass lounge
│   └── explore-solar-system.html # 3D solar system
├── music.html                    # Redirect to projects/music.html
├── social.html                   # Redirect to projects/social.html
├── explore-solar-system.html     # Redirect to projects/explore-solar-system.html
├── profile.jpg                   # Portrait used on the home page
├── music.jpg / social.jpg / shop.jpg   # Project card artwork
├── solar-system-preview.svg      # Solar system card artwork
├── preview.glb                   # 3D avatar model loaded by index.html
└── *.mp3                         # Audio tracks used by the music player
```

> Note: images, audio and the 3D model currently live in the repository root
> alongside the pages that reference them. Moving them into an `assets/`
> folder is a planned tidy-up; paths in the HTML already point at their
> current locations, so everything works as-is.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Serving over HTTP (rather
than opening the file directly) is required for the 3D model and audio to
load correctly.

## Audio note

The MP3 files in this repository are included only so the music-player demo
works end to end. All tracks remain the property of their respective artists
and rights holders.
