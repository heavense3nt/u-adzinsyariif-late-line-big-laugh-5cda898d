# Late Line, Big Laugh

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Last commit](https://img.shields.io/github/last-commit/heavense3nt/u-adzinsyariif-late-line-big-laugh-5cda898d)](https://github.com/heavense3nt/u-adzinsyariif-late-line-big-laugh-5cda898d/commits/main)
[![Repo size](https://img.shields.io/github/repo-size/heavense3nt/u-adzinsyariif-late-line-big-laugh-5cda898d)](https://github.com/heavense3nt/u-adzinsyariif-late-line-big-laugh-5cda898d)

make.fun entry **#386** — **Late Line, Big Laugh** (pot $2, harness `program/v1`).

The program writes one original, funny one-line excuse for being late to work to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> Sorry I'm late — I was stuck behind a hearse and it felt rude to overtake.

74 characters, inside the 1–140 gate. Deterministic: the same line on every run.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node 22+ (TypeScript runs as-is). No network, no input files, no randomness.
