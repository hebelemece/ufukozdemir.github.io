# Blog for ufukozdemir.dev — design

Date: 2026-12-10 · Status: draft, awaiting Ufuk's approval

## Intent

Ufuk wants to **become better known** ("daha çok tanınmak istiyorum") as someone who knows agentic coding and applied AI. The blog is the vehicle: articles that people share on LinkedIn, that Google shows for his name and for the topics, and that make visitors to the profile page see real depth.

Working model: Ufuk names topics (and any angle or experience he wants included); Claude researches them, writes the article in Turkish and English, and Ufuk reviews and approves before anything goes live.

## Decided with Ufuk

- **Every article in both languages.** Turkish is the primary text; Claude also prepares the English version. (Ufuk: "Her yazı iki dilde olabilir.")
- **Blog is prominent on the profile page** — a "latest posts" section and a Blog link in the menu.
- **Every article is share-ready** — its own preview image, an author box with a way to reach Ufuk.
- **Followable** — RSS feeds; articles described to Google as articles.

(Ufuk approved these structural proposals: "diğer konularda önerilerin ok.")

## Goals

1. Blog index pages: `/blog/` (English) and `/tr/blog/` (Turkish).
2. Article pages in both languages, each pair cross-linked and declared to search engines as language alternates.
3. Profile pages (`/`, `/tr/`) gain a "Latest writing / Son yazılar" section and a Blog menu link.
4. Technical writing works well: headings, code blocks with syntax highlighting, inline code, images with captions, tables, quotes, callout boxes, links.
5. Each article shows title, date, reading time, tags, a link to the other language, an author box with contact links, share buttons (LinkedIn, X, copy link), and links to the previous/next article.
6. SEO per article: unique title and description, canonical URL, hreflang pair, Open Graph and Twitter tags with a per-article image, `BlogPosting` structured data, inclusion in the sitemap. One RSS feed per language.
7. A documented, repeatable workflow and style guide so any future session can produce articles consistently.
8. Keep everything the site has today: neo-brutalist look, dark theme, TR/EN switch with first-visit redirect on the homepage only, terminal corner, 404 page, current Lighthouse scores.

## Non-goals (for now)

Comments, newsletter/email signup, on-site search, an admin panel or CMS, analytics, automatic cross-posting to Medium/dev.to/LinkedIn. Any of these can come later.

## Anti-goals (failure even if it technically works)

- **Generic, AI-sounding articles.** They would hurt the reputation the blog is meant to build. Articles must be specific, practical and grounded in sources and in Ufuk's real experience.
- **Claims Ufuk can't stand behind** — invented benchmarks, made-up anecdotes, or details about his company's internal systems that he hasn't approved.
- **Anything published without Ufuk's approval.** Drafts never land on `main`.
- **A build Ufuk can't run or maintain** — publishing must keep working through GitHub Pages' built-in build, with no deployment pipeline to babysit.
- **Regressing the site** — SEO, accessibility, performance, or the existing URLs.

## Constraints

- Hosting: GitHub Pages, deployed from the `main` branch, custom domain `ufukozdemir.dev` (`CNAME`). Pages builds with **Jekyll 3.10** and only its allowed plugins (github-pages gem v232: kramdown 2.4 with GFM, rouge 3.30, jekyll-feed, jekyll-sitemap, jekyll-seo-tag, …).
- Existing URLs keep working: `/`, `/tr/`, `/404.html`, `/og.png`, favicons, `/sitemap.xml`, `/robots.txt`.
- CSS `text-transform: uppercase` follows the page language: in Turkish pages English words must be wrapped in `lang="en"` (and Turkish names on English pages in `lang="tr"`).
- No personal contact details beyond what is already public on the site.

## Approaches considered

