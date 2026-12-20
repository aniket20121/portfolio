# Temporary static deploy (2026-12-20)

The new 3D React portfolio is served from `main`/root as a pre-built static
bundle (`index.html` + `assets/*.js|css`) because the GitHub App used by the
assistant has no `workflows` permission, so the Actions deploy workflow in
PR #8 (`react-3d-portfolio` branch) could not be added yet.

Binary media (reel/compare videos, music, posters, profile photo) are stored
as `assets/**/*.b64` text files and decoded to blob URLs at runtime.
Videos/audio are recompressed deploy copies; originals live on the
`react-3d-portfolio` branch.

Proper deploy still pending: add `.github/workflows/deploy.yml` (copy of
`deploy-workflow.yml.txt` on the branch), then merge PR #8 - note `index.html`
will conflict with this temporary bundle and should take the branch version.
Old site files were left untouched.
