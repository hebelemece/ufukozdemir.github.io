#!/usr/bin/env python3
"""Build the Turkish page (tr/index.html) from the English source (index.html).

index.html is the single source of truth for layout, styles and scripts.
Every element with a data-i18n="key" attribute gets its inner HTML replaced
with the Turkish text below, and the <head> is adjusted for the Turkish URL.

Run after every change to index.html:

    python3 tools/build-tr.py
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "index.html"
OUT = ROOT / "tr" / "index.html"

TR = {
    "skip": "İçeriğe geç",
    "home": "UFUKOZDEMIR.DEV",
    "nav.about": "Hakkımda", "nav.ai": "AI", "nav.work": "Deneyim", "nav.hi": "Merhaba de",
    "sticker": "★ 2025'ten beri agentic",
    "h1": "agent inşa ediyor.",
    "lead": "Senior Software Developer. 15+ yıllık backend deneyimi; şimdi gerçek iş yapan agentic kodlama araçları ve AI server'lar yazıyor.",
    "cta.see": "Neler yaptığıma bak ↓",
    "stat1": "yıllık backend deneyimi",
    "stat2": 'gündür <span lang="en">agentic</span> kodlamanın içinde',
    "about.h": "Merhaba, <u>ben Ufuk</u>",
    "about.1": "Özünde bir backend geliştiricisiyim: .NET, dağıtık sistemler ve Nesine.com ile Türkiye Jokey Kulübü'nün arkasındaki yüksek trafikli bahis platformları. Karmaşık problemleri ve katmanlı mimarileri severim.",
    "about.2": "Son bir yıldır tamamen <b>agentic kodlama</b> üzerindeyim: AI agent'lar için araçlar yazıyor, AI server'lar kuruyor ve şirketimin AI yolculuğunda aktif rol alıyorum.",
    "ai.h": "AI ile <u>neler yapıyorum</u>",
    "ai.1.t": '<span lang="en">Agentic</span> kodlama araçları',
    "ai.1.d": "AI agent'ların mühendislerle birlikte kod okuyup yazmasını ve yayına almasını sağlayan araçlar ve iş akışları.",
    "ai.2.t": "AI server'lar",
    "ai.2.d": "AI araçlarını şirketin üzerinde çalıştığı sistemlere ve bağlama bağlayan server'lar.",
    "ai.3.t": "İzleme için AI",
    "ai.3.d": "Production sinyallerinde AI; ekipler neler olduğunu daha hızlı anlasın diye.",
    "ai.4.t": "Performans için AI",
    "ai.4.d": "Büyük, yüksek trafikli sistemlerde AI ile darboğaz avı ve iyileştirme.",
    "work.h": "Nerelerde <u>çalıştım</u>",
    "work.1.when": "2021<br>→ BUGÜN",
    "work.1.a": "Agentic kodlama araçları ve AI server'lar; şirketin AI yolculuğunda aktif rol",
    "new": "YENİ",
    "work.1.b": ".NET üzerinde ölçeklenebilir bahis platformu özellikleri",
    "work.1.c": "Veritabanı performans optimizasyonu ve önbellekleme",
    "work.1.d": "Gerçek zamanlı veri işleme sistemleri",
    "work.2.a": "Ana bahis sistemleri ve kurum içi uygulamalar",
    "work.2.b": "Güvenli ödeme altyapısı çözümleri",
    "work.2.c": "Eski sistemlerin bakımı ve iyileştirilmesi",
    "stack.h": "Alet <u>çantası</u>",
    "chip.1": "Agentic kodlama", "chip.2": "AI server'lar", "chip.3": "Agent araçları", "chip.4": "Mikroservisler",
    "words.h": "Güzel <u>sözler</u>",
    "contact.h": "Hadi AI konuşalım.",
    "contact.p": "Agent'lar, AI server'lar, backend savaş hikâyeleri — varım.",
    "footer": "© Ufuk Özdemir — özenle (ve birkaç agent'la) yapıldı",
    "footer.term": "terminali aç",
}

TITLE = "Ufuk Özdemir — Kıdemli Yazılım Geliştirici · Agentic AI"
DESC = ("Ufuk Özdemir — 15+ yıllık deneyimli Senior Software Developer. İzleme, kodlama ve "
        "performans için agentic kodlama araçları ve AI server'lar geliştiriyor.")
OG_TITLE = "Ufuk Özdemir — agent inşa ediyor"
OG_DESC = "15+ yıllık backend deneyimi; şimdi agentic kodlama araçları ve AI server'lar geliştiriyor."

# Exact (old, new) replacements outside the data-i18n elements. Each must match once.
HEAD = [
    ('<html lang="en">', '<html lang="tr">'),
    ('<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="tr_TR">',
     '<meta property="og:locale" content="tr_TR">\n<meta property="og:locale:alternate" content="en_US">'),
    ('<link rel="canonical" href="https://ufukozdemir.dev/">', '<link rel="canonical" href="https://ufukozdemir.dev/tr/">'),
    ('<meta property="og:url" content="https://ufukozdemir.dev/">', '<meta property="og:url" content="https://ufukozdemir.dev/tr/">'),
    ('"@id": "https://ufukozdemir.dev/#profile",\n      "url": "https://ufukozdemir.dev/",',
     '"@id": "https://ufukozdemir.dev/tr/#profile",\n      "url": "https://ufukozdemir.dev/tr/",'),
    ('"inLanguage": "en",', '"inLanguage": "tr",'),
    ('<a class="logo" href="/"', '<a class="logo" href="/tr/"'),
    ('<a class="btn icon" id="lang" href="/tr/" hreflang="tr" lang="tr" title="Türkçe" data-lang="tr">TR</a>',
     '<a class="btn icon" id="lang" href="/" hreflang="en" lang="en" title="English" data-lang="en">EN</a>'),
    ('<nav aria-label="Main">', '<nav aria-label="Ana menü">'),
    ('aria-label="Open terminal"', 'aria-label="Terminali aç"'),
    ('aria-label="Close terminal"', 'aria-label="Terminali kapat"'),
    ('aria-label="Command"', 'aria-label="Komut"'),
]


def main():
    html = SRC.read_text(encoding="utf-8")

    def sub_once(old, new, text):
        n = text.count(old)
        if n != 1:
            sys.exit(f"build-tr: expected 1 match, found {n}: {old[:70]!r}")
        return text.replace(old, new)

    # Redirect for Turkish browsers belongs only on the English page.
    html, n = re.subn(r"/\*en-only\*/.*?/\*/en-only\*/\n?", "", html, flags=re.S)
    if n != 1:
        sys.exit("build-tr: en-only block not found")

    for old, new in HEAD:
        html = sub_once(old, new, html)

    title = f"<title>{TITLE}</title>"
    html = re.sub(r"<title>.*?</title>", lambda m: title, html, count=1)
    html = re.sub(r'"name": "Ufuk Özdemir — Senior Software Developer · Agentic AI"',
                  lambda m: f'"name": "{TITLE}"', html, count=1)
    for attr, value in [('name="description"', DESC), ('property="og:title"', OG_TITLE),
                        ('property="og:description"', OG_DESC), ('name="twitter:title"', OG_TITLE),
                        ('name="twitter:description"', OG_DESC)]:
        html, n = re.subn(rf'(<meta {re.escape(attr)} content=")[^"]*(")',
                          lambda m: m.group(1) + value.replace('"', "&quot;") + m.group(2), html)
        if n != 1:
            sys.exit(f"build-tr: meta {attr} not found")

    seen = set()

    def swap(m):
        key = m.group(3)
        if key not in TR:
            sys.exit(f"build-tr: no Turkish text for data-i18n={key!r}")
        seen.add(key)
        return m.group(1) + TR[key] + m.group(5)

    # <tag ... data-i18n="key" ...>inner</tag>; i18n elements never nest a same-name tag.
    html = re.sub(r'(<(\w+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)(.*?)(</\2>)', swap, html, flags=re.S)
    missing = set(TR) - seen
    if missing:
        sys.exit(f"build-tr: keys not found in index.html: {sorted(missing)}")

    banner = "<!-- Generated from ../index.html by tools/build-tr.py. Edit index.html or the script, then rebuild. -->\n"
    html = html.replace("<!DOCTYPE html>\n", "<!DOCTYPE html>\n" + banner, 1)
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(html, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)} ({len(seen)} strings)")


if __name__ == "__main__":
    main()
