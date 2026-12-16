[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/s8fr2hf/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/s8fr2hf/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

# The Cartographer's Twins

A spot-the-difference voyage in three hand-drawn charts. An old mapmaker
drew every shore twice — and hid seven differences in each twin.

- **Chart I — Harbor at Dawn:** a lighthouse, fishing boats and a cat that
  may or may not be on the roof.
- **Chart II — Market Square:** a clock tower, stalls, balloons and a
  fountain that sometimes forgets to spray.
- **Chart III — Observatory Hill:** a moonlit dome, a comet, an owl and a
  lantern that burns the wrong colour.

Every scene is painted with canvas code — no image assets, no network.
Click a difference in either picture; found differences are ringed in
brass on both twins, with a counter of how many remain. Wrong marks cost
five seconds, hints pulse where a difference hides, and the keyboard
drives a brass ring (arrows + Enter, H for hint, R to restart).

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
python3 -m http.server --directory game 8080
```

## Hand-in

`node main.ts` copies `game/` and `screenshots/` to the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes `dossier.json` with
the kit's `buildDossier` from `vendor/makefun-game.ts`.
