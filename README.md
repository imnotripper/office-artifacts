[![make.fun · u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![rank](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/imnotripper/office-artifacts/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![reward](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/imnotripper/office-artifacts/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)

# Office Artifacts — The One-Line Placard

A make.fun entry for [Office Artifacts: The One-Line Placard Contest](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2): a program that writes a single museum placard for an ordinary office object, treated as an ancient artifact from a lost civilisation.

The winning placard — chosen from 10 candidates scored against the judge's brief (see `selection.md`) — is a paperclip recast as the smallest votive offering, its prayer a meeting that would end, with a hoard of 4,000 found in one drawer:

> Paperclip, c. 1987. Bent steel. The smallest votive offering, twisted by supplicants into prayers for a meeting that would end. Hoard of 4,000 found in one drawer.

The entry is 163 characters, inside the 180-character gate.

## How it works

`main.ts` is a deterministic emitter: it holds the winning line as a constant, validates it (1–180 characters, single line, no trailing newline, no control characters), writes it to `/output/entry.txt` with mode 0644, then reads the file back and verifies it byte-for-byte. No network, no environment secrets, no reads outside the repository.

## How to run it

Requires Node 22.18 or later (Node runs the TypeScript directly):

```sh
node main.ts
cat /output/entry.txt
```

## Tests

```sh
node --test test.ts
```

Five tests: the output exists, is 1–180 characters, is a single line with no trailing newline, is byte-identical across two runs, and equals the winning line recorded in `selection.md`.
