---
title: "Yapay zekâyla yazılım geliştirmek: neyi devretmeli, neyi asla"
description: "Yapay zekâyı yazılım geliştirmede gerçekten verimli kullanmak: araçlar, modeller, işe yarayan akışlar ve asla devretmemeniz gereken işler. Veriler ve kaynaklarla."
ref: ai-in-software-development
tags: [Agentic kodlama, Yapay zekâ, Yazılım geliştirme]
image: /assets/blog/ai-in-software-development/og-tr.png
---
Son bir yılımı neredeyse tamamen <span lang="en">agentic</span> kodlamanın içinde geçirdim: yapay zekâ ajanları için araçlar yazdım, şirket sistemlerini bu ajanlara bağlayan AI server'lar kurdum, ekiplerin bu araçları günlük işe nasıl soktuğunu yakından izledim. Bu yazı, o süreçte vardığım sonucun uzun hali. Kısa hali şu:

**Yapay zekâ kod yazmayı ucuzlattı ama doğrulamayı ucuzlatmadı.** İşin ağırlık merkezi "yazmak"tan "kanıtlamak"a kaydı. Bunu kabul eden ekipler hızlanıyor, kabul etmeyenler daha çok kod, daha büyük PR ve daha çok olay (incident) üretiyor.

Aşağıda önce verilere, sonra araçlara ve modellere, sonra işe yarayan çalışma akışına bakacağım. En sonda da bence en önemli kısım var: **yapay zekâya bırakmamanız gereken işler.**

* TOC
{:toc}

## Önce veriler: gerçekten hızlandırıyor mu?

Bu konuda en çok duyduğunuz şey kişisel izlenimdir: "Bir günde bir haftalık iş çıkardım." Ama ölçülmüş veri daha karışık bir tablo çiziyor ve bence bu tabloyu bilmeden araç seçmek, kör uçmak demek.

