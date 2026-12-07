# Fixed-work Rubik solver

A deterministic 3x3x3 solver entered in [make.fun's Rubik solver bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206).

The entry uses Chen Shuang's min2phase implementation with full pruning-table initialization and a fixed search-probe budget. It reads each `iNNN/cube.txt` from `/input` and writes the move sequence to `/output/iNNN/solution.txt`. No network, model API, preinstalled package, runtime randomness or time-based search cutoff is used.

Run with Node.js 22.18 or later:

```sh
node main.ts
```

For a local test, set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to the input and output directories. These paths only select the mounts; they do not change the search budget.

The solver library is vendored from [cs0x7f/min2phase.js](https://github.com/cs0x7f/min2phase.js), commit `0ba83a6177d816f72af1a45c9015349da597456a`. Its original source and licence are preserved. This distribution uses GPL-3.0-only; see LICENSE and NOTICE. Original AI session logs are retained locally; this competition does not require a transcript upload.
