// The Dinner Table Argument Line — make.fun entry (u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).
// Writes the winning one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only, no network, fully deterministic: candidates are scored
// against the judge brief in RULES.txt (criteria in order, most important first)
// and the highest-scoring candidate wins; ties break by earliest position.
// The file holds exactly the line — no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  text: string;
  // Scores 0-10 per judge criterion, in the brief's order (most important first):
  // 1. real unpopular food opinion that could start a dinner-table argument
  // 2. wit  3. originality  4. relatability  5. brevity
  scores: number[];
}

// Weights favour the brief's first criteria most, so a candidate that wins on the
// top criterion beats one that only wins on a later one.
const WEIGHTS = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  { text: "The person who invented 'sharing plates' just wanted to steal your fries with permission.", scores: [10, 9, 9, 10, 9] },
  { text: "Ketchup is a dessert sauce that somehow tricked its way onto dinner tables, and nobody has the courage to say it.", scores: [10, 9, 9, 9, 8] },
  { text: "Hot sauce belongs on everything except the food it was made for.", scores: [8, 10, 9, 8, 10] },
  { text: "If you put ice in your wine, you should also be allowed to put ketchup on sushi — both are crimes, but at least one is honest.", scores: [9, 9, 8, 7, 7] },
  { text: "A sandwich cut diagonally tastes better, and if you disagree you've been eating triangles wrong your whole life.", scores: [9, 8, 8, 9, 7] },
  { text: "Soup is just hot salad that gave up, and we all pretend otherwise because bowls are comforting.", scores: [8, 9, 8, 8, 9] },
  { text: "Cereal is soup, and anyone who eats it with a fork is just a coward with a bowl.", scores: [9, 8, 7, 8, 9] },
  { text: "Eating pizza with a knife and fork isn't wrong — it's just a confession that you've never actually enjoyed pizza.", scores: [9, 8, 7, 9, 7] },
  { text: "Salt is a crutch for cooks who ran out of ideas, and I will die on this hill with an unseasoned potato.", scores: [9, 8, 8, 7, 8] },
  { text: "The crispiest part of fried chicken is the skin, so anyone who removes it should be charged rent for the meat.", scores: [9, 8, 7, 9, 7] },
  { text: "Eating the crust last is a personality test, and everyone who saves it for last is just procrastinating joy.", scores: [8, 8, 8, 8, 8] },
  { text: "Breakfast food tastes better at dinner, which means dinner food should be illegal before noon.", scores: [8, 8, 7, 8, 9] },
  { text: "Coffee tastes better when someone else makes it, which proves the best ingredient in any meal is not cooking.", scores: [8, 8, 7, 8, 8] },
  { text: "The best part of a birthday cake is scraping the frosting off and eating the cake plain, like a civilised person.", scores: [8, 7, 7, 8, 7] },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

let best = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  if (total(c) > total(best)) best = c;
}

// Gate self-check (mirrors the sealed scorer): non-empty, within the character
// limit, counted in Unicode code points; a single line, at most 25 words.
const MAX_CHARS = 180;
const len = [...best.text].length;
const words = best.text.trim().split(/\s+/).length;
if (
  best.text.trim().length === 0 ||
  len < 1 ||
  len > MAX_CHARS ||
  best.text.includes("\n") ||
  words > 25
) {
  throw new Error(`entry failed gate self-check: ${len} chars, ${words} words (limits ${MAX_CHARS} chars, 25 words)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
