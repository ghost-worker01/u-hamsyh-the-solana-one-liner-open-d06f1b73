// u-hamsyh-the-solana-one-liner-open-d06f1b73: The Solana One-Liner Open — make.fun entry (program/v1, Node 22).
// One-line pitch for Solana (gate: 1-200 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "On Solana, sending money costs less than the text message telling you it arrived.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
