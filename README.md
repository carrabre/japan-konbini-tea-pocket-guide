# Japan Konbini & Vending Machine Tea Pocket Guide

[![Release v1.0.0](https://img.shields.io/github/v/release/carrabre/japan-konbini-tea-pocket-guide?label=Download%20Lockscreen%20%26%20PDF&color=2e4427)](https://github.com/carrabre/japan-konbini-tea-pocket-guide/releases/latest)
[![Bottles: 13 Verified](https://img.shields.io/badge/bottles-13%20verified%20PET%20teas-48663b)](#verified-konbini-bottles)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-informational)](LICENSE)

A crisp, offline-ready cheat sheet for reading Japanese convenience store (7-Eleven, Lawson, FamilyMart) and vending-machine PET tea bottles in seconds — spot **unsweetened (`無糖`)**, **caffeine-free (`カフェインゼロ` / `麦茶`)**, **strong (`濃茶`)**, **roasted (`ほうじ茶`)**, and **hot orange-cap bottles and the red and blue vending labels** without guessing.

- **Phone Lock-Screen Cheat Sheet (`1080×1920` PNG, top clock safe-zone):** [`japan-konbini-tea-lockscreen.png`](https://github.com/carrabre/japan-konbini-tea-pocket-guide/releases/latest/download/japan-konbini-tea-lockscreen.png)
- **1-Page Printable Pocket Card (US Letter PDF, center-fold friendly):** [`japan-konbini-tea-pocket-card.pdf`](https://github.com/carrabre/japan-konbini-tea-pocket-guide/releases/latest/download/japan-konbini-tea-pocket-card.pdf)
- **Full Illustrated Bottled Tea Guide:** [Japanese Bottled Tea Guide — Prefectures](https://www.prefecturestea.com/learn/japanese-bottled-tea-guide)
- **Decode Any Japanese Tea Label:** [Japanese Tea Label Decoder](https://www.prefecturestea.com/japanese-tea-label-decoder)
- **Practice Label Kanji:** [Daily Japanese Tea Label Quiz](https://www.prefecturestea.com/japanese-tea-label-quiz)
- **Study Offline with Anki (91 Cards):** [`carrabre/japanese-tea-kanji-anki`](https://github.com/carrabre/japanese-tea-kanji-anki)
- **Plan the Rest of the Trip:** [Japan Tea Travel Guide](https://www.prefecturestea.com/japan-tea-travel-guide)
- **2027 Japan Travel & Konbini Companion Tools:** [Japan 1% Food Tax Guide (2027)](https://www.prefecturestea.com/japan-food-tax-1-percent-2027) · [Bring Back From Japan Customs Checker](https://www.prefecturestea.com/bring-back-from-japan) · [All Japan Travel Tools](https://www.prefecturestea.com/japan-travel-tools)
- **Convert a Best-Before Stamp or Reiwa Year:** [Japanese Expiration Date & Reiwa Year Converter](https://www.prefecturestea.com/japanese-tea-expiration-calculator)

---

## Preview — Phone Lock-Screen Cheat Sheet (`1080×1920`)

Designed with a clean top safe-zone (`y: 0–340 px`) for the iPhone/Android lock-screen clock and date, plus a centered footer URL clear of lock-screen corner buttons.

<p align="center">
  <img src="dist/japan-konbini-tea-lockscreen.png" alt="Japan Konbini and Vending Machine Tea Lock-Screen Cheat Sheet" width="420" />
</p>

---

## Essential Konbini Bottle Kanji Cheat Table

| Kanji / Label | Reading | Meaning | Konbini & Vending Tip |
| --- | --- | --- | --- |
| **無糖** | *Mutō* (むとう) | **Unsweetened** | Zero sugar added — standard for Japanese green, barley, and oolong PET bottles. |
| **カフェインゼロ** | *Kafein zero* | **Caffeine-Free** | Labeled `0 mg` or `<1 mg / 100 ml` (e.g., Kirin Namacha Caffeine Free, Oi Ocha Caffeine Zero). |
| **濃茶 / 濃い茶** | *Koicha* (こいちゃ) | **Strong / Bold** | Higher catechins and caffeine (e.g., Oi Ocha Koi-cha: `20 mg / 100 ml`, `~120 mg / 600 ml`). |
| **ほうじ茶** | *Hojicha* (ほうじちゃ) | **Roasted Green Tea** | Toasty amber tea — **NOT caffeine-free**! Bottled Oi Ocha Hojicha lists `13 mg / 100 ml` (`~78 mg`). |
| **麦茶 / むぎ茶** | *Mugicha* (むぎちゃ) | **Barley Tea (0 mg)** | Roasted barley grain infusion (not *Camellia sinensis*). Easiest naturally `0 mg` bottle anywhere in Japan. |
| **玄米茶** | *Genmaicha* (げんまいちゃ) | **Brown Rice Tea** | Green tea + toasted rice — lowest caffeine among standard green tea bottles (`5 mg / 100 ml`, `~30 mg`). |
| **抹茶入り** | *Matcha-iri* (まっちゃいり) | **Matcha-Added** | Leaf tea blended with matcha for fuller body and slight natural cloudiness (e.g., Ayataka, Koi-cha). |
| **100ml当たり** | *Hyaku miririttoru atari* | **Per 100 ml** | Japanese nutrition panels report caffeine per 100 ml — multiply by **6** for a standard 600 ml bottle. |

---

## Hot & Cold Cues: Orange Cap and Vending Labels

- **HOT — Orange Cap (`あったか〜い`, red vending label):** An orange cap marks a PET bottle made for heated sale. Find these in the konbini heated case and under the red `あったか〜い` label on vending machines, where warm drinks are generally kept at around 55°C.
- **COLD — Blue Vending Label (`つめた〜い`):** Cold bottles have no cap color of their own; they keep the brand's regular cap. On vending machines the blue `つめた〜い` label marks cold drinks, and in a konbini they sit in the refrigerated case year-round.
- **A regular cap does not prove a bottle is cold:** Suntory, for one, does not use orange on bottles sold both cold and hot, so go by the heated case or the red label.

Sources: [Suntory Customer Center FAQ on orange caps](https://www.suntory.co.jp/customer/faq/001965.html) · [Japan Vending System Manufacturers Association on vending temperatures, quoted by Otona Answer](https://otonanswer.jp/post/101672/)

---

## Verified Konbini Bottles

All 13 bottles below are verified **unsweetened (`無糖`)** and exported cleanly in [`data/konbini-teas.json`](data/konbini-teas.json) and [`data/konbini-teas.csv`](data/konbini-teas.csv).

| Bottle | Japanese Label | Maker | Size | Verified Caffeine | Temp |
| --- | --- | --- | --- | --- | --- |
| **Oi Ocha Green Tea** | お～いお茶 緑茶 | Ito En | 600 ml | 13 mg / 100 ml (~78 mg / bottle) | Hot & Cold |
| **Oi Ocha Koi-cha (Bold)** | お～いお茶 濃い茶 | Ito En | 600 ml | 20 mg / 100 ml (~120 mg / bottle) | Hot & Cold |
| **Ayataka Green Tea** | 綾鷹 | Coca-Cola Japan | 525 ml / 650 ml | Contains caffeine (read bottle label) | Hot & Cold |
| **Ayataka Mineral Green Tea** | 綾鷹 ミネラル緑茶 | Coca-Cola Japan | 525 ml or 650 ml | 7 mg / 100 ml (~36.8 mg or ~45.5 mg) | Cold only |
| **Iyemon Green Tea** | 伊右衛門 | Suntory | 600 ml | Contains caffeine (read bottle label) | Hot & Cold |
| **Kirin Namacha** | キリン 生茶 | Kirin | 600 ml konbini / 555 ml vending | 10 mg / 100 ml (~60 mg / 600 ml) | Hot & Cold |
| **Kirin Namacha Caffeine Free** | 生茶 カフェインゼロ | Kirin | 430 ml | **0 mg** (labeled caffeine zero) | Cold only |
| **Oi Ocha Caffeine Zero** | お～いお茶 カフェインゼロ | Ito En | 470 ml | **Listed 0 g** (<1 mg / 100 ml) | Cold only |
| **Oi Ocha Hojicha** | お～いお茶 ほうじ茶 | Ito En | 600 ml | 13 mg / 100 ml (~78 mg / bottle) | Hot & Cold |
| **Oi Ocha Genmaicha** | お～いお茶 玄米茶 | Ito En | 600 ml | 5 mg / 100 ml (~30 mg / bottle) | Hot & Cold |
| **Kenko Mineral Mugicha** | 健康ミネラルむぎ茶 | Ito En | 650 ml | **0 mg** (naturally caffeine-free barley) | Hot & Cold |
| **Okinawa Pokka Sanpin Tea** | 沖縄ポッカ さんぴん茶 | Pokka Sapporo | 600 ml | 15 mg / 100 ml (~90 mg / bottle) | Cold only |
| **Ito En Oolong Tea** | 伊藤園 烏龍茶 | Ito En | 500 ml | 12 mg / 100 ml (~60 mg / bottle) | Hot & Cold |

---

## Machine-Readable Data

- [`data/konbini-teas.json`](data/konbini-teas.json) — Structured JSON with all 13 verified bottles, 7 kanji badges, hot and cold cues, and source references.
- [`data/konbini-teas.csv`](data/konbini-teas.csv) — UTF-8 (BOM) RFC 4180 CSV ready for Excel, Google Sheets, Notion, or travel notes.

---

## Rebuilding & Verifying from Source

Requires [Bun](https://bun.sh) and Japanese system fonts (e.g., Hiragino Sans / Hiragino Mincho ProN on macOS).

```bash
bun install
bun run build   # Generates dist/japan-konbini-tea-lockscreen.png & dist/japan-konbini-tea-pocket-card.pdf
bun run verify  # Verifies JSON/CSV counts, PNG dimensions (1080x1920), and pdf-lib PDF reloadability
```

---

## Companion Open-Data Suite & Interactive Tools (`CC-BY-4.0`)

- **Daily Japan Tea Map Quiz (Guess Today's Mystery Tea Prefecture):** [prefecturestea.com/daily-japan-tea-map-quiz](https://www.prefecturestea.com/daily-japan-tea-map-quiz)
- **Caffeine Half-Life & Sleep Cutoff Calculator:** [prefecturestea.com/caffeine-half-life-calculator](https://www.prefecturestea.com/caffeine-half-life-calculator)
- **Daily Caffeine Higher or Lower — Zero-Kanji 5-Round Game:** [prefecturestea.com/daily-caffeine-quiz](https://www.prefecturestea.com/daily-caffeine-quiz)
- **All Free Japanese Tea Tools & Zero-Tracking Embeds:** [prefecturestea.com/japanese-tea-tools](https://www.prefecturestea.com/japanese-tea-tools)

| Repository | Format & Deliverables | Interactive Companion |
| :--- | :--- | :--- |
| **[`carrabre/japan-konbini-tea-pocket-guide`](https://github.com/carrabre/japan-konbini-tea-pocket-guide)** *(this repo)* | 13 verified PET bottle teas JSON/CSV + `1080×1920` lock-screen PNG & printable pocket PDF | [Bottled Tea Guide](https://www.prefecturestea.com/learn/japanese-bottled-tea-guide) |
| **[`carrabre/japan-tea-regions-geo-data`](https://github.com/carrabre/japan-tea-regions-geo-data)** | 19 verified Japanese tea prefectures as RFC 7946 GeoJSON/CSV/JSON, 14-row Shincha harvest calendar & PNG/PDF atlas (`CC-BY-4.0`, [`v1.0.0`](https://github.com/carrabre/japan-tea-regions-geo-data/releases/tag/v1.0.0)) | [Interactive Tea Map](https://www.prefecturestea.com/japanese-tea-map) · [Daily Map Quiz](https://www.prefecturestea.com/daily-japan-tea-map-quiz) · [Embed Map](https://www.prefecturestea.com/embed/japan-tea-map) |
| **[`carrabre/caffeine-half-life-and-sleep-data`](https://github.com/carrabre/caffeine-half-life-and-sleep-data)** | EFSA 2h/4h/8h caffeine half-life decay matrix, 31-drink bedtime cutoff CSV/JSON, Python 3 CLI & PNG/PDF wall chart (`CC-BY-4.0`, [`v1.0.0`](https://github.com/carrabre/caffeine-half-life-and-sleep-data/releases/tag/v1.0.0)) | [Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) · [Embed Half-Life](https://www.prefecturestea.com/embed/caffeine-half-life) |
| **[`carrabre/japanese-tea-brewing-and-caffeine-data`](https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data)** | Verified brewing, caffeine, cultivar & matcha latte CSV/JSON + printable kitchen cheat-sheet PNG & PDF | [Brew Calculator](https://www.prefecturestea.com/japanese-tea-brew-calculator) · [Caffeine Calculator](https://www.prefecturestea.com/japanese-tea-caffeine-calculator) · [Embed Caffeine](https://www.prefecturestea.com/embed/caffeine-calculator) |
| **[`carrabre/japanese-tea-kanji-anki`](https://github.com/carrabre/japanese-tea-kanji-anki)** | 91-card Japanese tea label kanji Anki deck (`.apkg`) + CSV/TSV/JSON | [Label Quiz](https://www.prefecturestea.com/japanese-tea-label-quiz) · [Label Decoder](https://www.prefecturestea.com/japanese-tea-label-decoder) |
| **[`carrabre/japanese-tea-production-data`](https://github.com/carrabre/japanese-tea-production-data)** | 100-year MAFF tea production, tencha output, Kyoto price ratios & export CSV/JSON + Colab notebook | [Data Explorer](https://www.prefecturestea.com/data/japanese-tea-production) · [Embed Charts](https://www.prefecturestea.com/embed/tea-production-chart) |
| **[`carrabre/coffee-to-matcha-21-day-taper`](https://github.com/carrabre/coffee-to-matcha-21-day-taper)** | Printable 21-day coffee-to-matcha taper tracker PDF, visual checklist & caffeine CSV | [Switch Planner](https://www.prefecturestea.com/coffee-to-matcha-switch-planner) · [Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) |
| **[`carrabre/japanese-green-tea-cafe-operations-kit`](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit)** | Café & restaurant sencha lb/kg yields, 1–5 gal cold-brew batches, cost-per-cup CSV/JSON & US FDA compliance (`CC-BY-4.0`) | [Wholesale Hub](https://www.prefecturestea.com/wholesale) · [Embed Calculator](https://www.prefecturestea.com/embed/wholesale-calculator) |
| **[`carrabre/prefectures-tea-mcp`](https://github.com/carrabre/prefectures-tea-mcp)** | Free zero-key MCP server, CLI & Agent Skill for caffeine half-life, brewing, kanji & MAFF stats (`MIT`) | [All Tools & Embeds](https://www.prefecturestea.com/japanese-tea-tools) · [`llms.txt`](https://www.prefecturestea.com/llms.txt) |

**Free Printables & Machine-Readable Index on Prefectures Tea:** [Printable Tea Charts](https://www.prefecturestea.com/printable-tea-charts) · [Printable Japan Maps](https://www.prefecturestea.com/printable-japan-map) · [Seamless Japanese Patterns](https://www.prefecturestea.com/japanese-patterns) · [All Interactive Tools](https://www.prefecturestea.com/japanese-tea-tools) · [MAFF Open Data Explorer](https://www.prefecturestea.com/data/japanese-tea-production) · [`llms.txt`](https://www.prefecturestea.com/llms.txt) · [`ai-catalog.json`](https://www.prefecturestea.com/.well-known/ai-catalog.json)

---

## License

Released under **[Creative Commons Attribution 4.0 International (CC-BY-4.0)](LICENSE)**. You are free to share, print, and adapt these guides with attribution to [Prefectures Tea](https://www.prefecturestea.com/learn/japanese-bottled-tea-guide).
