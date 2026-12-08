# PitchCraft 5v5

[![make.fun bounty](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
![Current rank](https://make.fun/badge/best-soccer-game-20261207-1600/devendrakhan289-ux/pitchcraft-5v5-soccer/rank.svg)
![Current reward](https://make.fun/badge/best-soccer-game-20261207-1600/devendrakhan289-ux/pitchcraft-5v5-soccer/reward.svg)

参赛页面：[Make the best soccer game on make.fun](https://make.fun/bounty/best-soccer-game-20261207-1600)

**PitchCraft 5v5** is a self-contained, offline 5v5 arcade soccer game built with plain JavaScript, HTML5 Canvas 2D, and procedural Web Audio API sound effects. It requires zero external dependencies and makes zero network requests.

You control **Harbor FC** (Blue) against CPU-controlled **Cinder Utd** (Red) on a floodlit stadium pitch with an animated crowd, lofted ball physics, smart teammates, diving goalkeepers, and full set-piece rules.

## Controls

| Key | Action |
| --- | --- |
| `W` `A` `S` `D` or `Arrow Keys` | Move the active Blue player (nearest to the ball, highlighted in gold) |
| `Shift` | Sprint (drains stamina, recovers when jogging or standing) |
| `Space` | Shoot toward the opponent's goal when in possession (hold to charge power & loft); lunge/tackle when defending |
| `X` | Pass to the best-placed open teammate |
| `Enter` | Kick off / continue after goals or Half Time |
| `P` | Pause / resume the match and clock (shows a `PAUSED` overlay) |
| `M` | Toggle audio mute (`SFX: ON` / `SFX: MUTED` badge shown in the top HUD; also clickable) |
| `R` | Restart the match immediately |

Mouse clicks are also supported on title, pause, half-time, and full-time overlay buttons, as well as the HUD mute indicator.

## Sound Effects (Offline Web Audio API)

All audio is synthesized locally with the browser's Web Audio API (no external audio files or network requests):

- **Kick blip:** Short percussive blip whenever the ball is passed, shot, or tackled.
- **Referee whistle:** Plays at kick-off, set pieces, Half Time, and Full Time.
- **Goal jingle & crowd roar:** Plays an ascending goal fanfare jingle alongside a synthesized stadium crowd roar whenever a goal is scored.
- **Mute toggle:** Press `M` (or click the `SFX: ON (M)` / `SFX: MUTED (M)` pill in the HUD) to mute or unmute at any time.

## Match Rules Summary

- **Teams:** 5v5 — 1 Goalkeeper, 2 Defenders, and 2 Forwards per side.
- **Match Length:** Two halves of `2:00` each. Teams swap ends at Half Time, and the match concludes at Full Time with a full stats breakdown (score, shots, passes, and possession).
- **Ball & Goalkeepers:** 2.5D lofted ball physics let shots rise over defenders and bounce off posts. Goalkeepers track shots, parry or catch inside the box, and distribute upfield.
- **Set Pieces:** Crossing the touchlines awards a **Throw-In**; crossing the goal line awards a **Corner Kick** (last touched by defender) or **Goal Kick** (last touched by attacker).
- **After a Goal:** The stadium crowd celebrates, confetti bursts from the net, and the conceding team kicks off from the center spot.

## How to Run

### Play in Browser

Open `game/index.html` directly in desktop Chrome, or serve `game/` with any static HTTP server:

```bash
python3 -m http.server 8080 --directory game
```

Then visit `http://localhost:8080`.

### Build the Submission Output (`out/`)

Requires Node.js 22.18+:

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and generates `out/dossier.json` using `vendor/makefun-game.ts`.
