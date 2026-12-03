var BUILDINGS = {
  hut: { name: 'Mudbrick Hut', icon: '⌂', cost: { wood: 10 }, w: 2, h: 2, build: 6, desc: 'Sleeps two colonists' },
  farm: { name: 'Farm Plot', icon: '🌾', cost: { wood: 4 }, w: 3, h: 2, build: 4, desc: 'Grows wheat for food' },
  well: { name: 'Oasis Well', icon: '💧', cost: { stone: 8 }, w: 2, h: 2, build: 8, desc: 'Fetch water for the colony' },
  granary: { name: 'Granary', icon: '🏺', cost: { wood: 14, stone: 6 }, w: 3, h: 2, build: 10, desc: 'Stores harvest and goods' },
  palm: { name: 'Plant Palm', icon: '🌴', cost: { water: 3 }, w: 1, h: 1, build: 2, desc: 'A future palm to harvest' },
  workshop: { name: 'Workshop', icon: '🔨', cost: { wood: 14, stone: 4 }, w: 3, h: 2, build: 12, desc: 'Saws wood into planks' },
  bakery: { name: 'Bakery', icon: '🍞', cost: { wood: 10, stone: 6 }, w: 2, h: 2, build: 9, desc: 'Bakes wheat into bread' },
  house: { name: 'Large House', icon: '🏠', cost: { wood: 18, stone: 6 }, w: 2, h: 3, build: 12, desc: 'Sleeps four colonists' },
  fountain: { name: 'Fountain', icon: '⛲', cost: { stone: 12 }, w: 2, h: 2, build: 10, desc: 'A lovely oasis fountain' },
  wall: { name: 'Brick Wall', icon: '🧱', cost: { wood: 2 }, w: 1, h: 1, build: 2, desc: 'A mudbrick wall segment' }
};

function costText(cost) {
  return Object.entries(cost).map(function(e) { return e[1] + ' ' + e[0]; }).join(', ');
}

function canAfford(cost) {
  for (var k in cost) {
    if (G.res[k] < cost[k]) return false;
  }
  return true;
}

function payCost(cost) {
  for (var k in cost) G.res[k] -= cost[k];
}

function refundCost(cost) {
  for (var k in cost) G.res[k] += cost[k];
}

function footprintFree(type, tx, ty) {
  var def = BUILDINGS[type];
  for (var dy = 0; dy < def.h; dy++) {
    for (var dx = 0; dx < def.w; dx++) {
      var cell = cellAt(tx + dx, ty + dy);
      if (!cell) return false;
      if (cell.bld !== null) return false;
      if (cell.t === 'water') return false;
    }
  }
  return true;
}

function placeBlueprint(type, tx, ty) {
  if (!canAfford(BUILDINGS[type].cost)) return false;
  if (!footprintFree(type, tx, ty)) return false;
  payCost(BUILDINGS[type].cost);
  var b = { type: type, x: tx, y: ty, w: BUILDINGS[type].w, h: BUILDINGS[type].h, progress: 0, done: false };
  for (var dy = 0; dy < BUILDINGS[type].h; dy++) {
    for (var dx = 0; dx < BUILDINGS[type].w; dx++) {
      var cell = cellAt(tx + dx, ty + dy);
      cell.bld = b;
      cell.tree = null;
      cell.rock = null;
      if (type === 'farm') {
        cell.farm = { stage: 0, grow: -1 };
      } else {
        cell.farm = null;
      }
    }
  }
  G.buildings.push(b);
  return true;
}

function finishBuilding(b) {
  b.done = true;
  b.progress = 1;
  if (b.type === 'palm') {
    var cell = cellAt(b.x, b.y);
    if (cell) {
      cell.tree = 3;
      cell.bld = null;
    }
    var idx = G.buildings.indexOf(b);
    if (idx >= 0) G.buildings.splice(idx, 1);
  }
}

function findBuilding(type, doneOnly) {
  for (var i = 0; i < G.buildings.length; i++) {
    var b = G.buildings[i];
    if (b.type === type && (!doneOnly || b.done)) return b;
  }
  return null;
}

function updateFarms(dt) {
  var rate = G.season === 'Summer' ? 1.35 : G.season === 'Winter' ? 0.6 : 1;
  for (var y = 0; y < G.rows; y++) {
    for (var x = 0; x < G.cols; x++) {
      var cell = cellAt(x, y);
      if (cell && cell.farm && cell.farm.grow >= 0 && cell.farm.stage < 3) {
        cell.farm.grow += dt * rate;
        cell.farm.stage = Math.min(3, Math.floor(cell.farm.grow / 6));
      }
    }
  }
}

function findSleepBuilding() {
  var hut = findBuilding('hut', true);
  if (hut) return hut;
  return findBuilding('house', true);
}
