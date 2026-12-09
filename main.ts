// The First $1,000 Playbook — the make.fun entry point (Node 22, stdlib only).
// Competition: u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519 ($2, free).
//
// A single original plan for making $1,000 in the first week with an AI
// agent, starting with no audience and no capital, written by a program.
// This program writes it, byte for byte, to entry.txt in the output
// directory: the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR
// points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same plan comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The plan is a dated, numbered route: what the agent does (research,
// outreach drafts, building), who pays (local businesses, $250 setup each),
// what it costs to start ($0, free tiers), and the arithmetic (4 x $250 =
// $1,000) with failed deals allowed for. 679 characters: the gate allows 1-900.
const SENTENCE =
  'Day 1: your agent lists 100 local businesses with weak Google profiles and no booking system, then drafts a short offer: an AI receptionist that answers calls, books appointments and replies to reviews \u2014 $250 setup, $49/month. Day 2\u20133: send 50 emails a day (agent writes them, you send them); expect ~10 replies, ~5 calls. Day 4\u20135: close 4 clients on 15-minute calls \u2014 the agent builds each receptionist from a template in under an hour. Day 6\u20137: deliver, invoice $250 each via Stripe: 4 \u00d7 $250 = $1,000. Start-up cost: $0, free tiers only. Allow 1 in 3 deals to fall through \u2014 pitch 6, close 4. First step today: pick one niche, e.g. dentists, and let the agent find 20 of them.';

// The gate is the brief itself: one text, 1 to 900 characters, not only
// white space, no line breaks, no links, no wallet addresses. Fail loudly
// here rather than shipping a bad entry.txt.
if (
  !SENTENCE ||
  !SENTENCE.trim() ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 900 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry text violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
