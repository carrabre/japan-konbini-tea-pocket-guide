import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PDFDocument, PDFName, PDFString } from "pdf-lib";
import sharp from "sharp";

type KanjiBadge = {
	kanji: string;
	altKanji?: string;
	reading: string;
	romaji: string;
	meaning: string;
	shortNote: string;
};

type KonbiniBottle = {
	id: string;
	name: string;
	japaneseName: string;
	maker: string;
	sizeLabel: string;
	caffeineLabel: string;
	priceLabel?: string;
	ingredientsSummary: string;
	kanjiBadges: { kanji: string; meaning: string }[];
	unsweetened: boolean;
	caffeineFree: boolean;
	roasted: boolean;
	matchaAdded: boolean;
	soldHotOrangeCap: boolean;
	soldColdStandardCap: boolean;
	note: string;
};

type Dataset = {
	schemaVersion: string;
	generatedAt: string;
	license: string;
	sourceUrl: string;
	kanjiBadges: KanjiBadge[];
	bottles: KonbiniBottle[];
};

const DATA_PATH = resolve(import.meta.dir, "../data/konbini-teas.json");
const DIST_DIR = resolve(import.meta.dir, "../dist");
mkdirSync(DIST_DIR, { recursive: true });

const dataset = JSON.parse(readFileSync(DATA_PATH, "utf8")) as Dataset;
const bottleById = new Map(dataset.bottles.map((b) => [b.id, b]));

