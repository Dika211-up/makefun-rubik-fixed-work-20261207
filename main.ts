// SPDX-License-Identifier: GPL-3.0-only
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const min2phase = require('./vendor/min2phase.js');

const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
min2phase.initFull();
for (const id of readdirSync(input).sort()) {
  if (!/^i\d{3}$/.test(id)) continue;
  const cube = readFileSync(join(input, id, 'cube.txt'), 'utf8').trim();
  const search = new min2phase.Search();
  // Fixed search work keeps both grading executions byte-identical.
  const answer = search.solution(cube, 21, 100000, 20000, 0);
  if (/^Error/.test(answer)) throw new Error(`${id}: solver rejected input or exhausted its search`);
  const moves = answer.trim().split(/\s+/).filter(Boolean);
  if (moves.some(move => !/^[URFDLB](2|')?$/.test(move))) throw new Error(`${id}: invalid move`);
  mkdirSync(join(output, id), { recursive: true });
  writeFileSync(join(output, id, 'solution.txt'), moves.join(' ') + '\n');
}
