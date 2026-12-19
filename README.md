# PokéMMO Gym Rerun Guide

A static GitHub Pages site generated from the supplied `Game of Thrones.pdf` route notes. The conversion keeps the original wording and extracts each text span's original color so Pokémon, moves, and notes remain color-coded.

## Preview locally

Run a static server from this folder (for example `python -m http.server 8000`) and open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new GitHub repository and upload the contents of this folder (not the parent folder).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then Save.
5. Wait for GitHub Pages to publish the site; the URL appears in Settings → Pages.

The included `.github/workflows/pages.yml` also enables the GitHub Pages Actions workflow if you prefer Actions deployment.
