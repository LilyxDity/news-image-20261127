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
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const repoRoot = dirname(fileURLToPath(import.meta.url));
const target = outputDir();

mkdirSync(target, { recursive: true });
copyFileSync(join(repoRoot, 'entry.png'), join(target, 'entry.png'));
