// world.js — terrain and grid helpers for Sahara Settlers

var TILE = 32;
var COLS = 40;
var ROWS = 21;

function makeRng(seed) {
  var state = seed >>> 0;
  return function() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return (state >>> 0) / 4294967296;
  };
}

function cellAt(tx, ty) {
  if (tx < 0 || tx >= COLS || ty < 0 || ty >= ROWS) return null;
  return G.grid[ty][tx];
}

function inBounds(tx, ty) {
  return tx >= 0 && tx < COLS && ty >= 0 && ty < ROWS;
}

function isPassable(tx, ty) {
  if (!inBounds(tx, ty)) return false;
  var c = G.grid[ty][tx];
  if (c.t === 'water') return false;
  if (c.tree !== null) return false;
  if (c.rock !== null) return false;
  if (c.bld !== null) return false;
  return true;
}

function generateWorld(seed) {
  G.rand = makeRng(seed);
  G.grid = new Array(ROWS);
  for (var y = 0; y < ROWS; y++) {
    G.grid[y] = new Array(COLS);
    for (var x = 0; x < COLS; x++) {
      G.grid[y][x] = { t: 'sand', shade: 0.92 + G.rand() * 0.16, tree: null, rock: null, farm: null, bld: null, tuft: 0, flower: false, pebble: false, shore: false, deco: null };
    }
  }

  var cx = 6.5, cy = 10, rx = 4.2, ry = 3.2;
  for (var y = 0; y < ROWS; y++) {
    for (var x = 0; x < COLS; x++) {
      var dx = (x + 0.5 - cx) / rx;
      var dy = (y + 0.5 - cy) / ry;
      if (dx * dx + dy * dy <= 1) G.grid[y][x].t = 'water';
    }
  }

  for (var y = 0; y < ROWS; y++) {
    for (var x = 0; x < COLS; x++) {
      if (G.grid[y][x].t === 'water') continue;
      var near = [[1,0],[-1,0],[0,1],[0,-1]];
      for (var n = 0; n < 4; n++) {
        var nx = x + near[n][0], ny = y + near[n][1];
        if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && G.grid[ny][nx].t === 'water') G.grid[y][x].shore = true;
      }
    }
  }

  for (var y = 0; y < ROWS; y++) {
    for (var x = 0; x < COLS; x++) {
      if (G.grid[y][x].t === 'water') continue;
      var dx = (x + 0.5 - cx) / (rx + 1.6);
      var dy = (y + 0.5 - cy) / (ry + 1.6);
      if (dx * dx + dy * dy <= 1) G.grid[y][x].t = 'grass';
    }
  }

  for (var i = 0; i < 44; i++) {
    var gx = Math.floor(G.rand() * COLS);
    var gy = Math.floor(G.rand() * ROWS);
    var c = G.grid[gy][gx];
    if (c.t !== 'water' && c.t !== 'path') {
      c.t = 'grass';
      if (gx + 1 < COLS) G.grid[gy][gx + 1].t = 'grass';
      if (gy + 1 < ROWS) G.grid[gy + 1][gx].t = 'grass';
      if (gx + 1 < COLS && gy + 1 < ROWS && G.grid[gy + 1][gx + 1].t !== 'water') G.grid[gy + 1][gx + 1].t = 'grass';
    }
  }

  for (var x = 8; x <= 38; x++) {
    if (G.grid[10][x].t === 'sand') G.grid[10][x].t = 'path';
  }
  for (var y = 2; y <= 19; y++) {
    if (G.grid[y][20].t === 'sand') G.grid[y][20].t = 'path';
  }
  for (var x = 5; x <= 36; x++) {
    var pc = G.grid[15][x];
    if (pc.t === 'sand' || pc.t === 'grass') pc.t = 'path';
  }
  for (var y = 3; y <= 18; y++) {
    var vc = G.grid[y][28];
    if (vc.t === 'sand' || vc.t === 'grass') vc.t = 'path';
  }
  for (var y = 3; y <= 19; y++) {
    var wc = G.grid[y][12];
    if (wc.t === 'sand') wc.t = 'path';
  }

  var groves = 0;
  for (var g = 0; g < 40 && groves < 5; g++) {
    var gx2 = Math.floor(G.rand() * COLS);
    var gy2 = Math.floor(G.rand() * ROWS);
    var gc = G.grid[gy2][gx2];
    if (gc.t !== 'grass' || gc.tree !== null) continue;
    groves++;
    var count = 3 + Math.floor(G.rand() * 3);
    for (var k = 0; k < count; k++) {
      var px2 = gx2 + Math.floor(G.rand() * 5) - 2;
      var py2 = gy2 + Math.floor(G.rand() * 5) - 2;
      if (px2 < 0 || px2 >= COLS || py2 < 0 || py2 >= ROWS) continue;
      var cell2 = G.grid[py2][px2];
      if ((cell2.t === 'grass' || cell2.t === 'sand') && cell2.tree === null && cell2.rock === null) cell2.tree = 3;
    }
  }
  for (var i = 0; i < 9; i++) {
    var tx = Math.floor(G.rand() * COLS);
    var ty = Math.floor(G.rand() * ROWS);
    var c = G.grid[ty][tx];
    if ((c.t === 'grass' || c.t === 'sand') && c.t !== 'path' && c.t !== 'water') {
      c.tree = 3;
    }
  }

  for (var i = 0; i < 11; i++) {
    var tx = Math.floor(G.rand() * (COLS - 26)) + 26;
    var ty = Math.floor(G.rand() * ROWS);
    var c = G.grid[ty][tx];
    if (c.t === 'sand') c.rock = 4;
  }

  for (var y = 6; y <= 15; y++) {
    for (var x = 15; x <= 25; x++) {
      G.grid[y][x].tree = null;
      G.grid[y][x].rock = null;
    }
  }

  for (var y = 0; y < ROWS; y++) {
    for (var x = 0; x < COLS; x++) {
      var dc = G.grid[y][x];
      if (dc.t === 'grass') {
        var r = G.rand();
        dc.tuft = r < 0.35 ? 0 : (r < 0.8 ? 1 : 2);
        dc.flower = G.rand() < 0.12;
      } else if (dc.t === 'sand') {
        dc.pebble = G.rand() < 0.14;
      }
    }
  }
}

function bfsPath(sx, sy, goalFn) {
  if (goalFn(sx, sy, G.grid[sy][sx])) return [];
  var queue = [[sx, sy]];
  var visited = new Set();
  visited.add(sy * COLS + sx);
  var parent = new Map();
  var dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  while (queue.length > 0) {
    var cur = queue.shift();
    var x = cur[0], y = cur[1];
    for (var i = 0; i < 4; i++) {
      var nx = x + dirs[i][0], ny = y + dirs[i][1];
      var key = ny * COLS + nx;
      if (!inBounds(nx, ny) || !isPassable(nx, ny) || visited.has(key)) continue;
      visited.add(key);
      parent.set(key, y * COLS + x);
      if (goalFn(nx, ny, G.grid[ny][nx])) {
        var path = [];
        var k = key;
        while (parent.has(k)) {
          var tx = k % COLS, ty = (k / COLS) | 0;
          path.unshift([tx, ty]);
          k = parent.get(k);
        }
        return path;
      }
      queue.push([nx, ny]);
    }
  }
  return null;
}

function nearestFreeAdjacent(tx, ty) {
  var dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  for (var i = 0; i < 4; i++) {
    var nx = tx + dirs[i][0], ny = ty + dirs[i][1];
    if (isPassable(nx, ny)) return [nx, ny];
  }
  return null;
}