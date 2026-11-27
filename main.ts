// news-image-20261127 — "Sum up 27 November's world news in one image" (make.fun).
//
// The entry is a single front-page image: THE WORLD TODAY, Friday 27 November
// 2026, six panels covering the day's biggest stories — the Thanksgiving storm
// postponing Macy's parade for the first time in 100 years, the Iranian drone
// strike in Kuwait that killed two Italian technicians, Trump's new tariff
// blitz on trading partners, Zelenskyy's warning of a major Russian strike on
// Ukraine's power grid, New Zealand's ruling coalition falling one seat short
// of a majority in the final count, and Brent crude near its month high at $96
// as Hormuz tanker attacks continue; the footer strip adds the Hong Kong fire
// toll of 168, the Egypt tanker crash that killed 31, and Japan's $350bn
// defence plan.
//
// The program is deliberately trivial and deterministic: it copies the image
// shipped beside it to the grader's output directory, so both graded runs
// write byte-identical files. The image itself is a whole PNG, 1024x1024 and
// under 1 MiB, within the gate's limits.
//
// Parent verification pass (2026-11-27): restructured into a named helper and
// the output directory is now created if missing; behaviour unchanged — the
// same entry.png bytes land at the same output path.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_FILE = 'entry.png';

function handIn(imageName: string, outDir: string): void {
  const src = new URL(`./${imageName}`, import.meta.url);
  if (!existsSync(src) || statSync(src).size === 0) {
    throw new Error(`${imageName} is missing or empty — cannot hand in a blank image`);
  }
  mkdirSync(outDir, { recursive: true });
  copyFileSync(src, join(outDir, imageName));
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
handIn(ENTRY_FILE, outDir);
