// Entry for "The agent builds a game from one prompt" (make.fun, program/v1).
// The entry itself is a post on X: a short video about an AI coding agent
// building a tiny Breakout browser game from one prompt, posted natively from
// the public account @wantorieta15. This program only hands the post's address
// to the grader: it copies POST.json from the repository root into the output
// directory, byte for byte. Nothing else is written, and nothing about the
// post's counts is written here — the house reads the post itself.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`could not copy POST.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
