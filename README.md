# ufukozdemir.dev

Personal site of **Ufuk Özdemir** — Senior Software Developer building agentic coding tools and AI servers.

Live at **https://ufukozdemir.dev**, served by GitHub Pages from the `main` branch.

## What's here

| File | Purpose |
|---|---|
| `index.html` | The whole site: one self-contained page (inline CSS and JS, no build step). Includes the TR/EN switch, dark theme and the terminal corner. |
| `404.html` | Page GitHub Pages shows for unknown addresses. |
| `og.png` | Preview image shown when the link is shared (1200×630). |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Site icons. |
| `robots.txt`, `sitemap.xml` | Search engine hints. |
| `CNAME` | Custom domain for GitHub Pages. |

## Editing

- **Text:** English copy lives in the HTML. Turkish copy lives in the `TR` dictionary near the bottom of `index.html`, keyed by each element's `data-i18n` attribute — when you change a sentence, update both.
- **Colours:** CSS variables at the top of `index.html` (`:root` for the light theme, `[data-theme="dark"]` for the dark one).
- **Terminal commands:** the `cmds` object in the script at the bottom of `index.html`.
- **Preview locally:** open `index.html` in a browser; no server needed.
- After content changes, update `<lastmod>` in `sitemap.xml`.
