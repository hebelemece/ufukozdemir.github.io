# Blog style guide

How articles on ufukozdemir.dev are written and published. Any session or person writing a post follows this file.

## Why the blog exists

To make Ufuk better known as an engineer who builds with AI seriously: someone who has shipped it, measured it and knows where it breaks. Every article should leave a senior developer thinking "this person has done it", not "this was generated".

## Voice

- **First person, as Ufuk.** "I", "we" for his team. Direct, calm, opinionated where there's a reason.
- **Practical over impressive.** Prefer a checklist, a config, a decision rule over a big claim.
- **Say the trade-off.** Every recommendation names its cost or the case where it's wrong.
- **Short paragraphs.** Two to four sentences. One idea each.
- **No filler openers or closers.** No "In today's fast-paced world", no "In conclusion", no "Let's dive in", no "game-changer", "revolutionize", "unlock", "delve", "landscape", "robust" used as decoration.
- **No hype, no doom.** Numbers and incidents carry the argument.

## Facts and sources

- Every number, quote, study, price or product claim links to its source, inline, on the claim itself.
- Anything that changes fast (models, prices, benchmarks, product features) is dated: "as of December 2026" / "Aralık 2026 itibarıyla".
- Vendor data is labelled as vendor data. Weak studies are called weak.
- Never invent a benchmark, a quote, a statistic or an anecdote.
- **Personal stories only from Ufuk.** If a section would be stronger with a real example from his work, leave a reviewer note in the PR, not a made-up story.
- **Company-internal details only with Ufuk's approval.** No company name, system names, customers or internal numbers unless he wrote or approved them.

## Turkish and English

- Every post exists in both languages, paired with the same `ref:`.
- The Turkish version is written natively, not translated sentence by sentence. Same structure and facts, Turkish rhythm.
- Technical terms follow common Turkish industry use: "pull request", "commit", "prompt", "agent", "token" stay as is; "test", "kod incelemesi (code review)" on first use, then the short form.
- English words that the design uppercases on Turkish pages get `<span lang="en">…</span>` (otherwise `i` becomes `İ`).
- Turkish slugs are Turkish words without diacritics (`yapay-zeka-ile-yazilim-gelistirme`).

## Shape of a post

```yaml
---
title: "…"                      # ≤ 65 characters when possible
description: "…"                # 140–160 characters: search, share, and the lede under the title
date: 2026-12-11
updated: 2026-12-11             # optional, shown as "Updated"
ref: short-english-id           # same in both languages
tags: [AI, Agentic coding]
image: /assets/blog/<ref>/og.png   # og-tr.png on the Turkish post
---
```

- Start with the point in the first paragraph. Then `* TOC` / `{:toc}` for long posts.
- `##` for sections, `###` for sub-sections. No `#` in the body (the title is the H1).
- Callouts: a blockquote followed by `{: .note}`, `{: .tip}` or `{: .warn}`.
- Tables for comparisons; keep them to about five columns.
- Code blocks must be real and runnable, with a language for highlighting.
- End with something the reader can do on Monday, not a summary.

## Workflow

1. Ufuk gives a topic.
2. Research: primary sources first (papers, official docs, vendor announcements), then reputable reporting. Note dates.
3. Outline, then TR and EN drafts on a `blog/<ref>` branch (or the current Claude branch).
4. `node tools/og-image.js <ref>` for the share images.
5. Build locally and check both pages on a phone width.
6. Open a PR with screenshots, the list of sources and the places where Ufuk's own experience should go.
7. Ufuk edits and merges. Merging publishes.
