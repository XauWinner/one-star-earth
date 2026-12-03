// One-Star Earth: An Alien's Verdict — a one-star review of planet Earth
// filed by a disappointed alien tourist, in at most two sentences.
// The grievance: airport security seized the tourist's third eye as a liquid;
// the verdict is pure deadpan. Gate: /output/entry.txt must be UTF-8 text
// of 1-250 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Airport security confiscated my third eye as a liquid. One star; my remaining eyes saw nothing worth returning for.";

// Gate guard: enforce the sealed scorer's rules before writing anything.
const bytes = Buffer.byteLength(REVIEW, "utf8");
if (bytes < 1 || bytes > 250) {
  throw new Error(`review is ${bytes} bytes, outside 1-250`);
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("review must be one line");
}
if (REVIEW.trim().length === 0) {
  throw new Error("review must not be blank");
}
// At most two sentences: count sentence-terminating punctuation.
const terminators = (REVIEW.match(/[.!?]/g) || []).length;
if (terminators > 2) {
  throw new Error("review must be at most two sentences");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW);
