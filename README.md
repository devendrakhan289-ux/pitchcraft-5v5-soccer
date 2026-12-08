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

Mouse clicks are also supported on title, pause, half-time, and full-time overlay buttons, as well as the `SFX` badge in the HUD.

## Sound Effects (Offline Web Audio API)

All audio is synthesized locally with the browser's Web Audio API (no external audio files or network requests).

- **Kick blip:** Short percussive blip whenever the ball is passed, shot, or tackled.
- **Referee whistle:** Plays at kick-off, set pieces, Half Time, and Full Time.
- **Goal jingle & crowd roar:** Plays an ascending goal fanfare jingle alongside a synthesized stadium crowd roar on every goal.
- **Mute toggle:** Press `M` (or click the `SFX: ON (M)` / `SFX: MUTED (M)` pill in the HUD) to mute or unmute all sounds.

## Match Rules Summary

- **Teams:** 5v5 — 1 Goalkeeper, 2 Defenders, and 2 Forwards per side.
- **Match Length:** Two halves of `2:00` each. Teams swap ends at Half Time, and the match concludes at Full Time with a winner or a draw.
- **Ball & Goalkeepers:** 2.5D lofted ball physics let shots rise over defenders and bounce off posts. Goalkeepers dive and punch shots away, and a held ball is released back into play.
- **Out of Bounds:** The ball never leaves play — a small, fast bounce-back keeps the action flowing arcade-style.
- **Set Pieces:** Goals, Half Time, and Full Time trigger kick-off sequences at centre.
- **Fouls & Cards:** Slide tackles from behind, or lunges from too far away, can be called a foul. The offending player is shown a yellow card; the other team restarts with a free kick.
- **Stamina:** Sprinting drains stamina. Tired players move slower until they recover.

## How to Play

1. Open `index.html` in any modern browser (or serve it with a static server — no build step required).
2. Press `Enter` (or click `START MATCH`) on the title screen to kick off.
3. Chase the ball, pass with `X`, shoot with `Space`, and sprint with `Shift`.
4. Win the match at Full Time — then press `R` to play again.

## Tech Stack

- **HTML5 Canvas 2D** — stadium rendering, players, ball physics, particles, and overlays.
- **Vanilla JavaScript** — game loop, AI, physics, state machine, and input handling.
- **Web Audio API** — all sound effects are synthesized in code.
- **Zero Dependencies** — no frameworks, no packages, no network calls.

## Project Structure

- `index.html` — the game shell: title screen, HUD, canvas, and the loading script.
- `src/main.js` — the entire game implementation (rendering, physics, AI, audio, and rules).

## Contributing

PRs and forks are welcome. Keep changes self-contained and dependency-free.
