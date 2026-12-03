[![make.fun · best-colony-sim-game-20261203-0200](https://make.fun/badge/best-colony-sim-game-20261203-0200.svg)](https://make.fun/bounty/best-colony-sim-game-20261203-0200?utm_source=github&utm_medium=readme&utm_campaign=best-colony-sim-game-20261203-0200)
[![rank](https://make.fun/badge/best-colony-sim-game-20261203-0200/100dola/colony-sim/rank.svg)](https://make.fun/bounty/best-colony-sim-game-20261203-0200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-colony-sim-game-20261203-0200)
[![reward](https://make.fun/badge/best-colony-sim-game-20261203-0200/100dola/colony-sim/reward.svg)](https://make.fun/bounty/best-colony-sim-game-20261203-0200?utm_source=github&utm_medium=readme&utm_campaign=best-colony-sim-game-20261203-0200)

# Sahara Settlers

A tiny desert-oasis colony sim in vanilla JS: named colonists chop palms, mine stone, farm wheat, fetch water, saw planks and bake bread through day/night cycles and four seasons.

## How to play

Open `game/index.html` in a desktop browser, or serve the `game/` folder with any static server (e.g. `npx serve game`).

## Controls

- **B** — toggle build menu
- **Space** — pause/resume
- **1 / 2 / 3** — set game speed (1×, 2×, 4×)
- Click a colonist or building to inspect
- **Esc** — cancel build mode, close inspector, close menu

## The economy

Six resources: **wood**, **food**, **stone**, **water**, **planks**, **bread**.  
Chop palms for wood, quarry stone, farm wheat for food, fetch well water. The **workshop** saws wood → planks; the **bakery** bakes food → bread. Colonists eat when hungry and sleep in huts at night.

## Buildings

Mudbrick Hut, Large House, Farm Plot, Oasis Well, Granary, Workshop, Bakery, Fountain, Brick Wall, Plant Palm.

## Colonists

Nine named colonists with jobs — two woodcutters, two farmers, a quarryman, two haulers, a crafter and a baker — each with hunger and energy needs. Goats and chickens also wander the oasis.

## Day cycle & seasons

A day lasts 90 seconds (Night → Dawn → Morning → Midday → Afternoon → Dusk). Season changes every two days: Spring, Summer, Autumn, Winter.

---

`main.ts` is the make.fun hand-in program that builds `dossier.json`.
