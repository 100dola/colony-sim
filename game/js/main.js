var SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
var DAY_LENGTH = 90;
var G = null;
var canvasEl = null;
var ctx2d = null;
var lastTs = 0;

function seasonForDay(day) {
  return SEASONS[Math.floor((day - 1) / 2) % 4];
}

function makeDoneBuilding(type, tx, ty) {
  var def = BUILDINGS[type];
  var b = { type: type, x: tx, y: ty, w: def.w, h: def.h, progress: 1, done: true };
  for (var dx = 0; dx < def.w; dx++) {
    for (var dy = 0; dy < def.h; dy++) {
      var cell = cellAt(tx + dx, ty + dy);
      if (cell) {
        cell.bld = b;
        cell.tree = null;
        cell.rock = null;
        if (type === 'farm') cell.farm = { stage: 0, grow: -1 };
      }
    }
  }
  G.buildings.push(b);
  return b;
}

function makeSiteBuilding(type, tx, ty, progress) {
  var def = BUILDINGS[type];
  var b = { type: type, x: tx, y: ty, w: def.w, h: def.h, progress: progress, done: false };
  for (var dx = 0; dx < def.w; dx++) {
    for (var dy = 0; dy < def.h; dy++) {
      var cell = cellAt(tx + dx, ty + dy);
      if (cell) { cell.bld = b; cell.tree = null; cell.rock = null; }
    }
  }
  G.buildings.push(b);
  return b;
}

function plantTree(tx, ty) {
  var c = cellAt(tx, ty);
  if (c && c.t !== 'water' && c.bld === null && c.tree === null && c.rock === null) c.tree = 3;
}

function setDeco(tx, ty, kind) {
  var c = cellAt(tx, ty);
  if (c && c.t !== 'water' && c.bld === null && c.tree === null) c.deco = kind;
}

