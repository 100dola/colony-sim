# Sahara Settlers

An original top-down oasis colony sim in vanilla JavaScript on canvas: named colonists chop palms, mine stone, farm wheat and fetch water on their own; you place buildings and keep the colony fed through the seasons.

## How to play

Open `game/index.html` in a desktop browser or serve the `game/` folder with any static server. Click **Build** or press **B**, pick a building, click the map to place it. Colonists construct and work autonomously. Watch wood, food, stone and water in the top bar. Colonists eat when hungry and sleep in huts at night. A day lasts 90 seconds and the season changes every two days.

## Buildings

- **Mudbrick Hut** — shelter for colonists to sleep
- **Farm Plot** — grow wheat for food
- **Oasis Well** — provides water
- **Granary** — stores food and resources
- **Plant Palm** — grows palm trees for wood

## Controls

- Mouse click to place buildings and inspect colonists/buildings
- **B** — toggle build menu
- **Space** — pause/resume
- **1 / 2 / 3** — set game speed (1×, 2×, 4×)
- **Esc** — cancel build mode, close inspector, close menu

## Tech

Vanilla JavaScript and canvas, no libraries, no network requests. The entry is handed in by `main.ts` on Node 22.

License: MIT