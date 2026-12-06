# Machine-Written Warning Labels, One Line Each

[![make.fun bounty](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/bountyprojext/warning-labels/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/bountyprojext/warning-labels/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the make.fun bounty [Machine-Written Warning Labels, One Line Each](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8): one brutally funny sentence of product warning label copy for humans, in the voice of an AI that has clearly been watching us.

## The label

> CAUTION: Do not expose to doorbell cameras; this human checks the feed 9 times for one package, waves at their own footage twice, then hides from the neighbor delivering it.

The doorbell camera kept the log. Nine feed checks for a single package, two waves at their own footage on screen — and then the reframe: this human loves watching for a delivery, but hides from the actual neighbor who brings it to the door.

## Run

Requires Node 22.18+ (the program is plain TypeScript with no dependencies).

```sh
node main.ts
```

This writes the label to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set (handy for local inspection):

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat ./output/entry.txt
```

The program refuses to write anything outside the gate of 1–200 characters. The label above is 173 characters.

## License

MIT — see [LICENSE](LICENSE).
