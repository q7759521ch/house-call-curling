# House Call Curling

<!-- ============================================================
     make.fun badge — TEMPLATE PLACEHOLDER, REPLACE BEFORE SUBMITTING
     The GitHub owner, repository name, and referral code are not
     known yet, so OWNER / REPO / REFERRAL below are placeholders.
     Before submitting: replace them with the real values and verify
     the badge URL pattern against the official make.fun kit/docs.
     Do not submit with the placeholders still in place.
     ============================================================ -->
[![make.fun](https://make.fun/badge/OWNER/REPO?ref=REFERRAL)](https://make.fun/OWNER/REPO?ref=REFERRAL)

> ⚠️ Badge above is a **template placeholder** (`OWNER` / `REPO` / `REFERRAL`).
> Replace it with the real owner, repository, and referral values — and
> confirm the exact badge URL format from the make.fun kit — before submitting.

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
| ![Aiming a draw in End 2](screenshots/01-aiming.png) | ![Sweeping a sliding stone](screenshots/02-sweeping.png) |
| ![End 3 scoring](screenshots/03-end-scoring.png) | ![Final-end hammer stone, tied 4–4](screenshots/04-final-hammer.png) |

Screenshots are real renders of the game (demo states via
`game/index.html?demo=aim|sweep|score|final&freeze=1`).

## Project layout

```
main.ts                  Node 22 entry point (grader runs this)
vendor/
  makefun-game.ts        NOT YET PRESENT — see "Submission checklist"
game/
  index.html             the whole game: static, offline, file://-safe
screenshots/             4 real gameplay renders (1280×720)
LICENSE                  MIT
README.md                this file
```

## Build / package

```sh
node main.ts
```

Copies `game/` and `screenshots/` (plus `README.md` / `LICENSE`) into
`$MAKEFUN_OUTPUT_DIR` — or `./out/` when that variable is unset — and
writes a `dossier.json` (title, description, how-to-play, features,
controls, screenshot list) alongside them.

`main.ts` intentionally does **not** import `vendor/makefun-game.ts`, so
local packaging works before the kit file exists; it records the vendor
status (`pending` / `present`) inside `dossier.json` instead.

## Submission checklist (make.fun)

- [ ] Copy `vendor/makefun-game.ts` **verbatim** from the official
      make.fun kit (do not hand-write a substitute).
- [ ] Adjust `buildDossier()` in `main.ts` to the kit's actual contract
      (function names, required fields, output layout) and wire in the
      kit entry point as the kit requires.
- [ ] Replace the badge placeholders (`OWNER` / `REPO` / `REFERRAL`) at
      the top of this README and verify the badge URL pattern.
- [ ] Re-run `node main.ts` and confirm the output directory contents.
- [ ] Confirm the game still makes zero network requests and plays
      offline from `file://`.

## License

MIT — see [LICENSE](LICENSE).
