# ABYSS — Into the Dark

A self-contained browser-based 2D dark-fantasy roguelike. The game is implemented in a single `index.html` file: no build step, package install, or game engine is required.

## Play

Open `index.html` in a modern browser, or enable GitHub Pages for this repository and visit the published site.

## Controls

- `W A S D` / arrow keys: move
- Mouse click or `SPACE`: attack
- `E`: open a nearby chest or enter an unlocked exit
- `Q`: drink a health potion
- `ESC`: pause or resume
- Touch devices: on-screen movement, attack, potion, and interaction controls

## v0.1 features

- Randomly assembled, connected dungeon rooms and corridors
- Five floors with increasing enemy difficulty
- Slimes, archers, brutes, and a final-floor boss
- Real-time melee combat and enemy projectiles
- XP, level-ups, three-choice upgrades, gold, potions, chests, and five relics
- Exit unlock condition, minimap, combat log, pause, defeat, and victory states
- Responsive desktop and mobile layout

## Project notes

All game logic, visuals, styles, and interface are embedded in `index.html`. The canvas uses procedural artwork, so no external image assets are required. Google Fonts are optional and fall back to system fonts when unavailable.


## Other project

- [Play ETERNIA](./eternia/) — cooperative fantasy RPG prototype (up to six players).


### ETERNIA update

See [ETERNIA accounts and class progression](./eternia/README.md) for the local account, level-five class awakening, and hidden class shrine systems.