| | Approach | Trade-offs |
|---|---|---|
| **A (chosen)** | **Jekyll, built by GitHub Pages.** Articles are Markdown files in the repo; Pages turns them into pages on every push. Move the profile page onto the same templates, with UI text for both languages in one data file. | No pipeline, no settings change, Ufuk can edit a post on github.com. Liquid templating is limited and Jekyll 3.10 is old, but enough for this. Local preview needs Ruby (available in Claude's environment). |
| B | Custom Python generator, deployed by GitHub Actions. | Full control and any Markdown extension, but adds a build pipeline, requires switching the Pages source to Actions in settings, and more code to maintain. |
| C | Hosted platform (Hashnode, Medium, dev.to) on a subdomain. | Built-in audience and zero build, but off-brand, the search value goes to another site, and pairing two languages is awkward. Better used later for **cross-posting** with a canonical link back to ufukozdemir.dev. |

Ufuk left the "how" to Claude; A is Claude's call because it fits the existing hosting with nothing new to operate, and it replaces today's custom Turkish-page script with one mechanism for the whole site.

## Design

### Site structure

```
_config.yml                 site settings; excludes docs/, tools/, README.md, etc.
_data/i18n.yml              all UI strings, keyed by language (en, tr), incl. month names
_layouts/base.html          <head>, header, footer, terminal — shared by every page
_layouts/home.html          profile page (content of today's index.html)
_layouts/blog.html          blog index
_layouts/post.html          article
_includes/…                 head/meta, json-ld, header, footer, terminal, post card, author box, share
assets/css/site.css         styles extracted from today's inline <style>, plus article styles
assets/js/site.js           theme, language link, terminal (today's inline script)
index.html                  layout: home, lang: en
tr/index.html               layout: home, lang: tr
blog/index.html             layout: blog, lang: en
tr/blog/index.html          layout: blog, lang: tr
_posts/en/YYYY-MM-DD-slug.md
_posts/tr/YYYY-MM-DD-slug.md
assets/blog/<ref>/          article images and its preview image (og.png)
feed.xml, tr/feed.xml       RSS per language (Liquid templates)
sitemap.xml                 Liquid template: all pages + posts with hreflang alternates
404.html, robots.txt, og.png, favicons, CNAME   unchanged
```

`tools/build-tr.py` and the "Check Turkish page" workflow are removed: Turkish homepage text moves into `_data/i18n.yml`.

### Articles

- Front matter: `title`, `description` (≤ 160 chars), `lang` (`en`/`tr`), `ref` (shared key that pairs the two language versions), `tags`, `image` (preview image path; falls back to `/og.png`), optional `updated`.
- URLs: English `/blog/<english-slug>/`, Turkish `/tr/blog/<turkish-slug>/`. Each language gets a slug in its own language (better for search); the pair is linked through `ref`, not the slug.
- Reading time: words ÷ 200, rounded up, shown in the page language.
- Dates shown in the page language (Turkish month names from `_data/i18n.yml`).
- Blog index and the homepage list only posts in the page's language. If a post's other-language version is missing, the page still builds and simply omits the language link and hreflang alternate.
- Visual: a coloured neo-brutalist header box with the title and meta, a readable text column (~70 characters wide), dark code blocks, callouts as coloured boxes, images in bordered frames. Works in light and dark themes.
- Preview images (`og.png` per article, 1200×630) are made by Claude when writing the article, using a small script in `tools/` and the site's style. The site build does not depend on that script.

### Before the first article

The blog launches with no posts. Until the first post exists, the Blog menu link and the homepage "latest posts" section are hidden automatically (no empty pages advertised); `/blog/` itself shows a short "first posts coming soon" note.

### Language behaviour

- The homepage keeps today's first-visit redirect for Turkish browsers. Blog pages never redirect — a shared link opens in the language it was shared in.
- The TR/EN button on an article goes to its other-language version, or to the other blog index if there is none.
- `x-default` is the English page.

### Terminal

Add a `blog` command listing the latest posts in the page language (titles as links).

### Search engines

- Per page: title, description, canonical, hreflang alternates, Open Graph/Twitter tags, JSON-LD (`ProfilePage` + `Person` on the homepage as today; `Blog` on blog indexes; `BlogPosting` with author = the existing Person on articles).
- `sitemap.xml` generated by Jekyll with hreflang alternates; `robots.txt` unchanged.
- RSS: `/feed.xml` (English) and `/tr/feed.xml` (Turkish), linked from every page's `<head>`.

### Article workflow

1. Ufuk gives a topic, plus any angle, experiences or examples he wants in it.
2. Claude researches it (current sources, official docs; collects links) and proposes a short outline with the main argument — Ufuk can redirect before the full draft.
3. Claude writes the Turkish article and the English version, makes the preview image, on a branch `blog/<ref>`, and opens a pull request with screenshots of both versions.
4. Ufuk reviews and edits (on GitHub or by telling Claude); merging the pull request publishes.

**Keeping the two languages in step** (Claude's call): Turkish is the reference text. When Ufuk edits one version, Claude updates the other in the same pull request before it is merged. The Actions check warns (does not fail) when a pull request changes only one file of a language pair, as a reminder.

A style guide in `docs/blog/STYLE.md` records the voice and rules: first person as Ufuk, practical and concrete, sources linked, no invented numbers or anecdotes, company-internal details only with Ufuk's approval, code examples that actually run, Turkish written natively (not translated from English), technical terms in their common Turkish-industry form.

### Checks before shipping

- Build locally with the github-pages gem (same versions as GitHub Pages); no Liquid warnings.
- Browser tests: existing homepage behaviours (theme, language, redirect, terminal, no overflow at 340–1360 px) plus blog index, a sample article in both languages, language links, empty-blog state.
- Lighthouse on homepage, blog index and a sample article, both languages: SEO 100, accessibility ≥ 95, performance ≥ 95.
- A small Actions check builds the site with Jekyll on every push and pull request, so a broken article fails visibly before it's merged.
- **How the blog infrastructure ships: open — Ufuk to decide** (straight to `main`, as with earlier site changes, or as a pull request he merges after seeing screenshots). Either way, the rebuilt `/` and `/tr/` are compared against today's pages before going live, and the live site is checked afterwards; the previous commit is the rollback.

The sample article used for testing is not published.

## Left to the builder

Exact article typography and card styling within the existing visual language; tag presentation; share-button styling; the exact preview-image layout; file names inside `_includes/`.
