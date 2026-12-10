#!/usr/bin/env node
// Makes the 1200×630 share image for a blog post, in the site's style.
//
//   node tools/og-image.js <ref>
//
// Reads the English and Turkish posts whose front matter has `ref: <ref>`,
// and writes assets/blog/<ref>/og.png (English title) and og-tr.png (Turkish
// title). Point each post's `image:` at its own file.
// Needs Playwright (`npm i -D playwright` once, or a global install).

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const ref = process.argv[2];
if (!ref) { console.error('usage: node tools/og-image.js <ref>'); process.exit(1); }

function frontMatter(file) {
  const m = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^".*"$/.test(v)) v = JSON.parse(v);
    else if (/^'.*'$/.test(v)) v = v.slice(1, -1).replace(/''/g, "'");
    out[kv[1]] = v;
  }
  return out;
}

function findPost(lang) {
  const dir = path.join(ROOT, '_posts', lang);
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md'))) {
    const fm = frontMatter(path.join(dir, f));
    if (fm.ref === ref) return fm;
  }
  return null;
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function html(post, lang) {
  const tag = (post.og_kicker || (lang === 'tr' ? 'Blog · Yazı' : 'Blog · Article'));
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@500;700&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#fff8e7;background-image:radial-gradient(#111 1.2px,transparent 1.2px);background-size:22px 22px;font-family:"Space Grotesk",sans-serif;color:#111;padding:48px;display:flex}
.card{flex:1;background:#ffd60a;border:5px solid #111;border-radius:26px;box-shadow:14px 14px 0 #111;padding:52px 56px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
.kicker{align-self:flex-start;background:#ff5d8f;border:4px solid #111;border-radius:99px;padding:8px 20px;font-weight:700;font-size:24px;transform:rotate(-2deg)}
h1{font-family:"Archivo Black",sans-serif;font-weight:400;line-height:1.04;letter-spacing:-.01em}
.foot{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:28px}
.foot b{background:#111;color:#ffd60a;padding:8px 18px;border-radius:12px;font-family:"Archivo Black",sans-serif;font-weight:400}
</style></head><body><div class="card">
<span class="kicker">★ ${esc(tag)}</span>
<h1 id="t">${esc(post.title)}</h1>
<div class="foot"><span>Ufuk Özdemir</span><b>ufukozdemir.dev</b></div>
</div></body></html>`;
}

(async () => {
  const outDir = path.join(ROOT, 'assets', 'blog', ref);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const lang of ['en', 'tr']) {
    const post = findPost(lang);
    if (!post) { console.warn(`no ${lang} post with ref ${ref}`); continue; }
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.setContent(html(post, lang), { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await Promise.all(['400 40px "Archivo Black"', '500 20px "Space Grotesk"', '700 20px "Space Grotesk"']
        .map(f => document.fonts.load(f)));
      await document.fonts.ready;
    });
    // Largest font size that keeps the title inside the card.
    await page.evaluate(() => {
      const t = document.getElementById('t');
      const max = 330;
      for (let s = 92; s >= 40; s -= 2) {
        t.style.fontSize = s + 'px';
        if (t.scrollHeight <= max && t.scrollWidth <= t.clientWidth) break;
      }
    });
    const file = path.join(outDir, lang === 'en' ? 'og.png' : 'og-tr.png');
    await page.screenshot({ path: file });
    console.log('wrote', path.relative(ROOT, file));
    await page.close();
  }
  await browser.close();
})();
