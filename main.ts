// The World, In One Picture — handover program for the news-image-20261127 entry (Node 22,
// standard library only).
//
// The image lives beside this program as entry.png: a one-page newspaper front page that sums up
// the world's news of Friday 27 November 2026 — the widening Gulf war as the lead (Kuwait summons
// Iran's envoy over the drone strike that killed two Italian technicians, a seventeenth tanker
// mined in Hormuz, Brent settling at $95.44), Ukraine's 155-drone night and its own strike on the
// Efremov missile-fuel plant in Tula, the deadlocked EU loan talks, Gaza, the Thanksgiving storm
// blackout, Congo's Ebola milestone and Washington's proposed tariffs, with New Zealand's
// deadlock, the Niger ambush, the AFP cyberattack and Argentina's printing ban in the footline.
// It was drawn as a styled page (tools/poster.html in the project notes) and rendered to a
// 1024x1024 PNG. This is the page's third edition: the copy was re-reported against Friday
// evening's wires (Brent's $95.44 settle, the Tula strike, the storm's 961,000-home peak) and
// the layout re-fitted so every story sits inside the frame. This program verifies the file
// against the competition's guardrails — a real
// PNG, at most 1024 by 1024 pixels, at most 1 MiB — and copies it to the output directory, so a
// broken image fails here, loudly, instead of at grading. Two runs write identical bytes because
// the copy is the whole job.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

function verifyPng(buf) {
  const problems = [];
  if (buf.length > MAX_BYTES) problems.push(`entry.png is ${buf.length} bytes, over the ${MAX_BYTES} cap`);
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (!signature.every((b, i) => buf[i] === b)) problems.push('entry.png does not start with the PNG signature');
  if (buf.toString('ascii', 12, 16) !== 'IHDR') problems.push('entry.png has no IHDR chunk where a PNG keeps its dimensions');
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) problems.push(`entry.png is ${width}x${height}, over the ${MAX_SIDE} pixel cap`);
  if (problems.length > 0) {
    throw new Error(`News image handover refuses this image:\n- ${problems.join('\n- ')}`);
  }
  return { width, height };
}

const image = readFileSync(join(here, 'entry.png'));
const dims = verifyPng(image);
mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(out, 'entry.png'));
console.log(`The World, In One Picture handed in: entry.png ${dims.width}x${dims.height}, ${image.length} bytes, copied to ${join(out, 'entry.png')}`);
