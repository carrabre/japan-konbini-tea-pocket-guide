import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PDFDocument, PDFName } from "pdf-lib";
import sharp from "sharp";

const ROOT = resolve(import.meta.dir, "..");

async function main() {
	// 1. Verify JSON & CSV data integrity
	const jsonRaw = readFileSync(resolve(ROOT, "data/konbini-teas.json"), "utf8");
	const data = JSON.parse(jsonRaw);
	if (data.bottleCount !== 13 || data.bottles.length !== 13) {
		throw new Error(`Expected 13 bottles in JSON, got ${data.bottles.length}`);
	}
	if (data.kanjiBadges.length !== 7) {
		throw new Error(`Expected 7 kanji badges in JSON, got ${data.kanjiBadges.length}`);
	}

	const csvRaw = readFileSync(resolve(ROOT, "data/konbini-teas.csv"), "utf8").replace(/^\uFEFF/, "");
	const csvLines = csvRaw.trim().split(/\r?\n/);
	if (csvLines.length !== 14) {
		throw new Error(`Expected 14 CSV lines (1 header + 13 rows), got ${csvLines.length}`);
	}
	console.log(`✓ Verified data/konbini-teas.json (13 bottles, 7 badges) & data/konbini-teas.csv (13 rows)`);

	// 2. Verify Lockscreen PNG dimensions & format
	const lockPath = resolve(ROOT, "dist/japan-konbini-tea-lockscreen.png");
	const meta = await sharp(lockPath).metadata();
	if (meta.width !== 1080 || meta.height !== 1920 || meta.format !== "png") {
		throw new Error(`Unexpected lockscreen PNG metadata: ${JSON.stringify(meta)}`);
	}
	console.log(`✓ Verified dist/japan-konbini-tea-lockscreen.png (${meta.width}x${meta.height}, ${meta.format})`);

	// 3. Verify Pocket Card PDF reloads cleanly via pdf-lib
	const pdfPath = resolve(ROOT, "dist/japan-konbini-tea-pocket-card.pdf");
	const pdfBytes = readFileSync(pdfPath);
	const reloaded = await PDFDocument.load(pdfBytes);
	const pages = reloaded.getPages();
	if (pages.length !== 1) {
		throw new Error(`Expected 1-page PDF, got ${pages.length}`);
	}
	const { width, height } = pages[0].getSize();
	if (Math.round(width) !== 612 || Math.round(height) !== 792) {
		throw new Error(`Expected US Letter 612x792 pt, got ${width}x${height}`);
	}
	const annots = pages[0].node.lookup(PDFName.of("Annots"));
	const annotCount = annots && "size" in annots ? (annots as unknown as { size: () => number }).size() : 0;
	if (annotCount < 4) {
		throw new Error(`Expected >= 4 URI link annotations, got ${annotCount}`);
	}
	console.log(
		`✓ Verified dist/japan-konbini-tea-pocket-card.pdf (reloaded via pdf-lib: 1 page, ${width}x${height} pt, ${annotCount} clickable links, title="${reloaded.getTitle()}")`,
	);
}

await main();
