# ufukozdemir.dev

Personal site of **Ufuk Özdemir** — Senior Software Developer building agentic coding tools and AI servers.

Live at **https://ufukozdemir.dev**, served by GitHub Pages from the `main` branch.

## What's here

| File | Purpose |
|---|---|
| `index.html` | The English page and the **source of truth** for layout, styles and scripts (inline CSS and JS). Includes the dark theme and the terminal corner. |
| `tr/index.html` | The Turkish page. **Generated** from `index.html` by `tools/build-tr.py` — don't edit it by hand. |
| `tools/build-tr.py` | Builds the Turkish page; holds all Turkish text. |
| `404.html` | Page GitHub Pages shows for unknown addresses. |
| `og.png` | Preview image shown when the link is shared (1200×630). |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Site icons. |
| `robots.txt`, `sitemap.xml` | Search engine hints. |
| `CNAME` | Custom domain for GitHub Pages. |

## Editing

- **Text:** English copy lives in `index.html`. Turkish copy lives in the `TR` dictionary in `tools/build-tr.py`, keyed by each element's `data-i18n` attribute. After changing either file, rebuild the Turkish page and commit both:

  ```bash
  python3 tools/build-tr.py
  ```

  A GitHub Actions check fails if `tr/index.html` is out of date.
- **Uppercase words:** headings are uppercased with CSS, and Turkish turns `i` into `İ`. Wrap English words that get uppercased on the Turkish page in `<span lang="en">`.
- **Colours:** CSS variables at the top of `index.html` (`:root` for the light theme, `[data-theme="dark"]` for the dark one).
- **Terminal commands:** the `cmds` object in the script at the bottom of `index.html`.
- **Preview locally:** open `index.html` in a browser; no server needed.
- After content changes, update `<lastmod>` in `sitemap.xml` and `dateModified` in the structured data.

## SEO

- Two indexable pages, `/` (English) and `/tr/` (Turkish), linked with `hreflang` tags and listed in `sitemap.xml`.
- On a first visit, browsers set to Turkish are sent to `/tr/`; once someone picks a language with the TR/EN button, that choice is remembered. Search engine crawlers are never redirected.
- Structured data (`ProfilePage` + `Person`) describes who the site is about, including the `Ufuk Ozdemir` spelling without Turkish characters.
- Submit `https://ufukozdemir.dev/sitemap.xml` in Google Search Console after adding the domain there.
