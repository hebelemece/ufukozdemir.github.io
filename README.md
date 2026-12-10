# ufukozdemir.dev

Personal site and blog of **Ufuk Özdemir** — Senior Software Developer building agentic coding tools and AI servers.

Live at **https://ufukozdemir.dev**, built and served by GitHub Pages (Jekyll) from the `main` branch.

## What's here

| Path | Purpose |
|---|---|
| `_data/i18n.yml` | **All interface text**, English (`en`) and Turkish (`tr`). |
| `_layouts/` | `home` (profile page), `blog` (article list), `post` (an article), `base` (shared frame). |
| `_includes/` | Head and SEO tags, header, footer, terminal, structured data, cards, feeds. |
| `_posts/en/`, `_posts/tr/` | Articles. A post and its translation share the same `ref:`. |
| `index.html`, `tr/index.html`, `blog/`, `tr/blog/` | Page stubs: front matter only. |
| `assets/css/site.css`, `assets/js/site.js` | Styles (light and dark theme) and scripts (theme, language, terminal). |
| `assets/blog/<ref>/` | Images for a post, including its share image. |
| `feed.xml`, `tr/feed.xml`, `sitemap.xml` | RSS feeds per language and the sitemap, generated. |
| `404.html`, `og.png`, favicons, `robots.txt`, `CNAME` | As before. |
| `tools/og-image.js` | Makes a post's 1200×630 share images. |
| `docs/blog/STYLE.md` | How articles are written and published. |

## Writing a post

See [`docs/blog/STYLE.md`](docs/blog/STYLE.md). In short: add `_posts/en/YYYY-MM-DD-slug.md` and `_posts/tr/YYYY-MM-DD-turkce-slug.md` with the same `ref:`, run `node tools/og-image.js <ref>`, open a pull request. Merging publishes it.

The Blog link and the homepage "Latest writing" section appear only once a language has at least one post.

## Running locally

```bash
bundle install
```

```bash
LANG=C.UTF-8 bundle exec jekyll serve
```

Then open http://localhost:4000. The `Gemfile` pins the same `github-pages` version GitHub uses.

## Editing

- **Text:** `_data/i18n.yml`. Keys are the same in both languages.
- **Uppercase words:** headings are uppercased with CSS, and Turkish turns `i` into `İ`. Wrap English words that get uppercased on Turkish pages in `<span lang="en">`.
- **Colours:** CSS variables at the top of `assets/css/site.css`.
- **Terminal commands:** the `cmds` object in `assets/js/site.js`.
- When the homepage content changes, bump `home_lastmod` in `_config.yml`.

## Checks

`.github/workflows/build.yml` builds the site on every push and pull request, warns when a post has no translation yet, and warns when a pull request changes only one language of a post.

## SEO

- English at `/`, Turkish at `/tr/`, linked with `hreflang`; each article links to its translation the same way.
- On a first visit to the English homepage, browsers set to Turkish are sent to `/tr/`; a choice made with the TR/EN button is remembered. Crawlers are never redirected.
- Structured data: `ProfilePage` + `Person` on the homepage, `Blog` on the blog pages, `BlogPosting` on articles.
- Submit `https://ufukozdemir.dev/sitemap.xml` in Google Search Console after adding the domain there.
