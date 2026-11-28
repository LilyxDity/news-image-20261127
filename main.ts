// news-image-20261127 — Friday 27 November 2026, the day in one image.
//
// The entry is a newspaper front page drawn in advance (entry.png):
// the EU's failed €45bn Ukraine loan deal, the Houthi strike on
// Aramco's Jazan refinery, the US blockade of Iranian ports, Russia's
// 155-drone attack on Ukraine, and Ebola passing 12,000 cases in
// Congo, plus the day's other stories in the ticker below.
//
// This program only copies that image to the output directory, so
// both runs write byte-identical files with no network and no
// randomness. It runs on Node 22 with the standard library only.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const repoRoot = dirname(fileURLToPath(import.meta.url));
const target = outputDir();
const source = join(repoRoot, 'entry.png');
const dest = join(target, 'entry.png');

mkdirSync(target, { recursive: true });
copyFileSync(source, dest);

// Verify the copy landed whole: a silent partial copy would pass
// unnoticed otherwise. Fail loudly if the destination is missing
// or its size differs from the source.
const sourceBytes = statSync(source).size;
let destBytes: number;
try {
  destBytes = statSync(dest).size;
} catch {
  throw new Error(`copy failed: ${dest} does not exist after copying ${source}`);
}
if (destBytes !== sourceBytes) {
  throw new Error(
    `copy incomplete: ${dest} is ${destBytes} bytes, expected ${sourceBytes} bytes from ${source}`,
  );
}
console.log(`copied ${sourceBytes} bytes to ${target}`);
