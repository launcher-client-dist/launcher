# opengea-site

The Opengea website: the home page (four doors: browser, download, wiki, Discord; the news carousel; the world grid;
how to play; requirements) and the legal and guide pages, published on GitHub Pages. Static HTML and CSS, no
framework, no cookies, no tracking.

```
src/index.html       the home page (pt-BR text; English comes from app.js)
src/home.css         the home page's styles (its own fonts and colors)
src/app.js           strings (en, pt-BR), the carousel's SLIDES list, language switch, menu, live release numbers
src/styles.css       Tailwind input for legal.html, 404.html and the guide pages
src/assets/          self-hosted fonts (OFL), images (webp), favicon
tailwind.config.cjs  design tokens (colors, fonts, shadows)
scripts/build.mjs    builds dist/ (copies src/, compiles the CSS)
```

## Build and preview

```bash
npm ci
npm run build          # -> dist/
npm run serve          # build, then http://localhost:8080
```

## Content

* **Release numbers** (launcher version, size and SHA-256; client version and download size) are read on load from the
  GitHub API (`launcher-client-dist/launcher`, `launcher-client-dist/dist`); the values in `app.js` (`release`) and in
  the HTML are the fallback. Update them with each release so the page is right even without the API.
* **The news carousel** is the `SLIDES` list in `app.js`, one entry per slide, with its strings in both languages
  (`slide.<key>.*`). A slide still waiting for its game picture is `pending: true` and shows a marked grey panel.
* **Images**: game screenshots for the slides are webp files in `src/assets/img/home/` (at most 1600 px wide); the
  monster and place pictures are the wiki's renders.

## Deploy

Published at https://opengea.tech/ (since 2026-11-04; before it, play.apogea.dpdns.org) from the `gh-pages` branch of
`launcher-client-dist/launcher` (this source lives on its `site` branch; `main` and the releases are untouched).
To deploy: `npm run build`, then push `dist/` to `gh-pages` (`npm run deploy`).

The deploy replaces `gh-pages` with a fresh commit, so the custom domain lives in `src/CNAME`: without it in the
build, GitHub Pages drops the domain and the site falls back to https://launcher-client-dist.github.io/launcher/.
The domain's DNS (Cloudflare, zone opengea.tech) is the apex's four GitHub Pages A records (185.199.108-111.153),
DNS only (not proxied), and `www` a CNAME to `launcher-client-dist.github.io`. play.opengea.tech and
play.apogea.dpdns.org redirect to https://opengea.tech.

