# House Call Curling

<!-- ============================================================
     make.fun badges — TEMPLATE PLACEHOLDERS, REPLACE BEFORE SUBMITTING
     Verified against the official kit's RULES.txt (repo_readme check):
     a GitHub entry's README carries this competition's three live
     badges as images and links to a page on make.fun, with no
     template placeholder left in the URLs. The public repository is
     not created yet, so {owner} / {repo} below are placeholders.
     Before submitting: replace them with the real GitHub owner and
     repository name. Do not submit with the placeholders in place.
     ============================================================ -->
[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/c/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/{owner}/{repo}/rank.svg)](https://make.fun/c/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/{owner}/{repo}/reward.svg)](https://make.fun/c/best-curling-game-20261228-2125)

> ⚠️ The rank/reward badges above are **template placeholders**
> (`{owner}` / `{repo}`). Replace them with the real GitHub owner and
> repository name before submitting; the competition badge is final.

An original, top-down curling game for the desktop browser. Aim with the
mouse, charge your throw, bend the stone with curl, and sweep the ice to
hold the line — across four ends against an AI opponent that draws to the
button, sets guards, plays takeouts, and sweeps its own light stones.

Everything is drawn with Canvas 2D and all sound is procedural WebAudio.
The game is a single static file with **no network requests and no external
assets**; it runs offline, including directly from `file://`.

## Play

Open `game/index.html` in a desktop browser. That's it — no build step,
no server, no dependencies.

### How to play

- **Goal:** out-score the AI over **4 ends**. Each end, both teams throw
  4 stones (you are red, the AI is blue).
- **Scoring:** only the team with the stone closest to the button (the
  centre of the house) scores — 1 point for each of its stones that is
  closer than the opponent's best stone.
- **Hammer:** the hammer team throws the last stone of the end. Score and
  you give the hammer away; blank an end (nobody scores) and it stays.
- **Aim:** move the mouse (or ↑ / ↓). The dotted line previews the shot at
  the current power and curl.
- **Curl:** `A` / `D`, ← / →, or the mouse wheel sets spin. The stone
  breaks sideways late, as it slows — aim wide and let it curl in.
- **Throw:** hold the mouse button or `Space` to charge power, release to
  deliver. Or set power with `W` / `S` and press `Enter`. The green band
  on the power meter is house weight.
- **Sweep:** while your stone slides, hold `Space` or the mouse button to
  brush the ice in front of it. Friction drops 38%, so the stone runs
  farther and straighter — watch the polished trail you leave behind.
- **Rules:** a stone that stops short of the far hog line without touching
  another stone is removed, as is any stone that runs past the back line
  or off the side. Takeouts are very much allowed.
- **Keys:** `P` / `Esc` pause · `H` help · `M` mute · `R` restart match.

## Screenshots

| | |
|---|---|
| ![Aiming a draw in End 2](screenshots/01-aiming.jpg) | ![Sweeping a sliding stone](screenshots/02-sweeping.jpg) |
| ![End 3 scoring](screenshots/03-end-scoring.jpg) | ![Final-end hammer stone, tied 4–4](screenshots/04-final-hammer.jpg) |

Screenshots are real renders of the game (demo states via
`game/index.html?demo=aim|sweep|score|final&freeze=1`).

## Project layout

```
main.ts                  Node 22 entry point (grader runs this)
vendor/
  makefun-game.ts        vendored make.fun library, copied byte for byte
                         from the official kit — do not edit
game/
  index.html             the whole game: static, offline, file://-safe
screenshots/             4 real gameplay renders (1280×720)
LICENSE                  MIT
README.md                this file
```

## Build / package

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Copies `game/` and `screenshots/` into `$MAKEFUN_OUTPUT_DIR` — `/output`
when that variable is unset, which is where the grader reads — and
writes `dossier.json` alongside them with `buildDossier` from
`vendor/makefun-game.ts` under this competition's gate caps (dossier
text ≤ 160 KiB, ≤ 4 screenshots of ≤ 256 KiB each, `game/` ≤ 993
entries / 48 MiB). The output holds exactly `game/`, `screenshots/`
and `dossier.json`, and two runs write identical bytes.

## Submission checklist (make.fun)

- [x] Copy `vendor/makefun-game.ts` **verbatim** from the official
      make.fun kit (sha256 verified against the kit's public metadata).
- [x] Wire `main.ts` to the kit contract: `buildDossier(outputDir, caps)`
      from `vendor/makefun-game.ts`, output to `/output`
      (`$MAKEFUN_OUTPUT_DIR` locally).
- [ ] Replace the badge placeholders (`{owner}` / `{repo}`) at the top
      of this README once the public repository exists, and set its
      GitHub About (website on make.fun, topic `makefun`).
- [ ] Bundle the build transcripts and run the kit's `check` on the
      exact commit to submit.
- [x] Confirm the game makes zero network requests and plays offline
      from `file://`.

## License

MIT — see [LICENSE](LICENSE).
