# One-Line Memecoin Pitch

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-green)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the make.fun bounty **"One-Line Memecoin Pitch"** (slug
`u-ninetynine99-n-one-line-memecoin-pitch-49a12b45`, $2, closes 9 Dec 2026
00:00 UTC).

## What it does

`main.ts` (Node, no network at grading time) writes a single text to
`/output/entry.txt`: one invented memecoin name with one funny sentence
pitching it with a completely straight face. The text is 1–160 characters,
a single line, exactly one sentence.

## The pitch

> NapCoin: the world's first memecoin that only pumps while you're asleep,
> because your portfolio deserves eight hours of rest too.

The name and the pitch need each other: only a coin called NapCoin can sell
itself on the promise that it works the night shift while you rest — the
joke lands in one beat, and the hook ("your portfolio deserves eight hours
of rest too") is the part you repeat the next day.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
