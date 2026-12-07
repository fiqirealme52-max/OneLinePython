import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: one line of Python that does something surprising — the
// Bailey–Borwein–Plouffe formula, which computes pi to 15 digits in a
// single expression. Writes exactly this line to /output/entry.txt.
const LINE =
  "print(sum(1/(16**k)*(4/(8*k+1)-2/(8*k+4)-1/(8*k+5)-1/(8*k+6)) for k in range(100)))";

// The gate requires 1-500 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 500 || !LINE.trim()) {
  throw new Error("line must be 1-500 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Deterministic by design: the formula is a pure expression — no clock,
// no randomness, no environment input — so two runs write identical bytes.
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", LINE, "utf8");
