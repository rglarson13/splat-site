# [splat-site](https://rglarson13.github.io/splat-site/)

Public-facing pages for [Splat Splat! with my Cat-Gat!](https://play.google.com/store/apps) —
kept in its own repo since the game's source (SSwMCG) is private, and GitHub Pages needs a
public repo to publish for free.

- `index.html` — home page (the ten-cabinet arcade; screenshots in `assets/` are 960px JPEGs of the game's `mobile/store/screenshots`)
- `about.html` — about the developer
- `privacy-policy.html` — required by the Play Store listing
- `styles.css` — shared across all three
- `pete.js` — the footer π: click it and Pete pops out and says "Chonky!" (`assets/pete-popout.png`, `assets/chonky.m4a`, both from the game)

Served via GitHub Pages from this repo's root on `main`.

## Before the Play listing goes live

`index.html` has a "Coming soon to Google Play" badge that needs swapping for the real link —
see the `TODO(bob)` comment right above it.