function placeStartingSettlement(shot) {
  makeDoneBuilding('granary', 19, 8);
  makeDoneBuilding('hut', 16, 5);
  makeDoneBuilding('hut', 23, 5);
  makeDoneBuilding('well', 11, 8);
  makeDoneBuilding('farm', 12, 13);
  makeDoneBuilding('farm', 17, 13);
  makeDoneBuilding('farm', 22, 13);
  if (shot === 'late') {
    makeDoneBuilding('hut', 26, 9);
    makeDoneBuilding('farm', 12, 16);
  }
  if (shot === 'work') {
    makeSiteBuilding('house', 27, 12, 0.45);
    makeSiteBuilding('granary', 31, 14, 0.3);
    makeDoneBuilding('bakery', 18, 11);
    makeDoneBuilding('well', 25, 11);
    makeDoneBuilding('hut', 32, 6);
    makeDoneBuilding('farm', 27, 16);
    makeDoneBuilding('hut', 13, 2);
    plantTree(12, 5); plantTree(22, 4); plantTree(30, 3); plantTree(35, 9);
    plantTree(9, 16); plantTree(16, 12); plantTree(24, 19); plantTree(36, 14);
    setDeco(21, 11, 'stall'); setDeco(22, 12, 'rug'); setDeco(20, 12, 'sacks');
    setDeco(26, 9, 'crates'); setDeco(15, 11, 'pots');
  }
  if (shot === 'mature') {
    makeDoneBuilding('workshop', 15, 8);
    makeDoneBuilding('bakery', 23, 8);
    makeDoneBuilding('house', 26, 5);
    makeDoneBuilding('fountain', 28, 11);
    makeDoneBuilding('farm', 27, 13);
    makeDoneBuilding('farm', 12, 16);
    makeDoneBuilding('wall', 14, 4);
    makeDoneBuilding('wall', 29, 4);
    // North district
    makeDoneBuilding('house', 13, 1);
    makeDoneBuilding('hut', 18, 2);
    makeDoneBuilding('hut', 21, 2);
    makeDoneBuilding('house', 33, 1);
    makeDoneBuilding('hut', 36, 2);
    makeDoneBuilding('wall', 17, 4);
    makeDoneBuilding('wall', 21, 4);
    makeDoneBuilding('wall', 25, 4);
    // West and pond side
    makeDoneBuilding('hut', 3, 3);
    makeDoneBuilding('well', 10, 15);
    makeDoneBuilding('farm', 3, 15);
    makeSiteBuilding('hut', 8, 4, 0.5);
    // East district
    makeDoneBuilding('granary', 32, 8);
    makeDoneBuilding('bakery', 36, 8);
    makeDoneBuilding('workshop', 32, 12);
    makeDoneBuilding('hut', 36, 12);
    makeDoneBuilding('house', 32, 16);
    makeDoneBuilding('hut', 36, 16);
    makeDoneBuilding('farm', 35, 19);
    makeDoneBuilding('well', 30, 18);
    // South farm belt
    makeDoneBuilding('farm', 17, 16);
    makeDoneBuilding('farm', 22, 16);
    makeDoneBuilding('farm', 27, 16);
    makeDoneBuilding('farm', 17, 19);
    makeDoneBuilding('farm', 7, 18);
    makeDoneBuilding('hut', 4, 18);
    makeDoneBuilding('bakery', 24, 18);
    // Centre infill and a second construction site
    makeDoneBuilding('bakery', 18, 11);
    makeDoneBuilding('well', 25, 11);
    makeSiteBuilding('house', 31, 14, 0.35);
    // Planted palms across the town
    plantTree(12, 5); plantTree(13, 7); plantTree(11, 11); plantTree(12, 12);
    plantTree(2, 8); plantTree(2, 12); plantTree(2, 15); plantTree(9, 3);
    plantTree(15, 3); plantTree(24, 3); plantTree(28, 2); plantTree(31, 5);
    plantTree(35, 5); plantTree(38, 7); plantTree(38, 11); plantTree(35, 14);
    plantTree(30, 20); plantTree(26, 19); plantTree(20, 20); plantTree(14, 19);
    plantTree(10, 17); plantTree(5, 13); plantTree(6, 17); plantTree(33, 20);
    plantTree(38, 19); plantTree(22, 4); plantTree(16, 12); plantTree(30, 6);
    // Market props and household clutter
    setDeco(21, 11, 'stall'); setDeco(23, 11, 'stall'); setDeco(22, 11, 'crates');
    setDeco(20, 11, 'pots'); setDeco(22, 12, 'rug'); setDeco(24, 12, 'cart');
    setDeco(20, 12, 'sacks'); setDeco(24, 11, 'banner'); setDeco(18, 8, 'sacks');
    setDeco(22, 9, 'pots'); setDeco(26, 9, 'crates'); setDeco(13, 4, 'rug');
    setDeco(33, 4, 'rug'); setDeco(15, 4, 'pots'); setDeco(35, 9, 'crates');
    setDeco(35, 11, 'stall'); setDeco(31, 11, 'rug'); setDeco(30, 14, 'cart');
    setDeco(37, 14, 'pots'); setDeco(31, 9, 'sacks'); setDeco(16, 18, 'cart');
    setDeco(26, 18, 'crates'); setDeco(11, 18, 'pots'); setDeco(5, 17, 'rug');
    setDeco(29, 18, 'banner'); setDeco(17, 12, 'crates');
  }
}

