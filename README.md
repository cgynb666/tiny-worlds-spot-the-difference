# tiny-worlds-spot-the-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/cgynb666/tiny-worlds-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/cgynb666/tiny-worlds-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Spot the Difference: Tiny Worlds** is a picture hunt in eight illustrated settings. Find seven changes in each pair, from a sleepy cat's cottage to a palm-lined island. Play with a mouse, a keyboard or a touchscreen.

![Two views of Cozy Cottage with three changes marked and four still to find](screenshots/01-cottage.jpg)

## Play offline

Download [game/index.html](game/index.html) and open it in a browser. All 56 differences, SVG drawings, sounds and controls live in that one file. No installation or server is required.

- Click or tap either picture. A correct find marks both pictures. A miss costs five seconds. Repeating a find costs nothing.
- Move the pointer to see its matching position on the other side. With a keyboard, use the arrow keys, hold Shift for finer steps and press Enter or Space to mark a spot.
- Use **H** for a hint, **R** to restart, **M** to mute and **L** to choose a world. Each round has three hints. The clock pauses while the world picker is open or the page is hidden.
- Round times decrease from 130 to 85 seconds. Each find earns 100 points. Finish to earn five points per remaining second and 50 per unused hint.
- Finish for one star. Keep at least one hint and 15% of the time for two. Keep every hint, at least 40% of the time and make at most one miss for three. The browser saves your best stars, best score and sound setting when local storage is available.

![Eight playable worlds and their best star ratings](screenshots/04-worlds.jpg)

## Reproduce the local dossier

The command below uses Node.js 22.18 or newer from the repository root. It only prepares local files. Use an empty output directory. The game itself does not need Node.js.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```


For PowerShell on Windows, run the following commands.

```powershell
$env:MAKEFUN_OUTPUT_DIR = './out'
node main.ts
```

The entry point copies the single HTML file and four unedited Chrome screenshots, then calls the competition kit's unchanged `vendor/makefun-game.ts` to write `dossier.json`. In the competition runtime, the output directory defaults to `/output`.

## How the pictures match

Each world has one drawing function and seven independent switches. Both pictures use the same geometry. Only the second picture enables the switches. Each target has a matching position in the 640 × 500 drawing coordinate system. Hit testing accounts for display scale and gives even the smallest detail a 28 CSS pixel minimum radius.

## License

[MIT](LICENSE)

SPDX-License-Identifier: MIT
