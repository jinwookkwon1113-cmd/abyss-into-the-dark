# ABYSS — Into the Dark

A browser-based 2D dark-fantasy roguelike prototype. No build step or external game engine is required.

## Run locally

Open `index.html` in a modern browser. To run the automated smoke checks, run `npm test` (Node.js 18+; no dependencies).

For a local web server, run:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Controls

- `W A S D` / arrow keys: move
- Mouse click or `SPACE`: attack toward the cursor / facing direction
- `E`: open nearby chest or enter an unlocked exit
- `Q`: drink a health potion
- `ESC`: pause
- Touch screens: on-screen directional pad, attack, potion, and interact controls
- `1`, `2`, `3`: choose a level-up upgrade

## Included in v0.1

- Procedurally assembled, connected room-and-corridor dungeons
- Five floors with increasing enemy difficulty
- Three enemy archetypes and a final-floor boss
- Real-time melee combat, enemy projectiles, hit feedback, and invulnerability frames
- XP, level-ups, three-choice upgrades, gold, potions, chests, and five relics
- Exit unlock condition, minimap, combat log, pause, defeat, and victory states
- Responsive layout for desktop and mobile screens

## Project structure

- `index.html` — game shell and HUD
- `styles.css` — visual layout and responsive styling
- `game.js` — procedural generation, simulation, combat, progression, and rendering
- `tests/smoke.test.cjs` — automated gameplay smoke checks

## Notes

This is the first playable vertical slice. The game intentionally uses procedural canvas artwork so it runs without downloaded art assets. Google Fonts are optional; the page falls back to system fonts if they are unavailable.
