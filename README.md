# Gym Rerun Guide

A lightweight static website designed for GitHub Pages. It has a team section, region navigation, gym cards, lead Pokémon, conditional solves, and heal checkpoints.

## Edit your content

Open `data.js` and fill in:

- `requirements`: the checklist displayed at the top.
- `team`: your Pokémon, stats, moves, and held items. Add a `sprite` URL to use a Gen 5 sprite (for example `https://play.pokemonshowdown.com/sprites/bw/heatran.png`).
- `regions`: your route grouped by region.
- Each gym stop's `solves`: add one or more solve instructions.
- Use a solve's `condition` for matchup-specific alternatives.
- Add `{ type: "heal", label: "HEAL" }` as a checkpoint between gyms.

No build tools or dependencies are required.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `data.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/(root)`, then save.
6. Wait for GitHub Pages to publish your site.

Whenever you edit `data.js` and push the changes, the website updates automatically.
