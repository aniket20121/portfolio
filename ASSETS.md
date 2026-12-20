# Asset rules (Step 0.4)

Drop files in `public/assets/…` and list them in `src/config/*.js`.

| Type | Folder | Format |
| --- | --- | --- |
| 3D models | `public/assets/` | `.glb` compressed with gltf-transform (meshopt/draco + WebP textures) |
| Reels / compare clips | `public/assets/reels/`, `public/assets/compare/` | H.264 MP4, 720×1280, 15–30s, max 4 MB, WebP poster |
| Audio | `public/assets/audio/` | MP3, 128 kbps — own / royalty-free / licensed only |

Config files (edit these, not components):
`src/config/content.js`, `reels.js`, `compare.js`, `tracks.js`.
