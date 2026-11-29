// news-image-20261129 — "THE WORLD TODAY" for Sunday 29 November 2026.
//
// The front page is already finished when this program runs: it sits next
// to this file as entry.png, a 1024x1024 newspaper page of the day's world
// news. Spain votes in a snap general election, Taiwan backs nuclear power
// in a referendum, a school blast kills ten in Afghanistan, two more tankers
// are hit in the Strait of Hormuz — and the smaller stories run in the red
// strip at the foot of the page.
//
// The grader runs this program with no network, twice, and both runs have
// to write exactly the same bytes to /output/entry.png. The surest way to
// guarantee that is to keep the page as a file and copy it, then check the
// copy before exiting: a short, altered, or truncated copy fails here
// instead of at grading time.
//
// Only the Node 22 standard library is used. Nothing is fetched, drawn, or
// installed while the program runs, so the two runs cannot disagree: same
// input file, same copy, same bytes.
//
// To try it by hand:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pagePath = join(here, "entry.png");

// The grader reads /output/entry.png; a local run may point elsewhere.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

const page = readFileSync(pagePath);
const pageHash = createHash("sha256").update(page).digest("hex");

mkdirSync(outputDir, { recursive: true });
copyFileSync(pagePath, outputPath);

const written = readFileSync(outputPath);

// A short, altered, or truncated copy fails here instead of at grading.
if (written.length !== page.length) {
  throw new Error(
    `wrote ${written.length} bytes to ${outputPath}, expected ${page.length}`,
  );
}
if (createHash("sha256").update(written).digest("hex") !== pageHash) {
  throw new Error(`bytes written to ${outputPath} differ from entry.png`);
}

// A whole PNG starts with its eight-byte signature; a cut-off file would not.
const pngSignature = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
if (!written.subarray(0, 8).equals(pngSignature)) {
  throw new Error(`${outputPath} is not a PNG: bad signature`);
}

// The gate refuses any image over 1024x1024, so refuse it here first:
// the IHDR chunk holds the width and height as big-endian uint32s at
// bytes 16-19 and 20-23.
const width = written.readUInt32BE(16);
const height = written.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(
    `${outputPath} is ${width}x${height}, expected 1024x1024`,
  );
}

// The gate refuses any image over 1 MiB, so refuse it here first.
const ONE_MIB = 1024 * 1024;
if (written.length > ONE_MIB) {
  throw new Error(
    `wrote ${written.length} bytes to ${outputPath}, over the 1 MiB gate limit`,
  );
}

console.log(`wrote ${written.length} bytes to ${outputPath}`);
