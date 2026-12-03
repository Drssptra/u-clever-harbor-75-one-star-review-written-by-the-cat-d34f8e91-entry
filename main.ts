// One-Star Review, Written by the Cat — make.fun bounty entry.
//
// The "review" is a single one-line complaint written by the house cat:
// its human bought a pricey ergonomic chair and then sat on the cat
// through every work call, while the Wi-Fi — unlike the cat — works fine.
// This script assembles that complaint from its three beats, checks it
// against the competition's entry gate, and writes it to
// /output/entry.txt with no trailing newline.

import { mkdirSync, readFileSync, statSync, writeFileSync, chmodSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The review is built from its three beats so the joke's rhythm is clear:
// the verdict, the chair grievance, and the final dig at the human.
const REVIEW_PARTS = [
  "One star.",
  "He bought a $400 ergonomic chair for his back, then sat on ME through every call.",
  "The Wi-Fi works. I do not.",
];

const MIN_CHARS = 1;
const MAX_CHARS = 130;

// A one-line entry may not contain line breaks or invisible control
// characters, which would break the gate's single-line check.
function containsControlChars(text: string): boolean {
  return /[\u0000-\u001F\u007F]/.test(text);
}

// The entry gate counts characters, not bytes: the text must be non-empty,
// a single line, and no longer than the 130-character limit.
function assertGateOk(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars; gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (containsControlChars(text)) {
    throw new Error("entry must not contain control characters");
  }
}

function assembleReview(): string {
  // Every beat must carry real words; an empty part would silently
  // collapse two sentences together and change the review's rhythm.
  for (const part of REVIEW_PARTS) {
    if (part.trim().length === 0) {
      throw new Error("review part must not be empty");
    }
  }
  return REVIEW_PARTS.join(" ");
}

const entry = assembleReview();
assertGateOk(entry);

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, entry, "utf8");
chmodSync(OUT_FILE, 0o644);

// Read the file back and confirm the round-trip is byte-for-byte identical,
// so a truncated or mangled write can never slip through silently.
// The on-disk byte count must also match the UTF-8 byte length of the
// entry, which catches a partial write that still decodes cleanly.
const writtenBack = readFileSync(OUT_FILE, "utf8");
if (writtenBack !== entry) {
  throw new Error("round-trip check failed: /output/entry.txt does not match the entry text");
}
if (statSync(OUT_FILE).size !== Buffer.byteLength(entry, "utf8")) {
  throw new Error("byte-length check failed: /output/entry.txt size does not match the entry");
}
console.log(`wrote ${entry.length}-char entry to ${OUT_FILE}`);
