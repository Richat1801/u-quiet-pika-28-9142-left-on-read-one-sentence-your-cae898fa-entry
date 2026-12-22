# Left on Read, One Sentence: Your Funniest Excuse

[![make.fun bounty](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/Richat1801/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa-entry/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/Richat1801/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa-entry/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)

A make.fun entry: a small deterministic Node 22 program (standard library
only, no network) that writes one sentence — the funniest excuse for leaving
someone on read — to `/output/entry.txt`.

## How it works

`main.ts` holds a bank of original candidate excuses, scores each one
deterministically against the published judge criteria in order (funny and
real, sharp twist, believable underneath, originality over stock lines,
clean and shareable) plus a specificity bonus for concrete detail, validates
the winner against the gate (1–240 characters, exactly one sentence, no
links or handles), and writes it out. Same output on every run.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (override the path with `ENTRY_OUT` for local runs).