function pregrowFarms(min, max) {
  for (var y = 0; y < G.rows; y++) {
    for (var x = 0; x < G.cols; x++) {
      var cell = G.grid[y][x];
      if (cell && cell.farm) {
        cell.farm.grow = min + G.rand() * (max - min);
        cell.farm.stage = Math.min(3, Math.floor(cell.farm.grow / 6));
      }
    }
  }
}
function initGame() {
  var params = new URLSearchParams(location.search);
  var seed = parseInt(params.get('seed') || '7', 10) || 7;
  var startDay = parseInt(params.get('day') || '1', 10) || 1;
  var shot = params.get('shot') || 'start';

  G = {
    seed: seed,
    rand: null,
    cols: COLS,
    rows: ROWS,
    tile: TILE,
    grid: [],
    res: { wood: 30, food: 20, stone: 12, water: 15, planks: 0, bread: 2 },
    buildings: [],
    colonists: [],
    day: startDay,
    tod: 0.30,
    season: seasonForDay(startDay),
    speed: 1,
    paused: false,
    buildType: null,
    menuOpen: false,
    mouse: { tx: 0, ty: 0, inside: false },
    selected: null,
    time: 0,
    popups: [],
    animals: []
  };

  G.rand = makeRng(seed);
  var todParam = parseFloat(params.get('tod') || '');
  if (!isNaN(todParam)) G.tod = todParam;
  generateWorld(seed);
  placeStartingSettlement(shot);
  if (shot === 'mature') { G.res.wood = 88; G.res.food = 74; G.res.stone = 46; G.res.water = 39; G.res.planks = 26; G.res.bread = 19; }
  else if (shot === 'work' || shot === 'late') { G.res.wood = 52; G.res.food = 38; G.res.stone = 22; G.res.water = 22; G.res.planks = 4; G.res.bread = 3; }
  pregrowFarms(shot === 'late' || shot === 'mature' ? 5 : 2, shot === 'late' || shot === 'mature' ? 21 : 14);
  if (shot === 'mature') {
    spawnColonists(['woodcutter', 'woodcutter', 'woodcutter', 'woodcutter', 'farmer', 'farmer', 'farmer', 'farmer', 'quarryman', 'quarryman', 'hauler', 'hauler', 'hauler', 'hauler', 'crafter', 'baker']);
  } else if (shot === 'work' || shot === 'late') {
    spawnColonists(['woodcutter', 'woodcutter', 'farmer', 'farmer', 'farmer', 'quarryman', 'hauler', 'hauler', 'hauler', 'crafter', 'baker']);
  } else {
    spawnColonists(['woodcutter', 'woodcutter', 'farmer', 'farmer', 'quarryman', 'hauler', 'hauler', 'crafter', 'baker']);
  }
  spawnAnimals();
  if (shot === 'work' || shot === 'late' || shot === 'mature') {
    G.colonists[0].carry = 'wood';
    G.colonists[2].carry = 'food';
  }

  var ff = parseFloat(params.get('ff') || '0');
  if (ff > 0) {
    var ffSteps = Math.floor(ff / 0.05);
    for (var fi = 0; fi < ffSteps; fi++) stepGame(0.05);
  }

  if (shot === 'mature') {
    G.popups.push({ x: 496, y: 246, text: '+2 planks', color: '#ffe9a8', t: -60 });
    G.popups.push({ x: 560, y: 498, text: '+3 food', color: '#fff', t: -60 });
    G.popups.push({ x: 1104, y: 306, text: '+2 stone', color: '#fff', t: -60 });
    G.popups.push({ x: 752, y: 246, text: '+1 bread', color: '#ffe9a8', t: -60 });
  }

  canvasEl = document.getElementById('game');
  ctx2d = canvasEl.getContext('2d');
  initUI(canvasEl);

  if (params.get('menu') === '1') toggleBuildMenu(true);
  refreshUI();
  lastTs = performance.now();
  requestAnimationFrame(gameLoop);
}

function stepGame(dt) {
  G.time += dt;
  G.tod += dt / DAY_LENGTH;
  if (G.tod >= 1) {
    G.tod -= 1;
    G.day++;
    G.season = seasonForDay(G.day);
  }
  updateFarms(dt);
  updateColonists(dt);
}

function gameLoop(ts) {
  requestAnimationFrame(gameLoop);
  var dt = Math.min(0.05, (ts - lastTs) / 1000);
  lastTs = ts;
  if (!G.paused) stepGame(dt * G.speed);
  drawGame(ctx2d);
  refreshUI();
}

initGame();