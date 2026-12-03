// Late Line, Big Laugh — entry #386
// Writes one original one-line excuse for being late to work
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: the same
// line on every run, no network, no input files, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself, assembled from its two beats so the joke's
// structure stays visible: a straight-faced setup, then the
// twist — stuck behind a hearse, too polite to overtake.
const SETUP = "Sorry I'm late — I was stuck behind a hearse";
const PUNCHLINE = "and it felt rude to overtake.";
const LINE = `${SETUP} ${PUNCHLINE}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