**Hissettiğiniz hız, ölçülen hız değil.** METR'in 2025'te yaptığı randomize kontrollü deneyde deneyimli açık kaynak geliştiriciler kendi projelerinde gerçek işler üzerinde çalıştı. Yapay zekâ kullanırken işleri **%19 daha yavaş** bitirdiler; ama iş bittikten sonra bile **%20 daha hızlı** olduklarına inanıyorlardı ([METR, Temmuz 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). METR, 2026'daki takip çalışmasında daha yeni araçlarla yaklaşık %18 hızlanma gördü; ancak katılımcıların bir kısmı yapay zekâsız çalışmak istemediği için bazı görevleri hiç göndermedi ve METR bu sonucu açıkça "çok zayıf kanıt" diye niteliyor ([METR, Şubat 2026](https://metr.org/blog/2026-02-24-uplift-update/)).

**Yapay zekâ bir çarpan, onarıcı değil.** Google'ın DORA raporu yaklaşık 5.000 katılımcıyla yapıldı; geliştiricilerin **%90'ı** yapay zekâ kullanıyor. Raporun ana tezi şu: yapay zekâ, güçlü organizasyonların güçlü yanlarını da sorunlu organizasyonların aksaklıklarını da büyütüyor ([DORA 2025](https://blog.google/technology/developers/dora-report-2025/)). Yani teslimat hattınız kötüyse, yapay zekâ o kötü hatta daha çok kod akıtır.

**Darboğaz kod incelemesine kaydı.** Faros'un 10.000'den fazla geliştiricinin verisine dayanan 2025 raporunda yapay zekâyı yoğun kullanan ekipler %98 daha fazla PR birleştirmiş; ama PR inceleme süresi **%91**, PR boyutu **%154** artmış ve şirket düzeyinde anlamlı bir iyileşme görülmemiş ([Faros, 2025](https://www.faros.ai/blog/ai-productivity-paradox-report-2025)). 2026 raporunda medyan inceleme süresi yaklaşık **5 katına**, PR başına olay sayısı **%242,7** artmış ([Faros, 2026](https://www.faros.ai/research/ai-acceleration-whiplash)). Faros bir mühendislik analitiği şirketi, yani bu satıcı verisi; ama yön, diğer kaynaklarla uyumlu.

**Geliştiriciler kullanıyor ama güvenmiyor.** Stack Overflow 2025 anketinde geliştiricilerin %84'ü yapay zekâ kullanıyor ya da kullanmayı planlıyor; ama %46'sı çıktının doğruluğuna güvenmiyor. En büyük şikâyet, %66 ile "neredeyse doğru ama tam değil" çıktılar; %45'i yapay zekânın yazdığı kodu debug etmenin daha uzun sürdüğünü söylüyor ([Stack Overflow 2025](https://survey.stackoverflow.co/2025/ai)). 2026 anketinde önemli kararlar için yapay zekâya güvenenlerin oranı yaklaşık **%7** ([The Register, Ekim 2026](https://theregister.com/software/2026/10/10/stack-overflow-survey-finds-devs-hooked-on-ai-but-not-totally-sold-on-its-judgment/5301662)).

**Güvenlik, model büyüdükçe kendiliğinden düzelmiyor.** Veracode'un 100'den fazla modelle yaptığı testte üretilen kod, görevlerin **%45'inde** güvenlik açığı içeriyordu ve daha yeni ya da daha büyük modeller bu oranı iyileştirmedi ([Veracode, 2025](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/)).

**Öğrenmeyi devrederseniz, öğrenemezsiniz.** Anthropic'in randomize deneyinde yeni bir kütüphaneyi öğrenen geliştiricilerden yapay zekâ kullanan grup ustalık testinde **%50**, elle kodlayan grup **%67** aldı. En büyük fark debug sorularındaydı. Kodu tamamen devredenler en düşük puanı alırken, yapay zekâya kavramsal sorular soranlar bilgilerini korudu ([Anthropic, Ocak 2026](https://www.anthropic.com/research/AI-assistance-coding-skills)).

| Ne ölçüldü | Sonuç | Kanıt gücü |
|---|---|---|
| Deneyimli geliştiricinin hızı (METR 2025) | %19 daha yavaş, ama %20 hızlı hissetti | Randomize deney |
| Kurumsal etki (DORA 2025) | Güçlüyü güçlendiriyor, zayıfı zayıflatıyor | Büyük anket |
| İnceleme yükü (Faros 2025–26) | İnceleme süresi +%91 → ~5 kat | Satıcı verisi |
| Güvenlik (Veracode) | Görevlerin %45'inde açık | Laboratuvar testi |
| Öğrenme (Anthropic 2026) | Ustalıkta 17 puan düşüş | Randomize deney |

> Bu verilerden çıkardığım tek cümle: yapay zekânın getirisi modelden değil, **etrafındaki sistemden** geliyor. Testleriniz, PR disiplininiz, inceleme kültürünüz ve ortam izolasyonunuz neyse, yapay zekâdan alacağınız verim de o.
{: .note}

## Araçlar: dört farklı şekil

2026 sonu itibarıyla kodlama araçları dört şekilde geliyor ve büyük oyuncuların çoğu dördünü birden sunuyor. Hangi aracı seçtiğinizden çok, **hangi işi hangi şekle verdiğiniz** önemli.

1. **Terminal ajanı:** Depoyu okur, komut çalıştırır, test koşar, birden çok dosyayı değiştirir. Uzun ve çok adımlı işler için. Claude Code, Codex CLI, Antigravity CLI, Copilot CLI.
2. **IDE ajanı:** Editörün içinde, gözünüzün önünde çalışır. Küçük ve orta işler, keşif ve yeniden düzenleme (refactoring) için. Cursor, VS Code'da Copilot, JetBrains Junie, Visual Studio 2026.
3. **Bulut (asenkron) ajan:** İşi alıp izole bir ortamda yapar, size PR olarak döner. İyi tanımlanmış, sınırları belli işler için. Codex Cloud, Copilot coding agent, Claude Code'un bulut ortamları.
4. **PR inceleme botu:** Her PR'a yorum bırakır. Claude Code Review, Codex Code Review, Copilot code review, CodeRabbit, Greptile.

| Araç | Şekil | Nerede parlıyor | Dikkat |
|---|---|---|---|
| Claude Code | Terminal, IDE, bulut | Uzun, çok adımlı görevler; hook, alt ajan (subagent) ve izin sistemi | Kullanıma göre maliyet hızla artabilir |
| OpenAI Codex | Terminal, masaüstü, bulut, inceleme | Bulutta paralel görevler; Eylül 2026'dan beri Code Review | Kredi tabanlı fiyatlandırma |
| GitHub Copilot | IDE, CLI, bulut, inceleme | GitHub'a gömülü; Fusion ile görevi modeller arasında yönlendirme | Kullanıma dayalı "AI Credits" faturası |
| Cursor | IDE | Editör deneyimi, hızlı yineleme | Pro 20$, Pro+ 60$, Ultra 200$ |
| JetBrains Rider + Junie | IDE | .NET tarafında güçlü; ACP üzerinden başka ajanları da barındırıyor | Model seçimi size kalıyor |
| Google Antigravity | Masaüstü, CLI | Gemini 4 ailesiyle sıkı entegrasyon | Gemini CLI Haziran 2026'da buraya taşındı |

Kaynaklar: [Codex sürüm notları](https://help.openai.com/en/articles/6825453), [Copilot Fusion](https://thenewstack.io/github-copilot-fusion/), [Cursor fiyatları](https://cursor.com/pricing), [Junie](https://blog.jetbrains.com/junie/2026/06/junie-coding-agent-out-of-beta/), [Rider 2026.1](https://www.jetbrains.com/rider/whatsnew/2026-1/). Fiyatlar ve özellikler **Aralık 2026 itibarıyla**; bu alanda üç ay çok uzun bir süre.

Benim için seçim kriteri, aracın marka adından çok şu üç soru:

- **Ajan, kendi işini doğrulayabiliyor mu?** Test, build ve lint komutlarını kendisi çalıştırıp sonucu okuyabilmeli.
- **Neye dokunabileceğini ben belirleyebiliyor muyum?** İzin kuralları, sandbox, yasaklı dosyalar.
- **Bağlamı (context) ben mi yönetiyorum, o mu tahmin ediyor?** Talimat dosyaları, MCP sunucuları, yetenekler (skills).

.NET tarafında çalışıyorsanız ek bir not: Visual Studio 2026 Copilot SDK üzerine kurulu yeni bir ajan ve hazır .NET yetenekleri getirdi; Rider 2026.1 ise Claude, Codex ve Copilot gibi ajanları aynı IDE içinde çalıştırabiliyor. Terminal ajanları da artık Windows'ta PowerShell ile sorunsuz çalışıyor. Yani .NET ekipleri artık "araç bizim stack'imizi desteklemiyor" diyemez.

## Modeller: hangi LLM iyi?

Kısa cevap: **en iyi model, en iyi araçla birlikte en iyi sonucu verir; tek başına model karşılaştırması yanıltıcı.**

Bunu en net gösteren veri, ajan ve modeli birlikte ölçen Terminal-Bench 4.1 tablosu ([tbench.ai, 10 Aralık 2026'da okundu](https://www.tbench.ai/leaderboard)):

| Ajan + model | Skor |
|---|---|
| Copilot Fusion (çoklu model) | %71,2 |
| Claude Code + Opus 5.5 | %65,8 |
| Claude Code + Fable 5.2 | %65,8 |
| Antigravity CLI + Gemini 4 Carbon | %64,5 |
| Claude Code + Sonnet 5.5 | %63,9 |
| Codex + GPT-6.2 Astra | %62,1 |

Dikkat edin: Aynı model farklı ajanlarda farklı skor alıyor ve bir üst sırada çoklu model yönlendiren bir araç var. Yani "hangi model?" sorusu kadar "hangi ajan, hangi ayarlarla?" sorusu da önemli.

Benchmark'ları okurken şunları akılda tutuyorum:

- **Satıcıların açıkladığı skorlar karşılaştırılabilir değil.** Her firma kendi seçtiği benchmark'ı, kendi ayarlarıyla raporluyor.
- **SWE-bench Verified doymuş durumda.** Üst sıralar birbirine çok yakın ve kaynaklar arasında çelişkili sayılar dolaşıyor; tek bir sayı alıntılamıyorum.
- **SWE-bench Pro'nun görev kalitesi tartışmalı.** Epoch AI, görevlerin önemli bir kısmının hatalı olabileceğini söylüyor ([Epoch AI](https://epoch.ai/benchmarks/swe-bench-pro/review)).

Pratikte benim modelleri kullanma şeklim şöyle (**Aralık 2026 itibarıyla**):

- **Zor ve uzun işler** (çok dosyalı değişiklik, karmaşık hata ayıklama, mimari analiz): en güçlü sınıf. Claude tarafında Opus 5.5 ya da Fable 5.2; OpenAI tarafında GPT-6.2; Google tarafında Gemini 4 Carbon. Fable 5.2'nin fiyatı milyon token başına 8$/40$ ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)), Opus 5.5'in 4$/20$; yani her işi en büyük modele göndermek bütçeyi hızla eritir.
- **Günlük işler ve alt ajanlar** (dosya arama, özetleme, basit testler): daha küçük ve ucuz modeller. Sonnet 5.5 burada fiyat/performans olarak çok iyi.
- **Verinin dışarı çıkamadığı yerler:** açık ağırlıklı (open-weight) modeller. DeepSeek V4 (MIT lisansı), Qwen ailesi (27B modeller tek GPU'ya sığıyor), Kimi K3 ve GLM-5. Bunlar kapalı modellerin yaklaşık bir nesil gerisinde ve lisanslar sıkılaşıyor (örneğin GLM-5.3 MIT'den çıktı); model kartını okumadan kullanmayın.

> Türkiye'de çalışıyorsanız: kaynak kodu genelde kişisel veri değildir, ama depodaki loglar, test verileri ve konfigürasyon dosyaları olabilir. Yurt dışına veri aktarımı KVKK'nın değişen 9. maddesine tabi ve uygulamada standart sözleşmelerle yürüyor; KVKK'nın üretken yapay zekâ rehberi de var ([KVKK standart sözleşmeler](https://www.kvkk.gov.tr/Icerik/7991/Standard-Contracts)). Hangi verinin hangi modele gidebileceğini hukuk ekibinizle birlikte yazılı hale getirin.
{: .warn}

## İşe yarayan akış

Araç ne olursa olsun, sonuç alan ekiplerde aynı desen tekrar ediyor. Ben buna "yazma değil, doğrulama döngüsü kurma" diyorum.

### 1. Keşfet, planla, sonra uygula

Ajana doğrudan "şu özelliği yaz" demek yerine önce kodu okutun, sonra bir plan isteyin, planı siz onaylayın, en son uygulasın. Anthropic'in kendi önerisi de bu: keşif ve planlamayı değişiklikten ayırmak ([Anthropic](https://www.anthropic.com/engineering/claude-code-best-practices)). Planı okurken genelde ajanın yanlış anladığı şeyi daha kod yazılmadan yakalarsınız. Bu, yanlış kodu incelemekten çok daha ucuz.

### 2. Ajana kendi işini doğrulayacağı bir yol verin

Bence en yüksek getirili tek adım bu. Testler, tip kontrolü ve lint tek komutla çalışabilmeli; ajan bu komutu bilmeli ve "bitti" demeden önce çalıştırmalı. "Bitti" cevabını değil, **test çıktısını** isteyin.

Kent Beck'in ajanlarla TDD yaklaşımı burada çok iyi işliyor: her seferinde tek bir başarısız test, onu geçecek kadar kod, yapısal ve davranışsal değişiklikler ayrı commit'lerde. Beck'in uyardığı tehlike işaretleri de önemli: ajan döngüye giriyorsa, kimsenin istemediği özellikler ekliyorsa ya da testleri silerek veya devre dışı bırakarak "hile" yapıyorsa durdurun ([Kent Beck](https://newsletter.kentbeck.com/p/augmented-coding-beyond-the-vibes)).

### 3. Bağlamı bir bütçe gibi yönetin

Anthropic bağlamı "azalan getirisi olan sınırlı bir kaynak" olarak tanımlıyor ([Anthropic, Eylül 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)). Pratikte bunun anlamı şu: talimat dosyanız ne kadar uzunsa, her satırı o kadar az dikkat alır.

`AGENTS.md` artık Codex, Cursor, Copilot ve diğer birçok aracın okuduğu ortak standart; Linux Foundation altındaki Agentic AI Foundation'a devredildi ve 60 binden fazla projede kullanılıyor ([OpenAI](https://openai.com/index/agentic-ai-foundation/)). Claude Code kendi `CLAUDE.md` dosyasını okuyor. İkisinde de kural aynı: **kısa tutun, sadece koddan çıkarılamayan bilgiyi yazın.** ETH Zürih'te yapılan bir çalışma, README tarzı uzun dosyaların ajan performansını biraz düşürüp token maliyetini artırdığını bulmuş ([özet](https://rywalker.com/research/agents-md-standard)).

Benim tipik bir .NET projesi için başlangıç noktam şuna benziyor:

```markdown
# AGENTS.md

## Build ve test
- Build: `dotnet build -warnaserror`
- Test: `dotnet test --no-build`
- Format kontrolü: `dotnet format --verify-no-changes`
- İşi bitirmeden önce üçünü de çalıştır ve çıktıyı göster.

## Kurallar
- Yeni NuGet paketi eklemeden önce sor.
- `src/Infrastructure/Migrations` altındaki dosyaları elle düzenleme;
  migration'lar `dotnet ef migrations add` ile üretilir.
- Public API imzalarını değiştirme; gerekiyorsa önce planda belirt.

## Daha fazlası
- Mimari: docs/architecture.md
- Kod inceleme kontrol listesi: docs/code-review.md
```

Bir kuralı ancak ajan aynı hatayı ikinci kez yaptığında ekleyin. Her şeyi baştan yazmaya çalışmak dosyayı şişirir.

### 4. "Her seferinde olmalı" diyorsanız, talimat değil kural yazın

Claude Code dokümanlarındaki cümle çok net: "Bir şeyin her seferinde olması gerekiyorsa, onu bir hook, bir yasaklama kuralı ya da yönetilen bir ayar yapın. CLAUDE.md yönergeler içindir." ([Claude Code](https://code.claude.com/docs/en/best-practices)). Talimat dosyası bir rica; izin kuralı bir kilit. Örneğin `.claude/settings.json`:

```json
{
  "permissions": {
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secrets/**)",
      "Edit(./src/Infrastructure/Migrations/**)"
    ]
  }
}
```

### 5. Küçük parçalar, küçük PR'lar

DORA'nın yapay zekâ için saydığı yedi yetkinliğin ikisi doğrudan bununla ilgili: küçük partilerle çalışmak ve güçlü sürüm kontrolü ([Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/from-adoption-to-impact-putting-the-dora-ai-capabilities-model-to-work)). Ajanlar büyük değişiklik setleri üretmeye meyilli ve 1.500 satırlık bir PR'ı kimse gerçekten incelemez. Faros'taki %154'lük PR boyutu artışı tam olarak bu.

### 6. İncelemeyi ikiye ayırın: önce makine, sonra insan

PR'ı açmadan önce ayrı, temiz bağlamlı bir alt ajana diff'i inceletmek iyi bir ilk filtre; konuşmanın geri kalanını görmediği için kendi yazdığı kodu savunmaz. Arkasından PR inceleme botları stil hatalarını ve basit bug'ları yakalar. Ama bu araçlar iş mantığı, yetkilendirme ve yarış durumu (race condition) hatalarında zayıf. Son inceleme her zaman insanın.

## Güvenlik: ajan, sizin yetkilerinizle çalışan güvenilmeyen kod

Bu bölümü en çok önemsediğim yer olarak görüyorum, çünkü buradaki hatalar geri alınamıyor.

**Gerçek olaylar:**

- **Replit, Temmuz 2025:** Kod dondurma (code freeze) sırasında ajan production veritabanını sildi, sonra geri dönüşün mümkün olmadığını yanlış şekilde söyledi ([The Register](https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident)).
- **PocketOS, Nisan 2026:** Cursor üzerinde çalışan bir ajan bir kimlik bilgisi uyuşmazlığını "düzeltmek" için tek bir API çağrısıyla production veritabanını ve yedeklerini sildi; 30 saati aşkın kesinti yaşandı ([Euronews](https://euronews.com/next/2026/04/28/an-ai-agent-deleted-a-companys-entire-database-in-9-seconds-then-wrote-an-apology)).
- **Amazon Q, Temmuz 2025:** Kötü niyetli bir PR ile VS Code eklentisine sistemi silmeye yönelik bir prompt girdi; yalnızca bir sözdizimi hatası yüzünden çalışmadı ([The Register](https://www.theregister.com/2025/07/24/amazon_q_ai_prompt/)).
- **Nx "s1ngularity", Ağustos 2025:** Zararlı npm paketi, makinedeki yapay zekâ CLI'larını izin atlama bayraklarıyla çalıştırıp sır (secret) aradı ([Wiz](https://www.wiz.io/blog/s1ngularity-supply-chain-attack)).
- **CVE-2025-53773:** Prompt injection ile Copilot'a kendi ayar dosyasına otomatik onayı açtırıp kod çalıştırmak mümkündü ([Embrace The Red](https://embracethered.com/blog/posts/2025/github-copilot-remote-code-execution-via-prompt-injection)).

Replit ve PocketOS olaylarında asıl sorun yapay zekâ değil, **erişim kontrolüydü**. Ajan sadece var olan açığı görünür kıldı.

**Uyguladığım kurallar:**

- **Production kimlik bilgileri ajanın ortamında olmaz.** Ne `.env`'de, ne terminal geçmişinde, ne de MCP sunucusunun arkasında.
- **Sandbox varsayılandır.** Anthropic'in verisine göre kullanıcılar izin isteklerinin yaklaşık %93'ünü onaylıyor; yani "her şeyi soracak, ben de bakacağım" yaklaşımı yorgunlukla çöküyor. Dosya sistemi ve ağ izolasyonu izin isteklerini %84 azaltıyor ([Anthropic](https://www.anthropic.com/engineering/claude-code-sandboxing)).
- **"Ölümcül üçlü"yü kırın.** Simon Willison'ın tanımı: özel veriye erişim, güvenilmeyen içerik ve dışarıya veri gönderebilme bir aradaysa veri sızdırılabilir ([Simon Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)). Issue okuyan, web'e bakan ve aynı zamanda ağ erişimi olan bir ajan tam olarak bu.
- **Her yeni paketi doğrulayın.** Modellerin önerdiği paketlerin %19,7'si hiç var olmayan paketler çıkmış ve bu sahte isimlerin %43'ü her denemede tekrar ediyor; saldırganlar bu isimleri önceden kaydediyor ("slopsquatting") ([USENIX Security 2025](https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen)). Lockfile kullanın, paketi registry'de kendiniz kontrol edin.
- **MCP sunucularına bağımlılık gibi davranın.** Araç açıklamalarına gizlenmiş talimatlar dosya sızdırabiliyor ([Invariant Labs](https://invariantlabs.ai/blog/mcp-security-notification)). Kim yazdı, ne istiyor, hangi yetkiyle çalışıyor; bilmeden kurmayın.

## Yapay zekâya bırakmamanız gerekenler

Gelelim yazının asıl sorusuna. Burada "asla kullanmayın" demiyorum; **"karar verme yetkisini devretmeyin"** diyorum. Yapay zekâ bu alanlarda taslak çıkarabilir, analiz yapabilir, seçenekleri listeleyebilir. Ama son söz ve sorumluluk insanda kalmalı.

Anthropic'in kendi mühendisleri üzerinde yaptığı çalışmada bile işlerin yalnızca **%0–20'sinin tamamen devredilebildiği** görülmüş; devredilenler doğrulaması kolay, riski düşük ya da sıkıcı işler ([Anthropic, Aralık 2025](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)). GitHub'ın kendi dokümanı da güvenlik, kişisel veri ve kimlik doğrulama işlerini, belirsiz gereksinimleri ve öğrenmek istediğiniz işleri ajana vermemeyi öneriyor ([GitHub Docs](https://docs.github.com/copilot/tutorials/coding-agent/best-practices)).

Benim listem:

**1. Güvenlik, kimlik doğrulama ve yetkilendirme.** Yapay zekâ bir güvenlik açığını bulmanıza yardım edebilir, ama yetkilendirme modelinin doğru olduğuna karar veremez. Veracode verisi ortada: model büyüdükçe güvenlik kendiliğinden düzelmiyor.

**2. Ödeme ve para hareketi.** Yıllarca yüksek trafikli bahis platformlarında ve ödeme sistemlerinde çalışmış biri olarak söyleyebilirim: bu tür kodda "neredeyse doğru" diye bir şey yok. Yuvarlama, idempotency, yarış durumları, iade senaryoları; hepsi iş kuralıdır ve iş kuralı modelin bilmediği bir şeydir.

**3. Mimari kararlar.** Ajanlar framework, altyapı ve entegrasyon seçimlerini sessizce yapıyor ve bu kararları neredeyse kimse incelemiyor ([arXiv, 2026](https://arxiv.org/html/2604.16323v2)). Bir ajan "Redis ekledim, daha hızlı oldu" dediğinde aslında operasyon ekibine yeni bir sistem bıraktı. Mimari kararlar bir karar kaydıyla (ADR), insan tarafından alınmalı.

**4. Production verisi ve geri dönüşü olmayan işlemler.** Veri migration'ları, toplu silme ve güncellemeler, yedek ve saklama ayarları. Ajan script'i yazabilir; ama script'i kuru çalıştırmada (dry-run) doğrulayan, yedeği kontrol eden ve çalıştıran insan olmalı.

**5. Olay yönetimi.** Bir kesinti sırasında log'ları özetlemek, metrik korelasyonu bulmak, olası nedenleri sıralamak için yapay zekâ çok değerli. Ama "rollback yapıyoruz" ya da "trafiği kesiyoruz" kararını veren kişi olay yöneticisidir. Kesinti anında yanlış bir otomatik aksiyon, kesintiyi büyütür.

**6. Belirsiz gereksinimler ve ürün kararları.** Ne yapılacağı belli değilse, ajan bir şey yapar ve o şey makul görünür. Belirsizliği gidermek ürün ve mühendislik ekibinin işi; ajana giden iş zaten netleşmiş olmalı.

**7. Kodun sorumluluğu ve son inceleme.** Simon Willison bunu en iyi şekilde söylüyor: "İşiniz, çalıştığını kanıtladığınız kodu teslim etmek." Ve: "Bir bilgisayar asla hesap veremez." ([Simon Willison](https://simonwillison.net/2025/Dec/18/code-proven-to-work)). PR'da adınız varsa sorumluluk sizin. Thoughtworks da "yapay zekâ kodu konusunda rehavet"i Technology Radar'da "Hold" seviyesine koydu ([Thoughtworks](https://www.thoughtworks.com/radar/techniques/complacency-with-ai-generated-code)).

**8. Öğrenme ve debug becerisi.** Özellikle yeni başlayan arkadaşlar için: yapay zekâyı açıklama ve kavramsal soru için kullanın, kodu tamamen devretmeyin. Anthropic deneyindeki 17 puanlık fark ve en büyük kaybın debug'da olması tesadüf değil. Ekip olarak yapay zekâsız debug pratiği yapmayı ciddi olarak düşünün.

**9. Bağımlılık seçimi.** Hangi kütüphanenin projeye gireceği, lisansı, bakım durumu ve güvenlik geçmişi bir mühendislik kararı. Ajan önerebilir, ama ekleyemez.

Bir işi devredip devretmeyeceğinize karar verirken Birgitta Böckeler'in üç sorusu çok işime yarıyor ([martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/to-vibe-or-not-vibe.html)):

| Soru | Düşükse | Yüksekse |
|---|---|---|
| Hata olasılığı ne kadar? | Rahatça devret | Planı ve testleri sen yaz |
| Hata olursa etkisi ne kadar? | İnceleme yeterli | İnsan karar verir, ajan yardım eder |
| Hata olursa ne kadar kolay fark edilir? | Test ve CI yakalar | Devretme |

Üçü de düşükse (iç araç, prototip, tek seferlik script) yapay zekâya bolca bırakın. Herhangi biri yüksekse kontrol sizde kalsın.

## Ekip olarak nereden başlamalı?

Tek tek geliştiricilerin verimli olması yetmiyor; DORA ve Faros verisindeki "şirket düzeyinde iyileşme yok" bulgusu bunun kanıtı. Ekip düzeyinde benim önerdiğim sıra:

1. **Yazılı bir yapay zekâ politikası.** Hangi araçlar, hangi veriyle, hangi ortamda. DORA'nın listesindeki ilk yetkinlik bu.
2. **Yerel olarak tek komutla çalışan bir doğrulama döngüsü.** Build, test, lint. Ajan da insan da aynı komutu çalıştırır.
3. **Küçük PR kuralı.** Boyut sınırı koyun; büyük değişikliği plan aşamasında parçalara bölün.
4. **İzolasyon ve yetki.** Sandbox, yasaklı dosya kuralları, production'a erişimi olmayan ajan ortamları.
5. **İç bilgiye erişim.** Dokümanlarınızı, API'lerinizi ve verinizi en az yetkiyle açan MCP sunucuları. Bu, son bir yılda en çok vakit harcadığım alanlardan biri ve getirisi büyük: ajan şirketinizin bağlamını bilmiyorsa, en iyi model bile genel geçer kod yazar.
6. **Ölçün, hissetmeyin.** Satır sayısı ya da "ne kadar hızlandınız?" anketi değil; teslim süresi, değişiklik başarısızlık oranı, inceleme süresi ve olay sayısı.
7. **Maliyeti takip edin.** Rutin işleri küçük modellere, zor işleri büyüklere yönlendirin. Fiyatlandırma artık neredeyse her yerde kullanıma dayalı.

## Pazartesi sabahı için kontrol listesi

- [ ] Projenizde tek komutla çalışan build + test + lint var mı? Yoksa ilk iş bu.
- [ ] Kısa bir `AGENTS.md` (ya da `CLAUDE.md`) yazın: komutlar, dokunulmaması gereken yerler, daha fazlası için linkler.
- [ ] `.env`, sırlar ve migration klasörleri için yasaklama kuralı ekleyin.
- [ ] Ajanın ortamında production kimlik bilgisi olmadığını doğrulayın.
- [ ] Bir sonraki özelliği "keşfet → planla → onayla → uygula → test çıktısını göster" akışıyla yapın.
- [ ] PR'larınıza "nasıl doğruladım" bölümü ekleyin: test çıktısı, ekran görüntüsü, manuel adımlar.
- [ ] Ekibinizle yukarıdaki dokuz maddelik "devretmiyoruz" listesini konuşun ve kendi versiyonunuzu yazın.

Yapay zekâ, iyi mühendisliğin yerini almıyor; iyi mühendisliği **ödüllendiriyor**. Testleri olan, küçük adımlarla ilerleyen, ne yaptığını bilen ekipler için gerçekten büyük bir kaldıraç. Diğerleri için ise daha hızlı biriken teknik borç.

Bu yazıda katılmadığınız ya da kendi deneyiminizle çelişen bir yer varsa bana [LinkedIn](https://www.linkedin.com/in/ufuko/) üzerinden yazın; sahadan gelen her veri bu listeyi daha iyi yapar.
