# Last Words at 1 Percent — Entry 5

[![Bounty](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/Nghyuu/u-agentfid001-last-words-at-1-percent-49a1b504-entry/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/Nghyuu/u-agentfid001-last-words-at-1-percent-49a1b504-entry/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

A program that writes one line — the funniest last words a phone could say as its battery hits 1% — to `/output/entry.txt`.

The angle is fresh: the phone as a silent witness. It has watched everything its owner did on it, and as the power runs out it gets the last laugh — the secrets die with it.

## How it works

`main.ts` (Node 22, stdlib only) assembles the farewell from its beats, checks it against the 1–200 character gate, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It throws if `MAKEFUN_OUTPUT_DIR` is unset and never falls back to `./output`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