function esc(str: string): string {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

// Prefectures warm-paper Japanese editorial palette
const C = {
	paper: "#F6F2E9",
	paperSoft: "#EFEAE0",
	card: "#FFFFFF",
	rowAlt: "#FAF8F3",
	ink: "#1E1D1A",
	inkSoft: "#42403A",
	muted: "#6B675E",
	border: "#D5CFC3",
	borderLight: "#E5E0D5",
	moss: "#2E4427",
	leaf: "#48663B",
	leafWash: "#E7EFE0",
	leafBorder: "#BFD0B2",
	caffeineFree: "#235D4B",
	caffeineFreeWash: "#E4F2ED",
	hotText: "#B54414",
	hotFill: "#D45B24",
	hotWash: "#FCF1EA",
	hotBorder: "#E6BCA4",
	coldText: "#1D547E",
	coldFill: "#2C6A99",
	coldWash: "#EDF4FA",
	coldBorder: "#B4CEE2",
	roastText: "#7C4C1F",
	roastFill: "#8C5A2B",
	barleyFill: "#9B7024",
};

const FONT_SERIF = "'Hiragino Mincho ProN', 'YuMincho', serif";
const FONT_SANS = "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Helvetica Neue', sans-serif";
const FONT_MONO = "'Menlo', 'SF Mono', 'Hiragino Sans', monospace";

function capIconSvg(x: number, y: number, color: string, isHot: boolean): string {
	// Minimal architectural PET bottle cap + neck mark
	const ridgeLines = [8, 15, 22, 29, 36]
		.map(
			(dx) =>
				`<line x1="${x + dx}" y1="${y + 4}" x2="${x + dx}" y2="${y + 20}" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.6"/>`,
		)
		.join("");
	const badge = isHot
		? `<path d="M ${x + 15} ${y + 39} Q ${x + 17} ${y + 33} ${x + 15} ${y + 29}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>
		   <path d="M ${x + 22} ${y + 39} Q ${x + 24} ${y + 33} ${x + 22} ${y + 29}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>
		   <path d="M ${x + 29} ${y + 39} Q ${x + 31} ${y + 33} ${x + 29} ${y + 29}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>`
		: `<circle cx="${x + 22}" cy="${y + 34}" r="6" fill="none" stroke="${color}" stroke-width="2"/>
		   <line x1="${x + 22}" y1="${y + 26}" x2="${x + 22}" y2="${y + 42}" stroke="${color}" stroke-width="1.8"/>
		   <line x1="${x + 14}" y1="${y + 34}" x2="${x + 30}" y2="${y + 34}" stroke="${color}" stroke-width="1.8"/>`;
	return `
		<rect x="${x + 2}" y="${y + 2}" width="40" height="20" rx="4" fill="${color}"/>
		${ridgeLines}
		<rect x="${x}" y="${y + 21}" width="44" height="4" rx="1.5" fill="${color}" opacity="0.82"/>
		${badge}
	`;
}

function vendingLabelIconSvg(x: number, y: number, color: string): string {
	// Vending-machine temperature label (a printed strip, not a cap) with a cold mark below.
	// Cold bottles have no cap color of their own, so the cold cue is the blue つめた〜い label.
	return `
		<rect x="${x}" y="${y + 2}" width="44" height="20" rx="3" fill="${color}"/>
		<line x1="${x + 9}" y1="${y + 12}" x2="${x + 35}" y2="${y + 12}" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5,4.4"/>
		<circle cx="${x + 22}" cy="${y + 34}" r="6" fill="none" stroke="${color}" stroke-width="2"/>
		<line x1="${x + 22}" y1="${y + 26}" x2="${x + 22}" y2="${y + 42}" stroke="${color}" stroke-width="1.8"/>
		<line x1="${x + 14}" y1="${y + 34}" x2="${x + 30}" y2="${y + 34}" stroke="${color}" stroke-width="1.8"/>
	`;
}

// ============================================================================
// 1. LOCK-SCREEN CHEAT SHEET (1080 x 1920)
// ============================================================================
function buildLockscreenSvg(): string {
	const W = 1080;
	const H = 1920;
	const M = 54; // outer horizontal margin
	const CW = W - M * 2; // 972 px

	// Top 8 verified bottles chosen for maximum konbini utility & diversity
	const top8Specs: {
		id: string;
		caffeineShort: string;
		sweetnessNote: string;
		isZero?: boolean;
		isWarn?: boolean;
	}[] = [
		{
			id: "oi-ocha-green",
			caffeineShort: "13 mg / 100 ml (~78 mg)",
			sweetnessNote: "Unsweetened · classic green tea",
		},
		{
			id: "oi-ocha-koicha",
			caffeineShort: "20 mg / 100 ml (~120 mg)",
			sweetnessNote: "Unsweetened · bold + matcha",
		},
		{
			id: "kirin-namacha",
			caffeineShort: "10 mg / 100 ml (~60 mg)",
			sweetnessNote: "Unsweetened · soft fresh-leaf",
		},
		{
			id: "ayataka-standard",
			caffeineShort: "Contains caffeine (see label)",
			sweetnessNote: "Unsweetened · matcha-added",
		},
		{
			id: "oi-ocha-hojicha",
			caffeineShort: "13 mg / 100 ml (~78 mg)",
			sweetnessNote: "Unsweetened · roasted (NOT 0 mg)",
			isWarn: true,
		},
		{
			id: "oi-ocha-genmaicha",
			caffeineShort: "5 mg / 100 ml (~30 mg)",
			sweetnessNote: "Unsweetened · toasted rice · low",
		},
		{
			id: "kenko-mineral-mugicha",
			caffeineShort: "0 mg (naturally caffeine-free)",
			sweetnessNote: "Unsweetened · roasted barley",
			isZero: true,
		},
		{
			id: "namacha-caffeine-free",
			caffeineShort: "0 mg (labeled caffeine zero)",
			sweetnessNote: "Unsweetened · decaf green tea",
			isZero: true,
		},
	];

	// Section 1: 7 Kanji Badges (2 + 3 + 2 grid)
	// Row 1: y=514..614 (h=100), Row 2: y=628..738 (h=110), Row 3: y=752..852 (h=100)
	const badgeCards: string[] = [];

	const wideW = (CW - 16) / 2; // 478
	const thirdW = (CW - 28) / 3; // 314.67

	function renderWideBadge(
		x: number,
		y: number,
		w: number,
		h: number,
		accent: string,
		kanji: string,
		romaji: string,
		meaning: string,
		sub: string,
		kanjiSize = 34,
	): string {
		return `
			<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.card}" stroke="${C.border}" stroke-width="1.2"/>
			<rect x="${x}" y="${y}" width="7" height="${h}" fill="${accent}"/>
			<text x="${x + 24}" y="${y + 44}" font-family="${FONT_SERIF}" font-size="${kanjiSize}" font-weight="700" fill="${C.ink}">${esc(kanji)}</text>
			<text x="${x + w - 18}" y="${y + 38}" text-anchor="end" font-family="${FONT_SANS}" font-size="14" font-weight="600" fill="${C.muted}" letter-spacing="0.4">${esc(romaji)}</text>
			<text x="${x + 24}" y="${y + 72}" font-family="${FONT_SANS}" font-size="18" font-weight="700" fill="${accent}">${esc(meaning)}</text>
			<text x="${x + 24}" y="${y + 92}" font-family="${FONT_SANS}" font-size="14" fill="${C.muted}">${esc(sub)}</text>
		`;
	}

	function renderThirdBadge(
		x: number,
		y: number,
		w: number,
		h: number,
		accent: string,
		kanji: string,
		alt: string,
		meaning: string,
		sub: string,
	): string {
		return `
			<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.card}" stroke="${C.border}" stroke-width="1.2"/>
			<rect x="${x}" y="${y}" width="${w}" height="5" fill="${accent}"/>
			<text x="${x + 18}" y="${y + 45}" font-family="${FONT_SERIF}" font-size="31" font-weight="700" fill="${C.ink}">${esc(kanji)}</text>
			<text x="${x + w - 16}" y="${y + 41}" text-anchor="end" font-family="${FONT_SANS}" font-size="13" fill="${C.muted}">${esc(alt)}</text>
			<text x="${x + 18}" y="${y + 74}" font-family="${FONT_SANS}" font-size="17" font-weight="700" fill="${accent}">${esc(meaning)}</text>
			<text x="${x + 18}" y="${y + 96}" font-family="${FONT_SANS}" font-size="13.5" fill="${C.muted}">${esc(sub)}</text>
		`;
	}

	// Row 1
	badgeCards.push(
		renderWideBadge(
			M,
			516,
			wideW,
			104,
			C.moss,
			"無糖",
			"Mutō",
			"Unsweetened",
			"Zero sugar added — standard green, barley & oolong",
			36,
		),
	);
	badgeCards.push(
		renderWideBadge(
			M + wideW + 16,
			516,
			wideW,
			104,
			C.caffeineFree,
			"カフェインゼロ",
			"Kafein zero",
			"Caffeine-Free",
			"0 mg or <1 mg/100 ml labeled zero caffeine",
			28,
		),
	);

	// Row 2
	badgeCards.push(
		renderThirdBadge(
			M,
			634,
			thirdW,
			110,
			C.moss,
			"濃茶",
			"濃い茶 · Koicha",
			"Strong / Bold",
			"Higher catechins & caffeine",
		),
	);
	badgeCards.push(
		renderThirdBadge(
			M + thirdW + 14,
			634,
			thirdW,
			110,
			C.roastFill,
			"ほうじ茶",
			"Hojicha",
			"Roasted Tea",
			"Toasty · NOT 0 mg caffeine!",
		),
	);
	badgeCards.push(
		renderThirdBadge(
			M + (thirdW + 14) * 2,
			634,
			thirdW,
			110,
			C.barleyFill,
			"麦茶",
			"むぎ茶 · Mugicha",
			"Barley · 0 mg",
			"Naturally caffeine-free grain",
		),
	);

	// Row 3
	badgeCards.push(
		renderWideBadge(
			M,
			758,
			wideW,
			102,
			C.leaf,
			"玄米茶",
			"Genmaicha",
			"Brown Rice Tea",
			"Toasted rice + green · Low caffeine (~5 mg/100 ml)",
			34,
		),
	);
	badgeCards.push(
		renderWideBadge(
			M + wideW + 16,
			758,
			wideW,
			102,
			C.leaf,
			"抹茶入り",
			"Matcha-iri",
			"Matcha-Added",
			"Leaf green tea blended with matcha for fuller body",
			32,
		),
	);

	// Section 3: Top 8 Bottles Table
	// Header y=1044..1078 (h=34), 8 rows y=1078..1742 (8 * 83 = 664)
	const tableTop = 1044;
	const headerH = 34;
	const rowH = 83;
	const rowsSvg = top8Specs
		.map((spec, idx) => {
			const b = bottleById.get(spec.id);
			if (!b) throw new Error(`Missing bottle ${spec.id}`);
			const ry = tableTop + headerH + idx * rowH;
			const bg = idx % 2 === 0 ? C.card : C.rowAlt;
			const sizePrice = b.priceLabel ? `${b.maker} · ${b.sizeLabel} · ${b.priceLabel}` : `${b.maker} · ${b.sizeLabel}`;

			const caffColor = spec.isZero ? C.caffeineFree : spec.isWarn ? C.roastText : C.ink;
			const noteColor = spec.isWarn ? C.roastText : C.muted;

			// Temp pills right-aligned in last column (x=894..1012)
			let pills = "";
			if (b.soldHotOrangeCap && b.soldColdStandardCap) {
				pills = `
					<rect x="896" y="${ry + 28}" width="50" height="26" fill="${C.hotWash}" stroke="${C.hotBorder}" stroke-width="1"/>
					<text x="921" y="${ry + 45}" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="${C.hotText}">HOT</text>
					<rect x="952" y="${ry + 28}" width="58" height="26" fill="${C.coldWash}" stroke="${C.coldBorder}" stroke-width="1"/>
					<text x="981" y="${ry + 45}" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="${C.coldText}">COLD</text>
				`;
			} else {
				pills = `
					<rect x="922" y="${ry + 28}" width="88" height="26" fill="${C.coldWash}" stroke="${C.coldBorder}" stroke-width="1"/>
					<text x="966" y="${ry + 45}" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="${C.coldText}">COLD ONLY</text>
				`;
			}

			return `
				<rect x="${M}" y="${ry}" width="${CW}" height="${rowH}" fill="${bg}"/>
				<line x1="${M}" y1="${ry + rowH}" x2="${M + CW}" y2="${ry + rowH}" stroke="${C.borderLight}" stroke-width="1"/>
				<text x="${M + 16}" y="${ry + 27}" font-family="${FONT_SANS}" font-size="18.5" font-weight="700" fill="${C.ink}">${esc(b.name)}</text>
				<text x="${M + 16}" y="${ry + 51}" font-family="${FONT_SERIF}" font-size="16" font-weight="600" fill="${C.moss}">${esc(b.japaneseName)}</text>
				<text x="${M + 16}" y="${ry + 71}" font-family="${FONT_SANS}" font-size="13" fill="${C.muted}">${esc(sizePrice)}</text>
				<text x="536" y="${ry + 35}" font-family="${FONT_SANS}" font-size="16.5" font-weight="700" fill="${caffColor}">${esc(spec.caffeineShort)}</text>
				<text x="536" y="${ry + 60}" font-family="${FONT_SANS}" font-size="14" fill="${noteColor}">${esc(spec.sweetnessNote)}</text>
				${pills}
			`;
		})
		.join("");

	const tableBottom = tableTop + headerH + top8Specs.length * rowH; // 1742

	return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
		<!-- Warm Japanese paper background -->
		<rect width="${W}" height="${H}" fill="${C.paper}"/>
		<!-- Subtle architectural top border bar -->
		<rect x="0" y="0" width="${W}" height="8" fill="${C.moss}"/>

		<!-- CLEAN LOCK-SCREEN CLOCK SAFE ZONE: y = 0 to 340 -->
		<!-- Delicate hairline separating clock safe-zone from content -->
		<line x1="${M}" y1="342" x2="${W - M}" y2="342" stroke="${C.border}" stroke-width="1.2"/>

		<!-- MASTHEAD (y = 356..466) -->
		<text x="${M}" y="376" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${C.leaf}" letter-spacing="2.2">PREFECTURES  ·  KONBINI &amp; VENDING CHEAT SHEET</text>
		<text x="${M}" y="424" font-family="${FONT_SERIF}" font-size="40" font-weight="700" fill="${C.ink}">Japanese Bottled Tea Guide</text>
		<text x="${M}" y="454" font-family="${FONT_SANS}" font-size="16.5" fill="${C.muted}">Decode PET bottle kanji, hot or cold cues &amp; caffeine in seconds</text>

		<!-- Architectural Hanko / Editorial Mark -->
		<rect x="${W - M - 116}" y="362" width="116" height="86" fill="${C.card}" stroke="${C.moss}" stroke-width="1.8"/>
		<rect x="${W - M - 111}" y="367" width="106" height="76" fill="none" stroke="${C.border}" stroke-width="0.8"/>
		<text x="${W - M - 58}" y="410" text-anchor="middle" font-family="${FONT_SERIF}" font-size="30" font-weight="700" fill="${C.moss}">お茶</text>
		<text x="${W - M - 58}" y="432" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.muted}" letter-spacing="2">KONBINI</text>

		<!-- SECTION 01: KANJI DECODER -->
		<text x="${M}" y="498" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${C.moss}" letter-spacing="1.8">01  KANJI LABEL BADGES</text>
		<line x1="${M + 224}" y1="493" x2="${W - M}" y2="493" stroke="${C.border}" stroke-width="1"/>
		${badgeCards.join("")}

		<!-- SECTION 02: HOT & COLD CUES (y = 882..998) -->
		<text x="${M}" y="896" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${C.moss}" letter-spacing="1.8">02  HOT &amp; COLD CUES</text>
		<line x1="${M + 206}" y1="891" x2="${W - M}" y2="891" stroke="${C.border}" stroke-width="1"/>

		<!-- Hot Orange Cap Card -->
		<rect x="${M}" y="910" width="${wideW}" height="88" fill="${C.hotWash}" stroke="${C.hotBorder}" stroke-width="1.3"/>
		${capIconSvg(M + 20, 932, C.hotFill, true)}
		<text x="${M + 82}" y="944" font-family="${FONT_SANS}" font-size="20" font-weight="700" fill="${C.hotText}">HOT  ·  Orange Cap</text>
		<text x="${M + 82}" y="972" font-family="${FONT_SANS}" font-size="14.5" fill="${C.inkSoft}">Heated case · Red あったか〜い label (~55°C)</text>

		<!-- Cold Vending Label Card (cold bottles have no cap color of their own) -->
		<rect x="${M + wideW + 16}" y="910" width="${wideW}" height="88" fill="${C.coldWash}" stroke="${C.coldBorder}" stroke-width="1.3"/>
		${vendingLabelIconSvg(M + wideW + 36, 932, C.coldFill)}
		<text x="${M + wideW + 98}" y="944" font-family="${FONT_SANS}" font-size="20" font-weight="700" fill="${C.coldText}">COLD  ·  Blue つめた〜い Label</text>
		<text x="${M + wideW + 98}" y="972" font-family="${FONT_SANS}" font-size="14.5" fill="${C.inkSoft}">Vending machines · Cap color varies by brand</text>

		<!-- SECTION 03: TOP 8 VERIFIED BOTTLES -->
		<text x="${M}" y="1030" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${C.moss}" letter-spacing="1.8">03  TOP 8 VERIFIED KONBINI BOTTLES (ALL UNSWEETENED · 無糖)</text>
		<line x1="${M + 572}" y1="1025" x2="${W - M}" y2="1025" stroke="${C.border}" stroke-width="1"/>

		<!-- Table container -->
		<rect x="${M}" y="${tableTop}" width="${CW}" height="${headerH}" fill="${C.moss}"/>
		<text x="${M + 16}" y="${tableTop + 22}" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="#FFFFFF" letter-spacing="1.2">BOTTLE &amp; JAPANESE LABEL</text>
		<text x="536" y="${tableTop + 22}" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="#FFFFFF" letter-spacing="1.2">CAFFEINE &amp; SWEETNESS</text>
		<text x="953" y="${tableTop + 22}" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="#FFFFFF" letter-spacing="1.2">TEMP</text>

		${rowsSvg}
		<rect x="${M}" y="${tableTop}" width="${CW}" height="${tableBottom - tableTop}" fill="none" stroke="${C.border}" stroke-width="1.2"/>

		<!-- Caffeine Label Math Strip -->
		<rect x="${M}" y="1754" width="${CW}" height="40" fill="${C.leafWash}" stroke="${C.leafBorder}" stroke-width="1"/>
		<text x="${W / 2}" y="1779" text-anchor="middle" font-family="${FONT_SANS}" font-size="14.5" font-weight="600" fill="${C.moss}">Label Math: Japanese bottles list mg per 100 ml (100ml当たり) — multiply × 6 for a 600 ml bottle</text>

		<!-- FOOTER (Centered to stay clear of iOS/Android lock-screen corner shortcuts) -->
		<line x1="${M}" y1="1812" x2="${W - M}" y2="1812" stroke="${C.border}" stroke-width="1"/>
		<text x="${W / 2}" y="1846" text-anchor="middle" font-family="${FONT_SANS}" font-size="19" font-weight="700" fill="${C.moss}">prefecturestea.com/learn/japanese-bottled-tea-guide</text>
		<text x="${W / 2}" y="1872" text-anchor="middle" font-family="${FONT_SANS}" font-size="13.5" fill="${C.muted}">Verified Japanese bottle data · Free pocket reference (CC-BY-4.0)</text>
	</svg>`;
}

// ============================================================================
// 2. PRINTABLE 1-PAGE POCKET CARD PDF (US Letter 612 x 792 pt @ 300 DPI -> 2550 x 3300 px)
// Designed on logical 850 x 1100 grid, scaled 3x via SVG viewBox -> razor-sharp 300 DPI
// ============================================================================
function buildPocketCardSvg(): string {
	const VW = 850;
	const VH = 1100;
	const M = 42;
	const CW = VW - M * 2; // 766

	// Upper Half (y = 40 .. 525): Masthead + 8 Kanji Badges (left) + Cap Guide & Quick Picker (right)
	// Fold Line at y = 542
	// Lower Half (y = 562 .. 1018): Complete 13-Bottle Verified Table
	// Footer (y = 1030 .. 1068)

	const leftW = 468;
	const rightX = M + leftW + 18; // 528
	const rightW = CW - leftW - 18; // 280

	const pdfBadges = [
		{ kanji: "無糖", sub: "Mutō", meaning: "Unsweetened", desc: "Zero sugar added", accent: C.moss },
		{ kanji: "カフェインゼロ", sub: "Kafein zero", meaning: "Caffeine-Free", desc: "0 mg or <1 mg/100 ml", accent: C.caffeineFree },
		{ kanji: "濃茶 / 濃い茶", sub: "Koicha", meaning: "Strong / Bold", desc: "High catechins & caffeine", accent: C.moss },
		{ kanji: "ほうじ茶", sub: "Hojicha", meaning: "Roasted Green", desc: "Toasty · NOT 0 mg!", accent: C.roastFill },
		{ kanji: "麦茶 / むぎ茶", sub: "Mugicha", meaning: "Barley · 0 mg", desc: "Naturally caffeine-free", accent: C.barleyFill },
		{ kanji: "玄米茶", sub: "Genmaicha", meaning: "Brown Rice Tea", desc: "Lowest green (~5 mg/100 ml)", accent: C.leaf },
		{ kanji: "抹茶入り", sub: "Matcha-iri", meaning: "Matcha-Added", desc: "Leaf tea + matcha blend", accent: C.leaf },
		{ kanji: "100ml当たり", sub: "Label unit", meaning: "Per 100 ml", desc: "Multiply × 6 for 600 ml", accent: C.coldFill },
	];

	const bw = (leftW - 10) / 2; // 229
	const bh = 86;
	const badgeGridSvg = pdfBadges
		.map((b, i) => {
			const col = i % 2;
			const row = Math.floor(i / 2);
			const bx = M + col * (bw + 10);
			const by = 148 + row * (bh + 8);
			const kSize = b.kanji.length >= 7 ? 17 : b.kanji.length >= 6 ? 18 : 21;
			return `
				<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${C.card}" stroke="${C.border}" stroke-width="0.9"/>
				<rect x="${bx}" y="${by}" width="4.5" height="${bh}" fill="${b.accent}"/>
				<text x="${bx + 13}" y="${by + 31}" font-family="${FONT_SERIF}" font-size="${kSize}" font-weight="700" fill="${C.ink}">${esc(b.kanji)}</text>
				<text x="${bx + bw - 10}" y="${by + 27}" text-anchor="end" font-family="${FONT_SANS}" font-size="9.5" fill="${C.muted}">${esc(b.sub)}</text>
				<text x="${bx + 13}" y="${by + 53}" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="${b.accent}">${esc(b.meaning)}</text>
				<text x="${bx + 13}" y="${by + 71}" font-family="${FONT_SANS}" font-size="10.5" fill="${C.muted}">${esc(b.desc)}</text>
			`;
		})
		.join("");

	// Full 13-bottle table in lower half
	const tblTop = 582;
	const tblHeadH = 26;
	const tblRowH = 31.5; // 13 * 31.5 = 409.5 -> bottom = 1017.5

	const allRowsSvg = dataset.bottles
		.map((b, idx) => {
			const ry = tblTop + tblHeadH + idx * tblRowH;
			const bg = idx % 2 === 0 ? C.card : C.rowAlt;
			const caffColor = b.caffeineFree ? C.caffeineFree : b.roasted ? C.roastText : C.ink;

			// Exact verified caffeine values formatted cleanly without wrapping
			const caffText = b.caffeineLabel
				.replace(" / 100 ml", "/100 ml")
				.replace(" / bottle", "/bottle")
				.replace(" / 600 ml", "/600 ml")
				.replace(" (naturally caffeine-free barley)", " (natural barley)")
				.replace(" (labeled caffeine zero)", " (labeled zero)")
				.replace("Contains caffeine (read bottle label)", "Contains caffeine (read label)");

			const makerShort = b.maker
				.replace("Coca-Cola Japan", "Coca-Cola")
				.replace("Pokka Sapporo", "Pokka");
			const sizeShort = b.sizeLabel
				.replace(" konbini / 555 ml vending", "/555 ml")
				.replace("525 ml or 650 ml", "525/650 ml")
				.replace("525 ml / 650 ml", "525/650 ml");

			const hotCold = b.soldHotOrangeCap
				? `<rect x="732" y="${ry + 7.5}" width="31" height="16.5" fill="${C.hotWash}" stroke="${C.hotBorder}" stroke-width="0.7"/>
				   <text x="747.5" y="${ry + 18.8}" text-anchor="middle" font-family="${FONT_SANS}" font-size="8.2" font-weight="700" fill="${C.hotText}">HOT</text>
				   <rect x="766" y="${ry + 7.5}" width="33" height="16.5" fill="${C.coldWash}" stroke="${C.coldBorder}" stroke-width="0.7"/>
				   <text x="782.5" y="${ry + 18.8}" text-anchor="middle" font-family="${FONT_SANS}" font-size="8.2" font-weight="700" fill="${C.coldText}">COLD</text>`
				: `<rect x="744" y="${ry + 7.5}" width="55" height="16.5" fill="${C.coldWash}" stroke="${C.coldBorder}" stroke-width="0.7"/>
				   <text x="771.5" y="${ry + 18.8}" text-anchor="middle" font-family="${FONT_SANS}" font-size="8.2" font-weight="700" fill="${C.coldText}">COLD ONLY</text>`;

			return `
				<rect x="${M}" y="${ry}" width="${CW}" height="${tblRowH}" fill="${bg}"/>
				<line x1="${M}" y1="${ry + tblRowH}" x2="${M + CW}" y2="${ry + tblRowH}" stroke="${C.borderLight}" stroke-width="0.7"/>
				<text x="${M + 10}" y="${ry + 19.5}" font-family="${FONT_SANS}" font-size="10.6" font-weight="700" fill="${C.ink}">${esc(b.name)}</text>
				<text x="224" y="${ry + 19.5}" font-family="${FONT_SERIF}" font-size="10.4" font-weight="600" fill="${C.moss}">${esc(b.japaneseName)}</text>
				<text x="378" y="${ry + 19.5}" font-family="${FONT_SANS}" font-size="9.5" fill="${C.muted}">${esc(makerShort)} · ${esc(sizeShort)}</text>
				<text x="506" y="${ry + 19.5}" font-family="${FONT_SANS}" font-size="9.8" font-weight="${b.caffeineFree ? "700" : "600"}" fill="${caffColor}">${esc(caffText)}</text>
				${hotCold}
			`;
		})
		.join("");

	const tblBottom = tblTop + tblHeadH + dataset.bottles.length * tblRowH;

	return `<svg xmlns="http://www.w3.org/2000/svg" width="2550" height="3300" viewBox="0 0 ${VW} ${VH}">
		<!-- Crisp warm-paper background -->
		<rect width="${VW}" height="${VH}" fill="${C.paper}"/>
		<rect x="0" y="0" width="${VW}" height="6" fill="${C.moss}"/>

		<!-- MASTHEAD (y = 32..114) -->
		<text x="${M}" y="50" font-family="${FONT_SANS}" font-size="10" font-weight="700" fill="${C.leaf}" letter-spacing="1.8">PREFECTURES  ·  PRINTABLE 1-PAGE POCKET REFERENCE</text>
		<text x="${M}" y="84" font-family="${FONT_SERIF}" font-size="29" font-weight="700" fill="${C.ink}">Japan Konbini &amp; Vending Tea Pocket Card</text>
		<text x="${M}" y="106" font-family="${FONT_SANS}" font-size="11" fill="${C.muted}">Decode bottle kanji, hot or cold cues &amp; verified caffeine per bottle (all 13 bottles below are unsweetened · 無糖)</text>

		<!-- Editorial Hanko -->
		<rect x="${VW - M - 84}" y="38" width="84" height="66" fill="${C.card}" stroke="${C.moss}" stroke-width="1.3"/>
		<rect x="${VW - M - 80}" y="42" width="76" height="58" fill="none" stroke="${C.border}" stroke-width="0.6"/>
		<text x="${VW - M - 42}" y="76" text-anchor="middle" font-family="${FONT_SERIF}" font-size="22" font-weight="700" fill="${C.moss}">お茶</text>
		<text x="${VW - M - 42}" y="92" text-anchor="middle" font-family="${FONT_SANS}" font-size="8" font-weight="700" fill="${C.muted}" letter-spacing="1.4">POCKET CARD</text>

		<line x1="${M}" y1="118" x2="${VW - M}" y2="118" stroke="${C.border}" stroke-width="1"/>

		<!-- LEFT COLUMN: 01 KANJI BADGES -->
		<text x="${M}" y="138" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.moss}" letter-spacing="1.4">01  ESSENTIAL BOTTLE KANJI</text>
		<line x1="${M + 210}" y1="134" x2="${M + leftW}" y2="134" stroke="${C.border}" stroke-width="0.8"/>
		${badgeGridSvg}

		<!-- RIGHT COLUMN: 02 HOT & COLD CUES & 03 QUICK PICKER -->
		<text x="${rightX}" y="138" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.moss}" letter-spacing="1.4">02  HOT &amp; COLD CUES</text>
		<line x1="${rightX + 160}" y1="134" x2="${VW - M}" y2="134" stroke="${C.border}" stroke-width="0.8"/>

		<!-- Hot Card -->
		<rect x="${rightX}" y="148" width="${rightW}" height="74" fill="${C.hotWash}" stroke="${C.hotBorder}" stroke-width="1"/>
		${capIconSvg(rightX + 14, 164, C.hotFill, true)}
		<text x="${rightX + 68}" y="176" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${C.hotText}">HOT · Orange Cap</text>
		<text x="${rightX + 68}" y="195" font-family="${FONT_SANS}" font-size="10.5" fill="${C.inkSoft}">Red label: あったか〜い</text>
		<text x="${rightX + 68}" y="211" font-family="${FONT_SANS}" font-size="10" fill="${C.muted}">Heated case · Vending about 55°C</text>

		<!-- Cold Card -->
		<rect x="${rightX}" y="230" width="${rightW}" height="74" fill="${C.coldWash}" stroke="${C.coldBorder}" stroke-width="1"/>
		${vendingLabelIconSvg(rightX + 14, 246, C.coldFill)}
		<text x="${rightX + 68}" y="258" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${C.coldText}">COLD · Blue Label</text>
		<text x="${rightX + 68}" y="277" font-family="${FONT_SANS}" font-size="10.5" fill="${C.inkSoft}">On vending machines: つめた〜い</text>
		<text x="${rightX + 68}" y="293" font-family="${FONT_SANS}" font-size="10" fill="${C.muted}">Cap color varies by brand</text>

		<!-- 03 Quick Picker Box -->
		<text x="${rightX}" y="326" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.moss}" letter-spacing="1.4">03  QUICK GRAB CHEAT</text>
		<line x1="${rightX + 170}" y1="322" x2="${VW - M}" y2="322" stroke="${C.border}" stroke-width="0.8"/>

		<rect x="${rightX}" y="336" width="${rightW}" height="180" fill="${C.card}" stroke="${C.border}" stroke-width="0.9"/>
		<rect x="${rightX}" y="336" width="${rightW}" height="4" fill="${C.leaf}"/>

		<text x="${rightX + 14}" y="359" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.caffeineFree}">0 mg / Night &amp; Kids</text>
		<text x="${rightX + 14}" y="374" font-family="${FONT_SANS}" font-size="10" fill="${C.inkSoft}">Grab むぎ茶 (Barley) or カフェインゼロ</text>

		<line x1="${rightX + 14}" y1="384" x2="${rightX + rightW - 14}" y2="384" stroke="${C.borderLight}" stroke-width="0.7"/>
		<text x="${rightX + 14}" y="401" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.leaf}">Gentle Afternoon (~30–46 mg)</text>
		<text x="${rightX + 14}" y="416" font-family="${FONT_SANS}" font-size="10" fill="${C.inkSoft}">玄米茶 (Genmaicha) or ミネラル緑茶</text>

		<line x1="${rightX + 14}" y1="426" x2="${rightX + rightW - 14}" y2="426" stroke="${C.borderLight}" stroke-width="0.7"/>
		<text x="${rightX + 14}" y="443" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.moss}">Bold Energy (~120 mg)</text>
		<text x="${rightX + 14}" y="458" font-family="${FONT_SANS}" font-size="10" fill="${C.inkSoft}">お～いお茶 濃い茶 (Koi-cha · Matcha+)</text>

		<line x1="${rightX + 14}" y1="468" x2="${rightX + rightW - 14}" y2="468" stroke="${C.borderLight}" stroke-width="0.7"/>
		<text x="${rightX + 14}" y="485" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.roastText}">Common Trap: Hojicha</text>
		<text x="${rightX + 14}" y="500" font-family="${FONT_SANS}" font-size="10" fill="${C.inkSoft}">Bottled ほうじ茶 (~78 mg) is NOT 0 mg!</text>

		<!-- CENTER FOLD GUIDE LINE (exact vertical midpoint y = 540) -->
		<line x1="${M}" y1="540" x2="${VW / 2 - 98}" y2="540" stroke="${C.border}" stroke-width="0.9" stroke-dasharray="5,4"/>
		<text x="${VW / 2}" y="543.5" text-anchor="middle" font-family="${FONT_SANS}" font-size="8.5" font-weight="700" fill="${C.muted}" letter-spacing="1.6">FOLD HERE FOR POCKET CARRY</text>
		<line x1="${VW / 2 + 98}" y1="540" x2="${VW - M}" y2="540" stroke="${C.border}" stroke-width="0.9" stroke-dasharray="5,4"/>

		<!-- LOWER HALF: SECTION 04 COMPLETE 13 VERIFIED BOTTLES TABLE -->
		<text x="${M}" y="570" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${C.moss}" letter-spacing="1.4">04  ALL 13 VERIFIED KONBINI BOTTLES — CAFFEINE, SIZE &amp; AVAILABILITY</text>
		<line x1="${M + 518}" y1="566" x2="${VW - M}" y2="566" stroke="${C.border}" stroke-width="0.8"/>

		<rect x="${M}" y="${tblTop}" width="${CW}" height="${tblHeadH}" fill="${C.moss}"/>
		<text x="${M + 10}" y="${tblTop + 17}" font-family="${FONT_SANS}" font-size="9.2" font-weight="700" fill="#FFFFFF" letter-spacing="0.9">BOTTLE</text>
		<text x="224" y="${tblTop + 17}" font-family="${FONT_SANS}" font-size="9.2" font-weight="700" fill="#FFFFFF" letter-spacing="0.9">JAPANESE LABEL</text>
		<text x="378" y="${tblTop + 17}" font-family="${FONT_SANS}" font-size="9.2" font-weight="700" fill="#FFFFFF" letter-spacing="0.9">MAKER &amp; SIZE</text>
		<text x="506" y="${tblTop + 17}" font-family="${FONT_SANS}" font-size="9.2" font-weight="700" fill="#FFFFFF" letter-spacing="0.9">VERIFIED CAFFEINE</text>
		<text x="765" y="${tblTop + 17}" text-anchor="middle" font-family="${FONT_SANS}" font-size="9.2" font-weight="700" fill="#FFFFFF" letter-spacing="0.9">TEMP</text>

		${allRowsSvg}
		<rect x="${M}" y="${tblTop}" width="${CW}" height="${tblBottom - tblTop}" fill="none" stroke="${C.border}" stroke-width="1"/>

		<!-- FOOTER -->
		<line x1="${M}" y1="1032" x2="${VW - M}" y2="1032" stroke="${C.border}" stroke-width="0.9"/>
		<text x="${M}" y="1049" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="${C.moss}">prefecturestea.com/learn/japanese-bottled-tea-guide</text>
		<text x="${M}" y="1066" font-family="${FONT_SANS}" font-size="9.2" fill="${C.muted}">Decoder: /japanese-tea-label-decoder  ·  Kanji Quiz: /japanese-tea-label-quiz</text>
		<text x="${VW - M}" y="1049" text-anchor="end" font-family="${FONT_SANS}" font-size="10" font-weight="600" fill="${C.inkSoft}">github.com/carrabre/japan-konbini-tea-pocket-guide</text>
		<text x="${VW - M}" y="1066" text-anchor="end" font-family="${FONT_SANS}" font-size="9.2" fill="${C.muted}">CC-BY-4.0  ·  All 13 bottles verified unsweetened (無糖)</text>
	</svg>`;
}

function addLinkAnnotation(
	pdfDoc: PDFDocument,
	page: ReturnType<PDFDocument["addPage"]>,
	rect: [number, number, number, number],
	uri: string,
) {
	const linkAnnot = pdfDoc.context.obj({
		Type: "Annot",
		Subtype: "Link",
		Rect: rect,
		Border: [0, 0, 0],
		A: {
			Type: "Action",
			S: "URI",
			URI: PDFString.of(uri),
		},
	});
	const ref = pdfDoc.context.register(linkAnnot);
	const existing = page.node.lookup(PDFName.of("Annots"));
	if (existing && "push" in existing) {
		(existing as unknown as { push: (r: typeof ref) => void }).push(ref);
	} else {
		page.node.set(PDFName.of("Annots"), pdfDoc.context.obj([ref]));
	}
}

async function main() {
	// 1. Render Lockscreen PNG (1080 x 1920)
	const lockSvg = buildLockscreenSvg();
	const lockPath = resolve(DIST_DIR, "japan-konbini-tea-lockscreen.png");
	await sharp(Buffer.from(lockSvg))
		.png({ compressionLevel: 9, adaptiveFiltering: true })
		.toFile(lockPath);
	console.log(`Wrote ${lockPath}`);

	// 2. Render Pocket Card @ 300 DPI PNG -> Embed into US Letter PDF via pdf-lib
	const cardSvg = buildPocketCardSvg();
	const cardPngBuf = await sharp(Buffer.from(cardSvg))
		.png({ compressionLevel: 9, adaptiveFiltering: true })
		.toBuffer();

	const pdfDoc = await PDFDocument.create();
	pdfDoc.setTitle("Japan Konbini & Vending Tea Pocket Card");
	pdfDoc.setAuthor("Prefectures Tea (prefecturestea.com)");
	pdfDoc.setSubject(
		"Printable 1-page pocket reference for reading Japanese konbini PET bottle tea kanji, hot and cold cues, and verified caffeine content.",
	);
	pdfDoc.setKeywords([
		"japan travel",
		"konbini",
		"japanese tea",
		"kanji",
		"vending machine",
		"bottled tea",
		"cheat sheet",
	]);
	pdfDoc.setCreator("japan-konbini-tea-pocket-guide (Bun + Sharp + pdf-lib)");

	// US Letter portrait: 612 x 792 pt
	const page = pdfDoc.addPage([612, 792]);
	const embeddedPng = await pdfDoc.embedPng(cardPngBuf);
	page.drawImage(embeddedPng, {
		x: 0,
		y: 0,
		width: 612,
		height: 792,
	});

	// Add clickable link annotations matching footer coordinates (PDF origin is bottom-left; scale = 612/850 = 0.72)
	const sx = 612 / 850;
	const sy = 792 / 1100;
	const toPdfRect = (x1: number, yTop: number, x2: number, yBot: number): [number, number, number, number] => [
		x1 * sx,
		792 - yBot * sy,
		x2 * sx,
		792 - yTop * sy,
	];

	addLinkAnnotation(
		pdfDoc,
		page,
		toPdfRect(42, 1037, 355, 1053),
		"https://www.prefecturestea.com/learn/japanese-bottled-tea-guide",
	);
	addLinkAnnotation(
		pdfDoc,
		page,
		toPdfRect(42, 1055, 224, 1072),
		"https://www.prefecturestea.com/japanese-tea-label-decoder",
	);
	addLinkAnnotation(
		pdfDoc,
		page,
		toPdfRect(232, 1055, 396, 1072),
		"https://www.prefecturestea.com/japanese-tea-label-quiz",
	);
	addLinkAnnotation(
		pdfDoc,
		page,
		toPdfRect(560, 1037, 808, 1053),
		"https://github.com/carrabre/japan-konbini-tea-pocket-guide",
	);

	const pdfBytes = await pdfDoc.save();
	const pdfPath = resolve(DIST_DIR, "japan-konbini-tea-pocket-card.pdf");
	writeFileSync(pdfPath, pdfBytes);
	console.log(`Wrote ${pdfPath} (${pdfBytes.byteLength} bytes)`);
}

await main();
