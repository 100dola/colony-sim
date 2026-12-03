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
  if (shot === 'mature') { G.res.wood = 64; G.res.food = 46; G.res.stone = 30; G.res.water = 26; G.res.planks = 8; G.res.bread = 5; }
  else if (shot === 'work' || shot === 'late') { G.res.wood = 52; G.res.food = 38; G.res.stone = 22; G.res.water = 22; G.res.planks = 4; G.res.bread = 3; }
  pregrowFarms(shot === 'late' || shot === 'mature' ? 5 : 2, shot === 'late' || shot === 'mature' ? 21 : 14);
  spawnColonists(['woodcutter', 'woodcutter', 'farmer', 'farmer', 'quarryman', 'hauler', 'hauler', 'crafter', 'baker']);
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