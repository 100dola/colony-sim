var COLONIST_NAMES = ['Yassine','Amira','Karim','Layla','Omar','Sana','Bilal','Nour','Tariq','Hiba'];

var JOB_COLORS = { woodcutter:'#43a047', farmer:'#e0a526', quarryman:'#7e8ca3', hauler:'#4d96ff' };

var CARRY_GAIN = { wood:2, stone:2, food:3, water:2 };

function makeColonist(name, job, tx, ty) {
  return {
    name: name,
    job: job,
    x: tx * TILE + 16,
    y: ty * TILE + 16,
    path: [],
    task: null,
    state: 'idle',
    workT: 0,
    carry: null,
    hunger: 15 + G.rand() * 30,
    energy: 75 + G.rand() * 25,
    speed: 80,
    waitT: 0
  };
}

function spawnColonists(jobs) {
  for (var i = 0; i < jobs.length; i++) {
    var tx = 18 + (i % 3);
    var ty = 9 + Math.floor(i / 3);
    var free = nearestFreeAdjacent(tx, ty);
    if (free) { tx = free[0]; ty = free[1]; }
    var c = makeColonist(COLONIST_NAMES[i % COLONIST_NAMES.length], jobs[i], tx, ty);
    G.colonists.push(c);
  }
}

function colonistTile(c) {
  return [Math.floor(c.x / TILE), Math.floor(c.y / TILE)];
}

function findNearestCell(c, pred) {
  var ct = colonistTile(c);
  var best = null;
  var bestDist = 1e9;
  for (var y = 0; y < G.rows; y++) {
    for (var x = 0; x < G.cols; x++) {
      var cell = cellAt(x, y);
      if (cell && pred(cell)) {
        var d = Math.abs(x - ct[0]) + Math.abs(y - ct[1]);
        if (d < bestDist) {
          bestDist = d;
          best = [x, y];
        }
      }
    }
  }
  return best;
}

function pathToAdjacent(c, tx, ty) {
  var ct = colonistTile(c);
  if (Math.abs(ct[0] - tx) + Math.abs(ct[1] - ty) === 1 && isPassable(ct[0], ct[1])) {
    c.path = [];
    return true;
  }
  var path = bfsPath(ct[0], ct[1], function(x, y) {
    return isPassable(x, y) && Math.abs(x - tx) + Math.abs(y - ty) === 1;
  });
  if (path) {
    c.path = path;
    return true;
  }
  return false;
}

function pathToBuilding(c, b) {
  var ct = colonistTile(c);
  var footprint = [];
  for (var dy = 0; dy < b.h; dy++) {
    for (var dx = 0; dx < b.w; dx++) {
      footprint.push([b.x + dx, b.y + dy]);
    }
  }
  var adjacent = false;
  for (var i = 0; i < footprint.length; i++) {
    if (Math.abs(ct[0] - footprint[i][0]) + Math.abs(ct[1] - footprint[i][1]) === 1) {
      adjacent = true; break;
    }
  }
  if (adjacent && isPassable(ct[0], ct[1])) {
    c.path = [];
    return true;
  }
  var path = bfsPath(ct[0], ct[1], function(x, y) {
    if (!isPassable(x, y)) return false;
    for (var j = 0; j < footprint.length; j++) {
      if (Math.abs(x - footprint[j][0]) + Math.abs(y - footprint[j][1]) === 1) return true;
    }
    return false;
  });
  if (path) {
    c.path = path;
    return true;
  }
  return false;
}

function startTask(c, kind, dur, cx, cy) {
  c.task = { kind: kind, dur: dur, cx: cx, cy: cy };
  if (c.path.length === 0) {
    c.state = 'work';
    c.workT = dur;
  } else {
    c.state = 'go';
  }
}
function chooseTask(c) {
  if (c.carry) {
    var granary = findBuilding('granary', true);
    if (granary) {
      if (pathToBuilding(c, granary)) startTask(c, 'deliver', 0.5, granary.x, granary.y);
      else return;
    } else {
      if (pathToAdjacent(c, 20, 10)) startTask(c, 'deliver', 0.5, 20, 10);
      else return;
    }
    return;
  }

  if (c.hunger > 70 && G.res.food > 0) {
    var granary = findBuilding('granary', true);
    if (granary && pathToBuilding(c, granary)) {
      startTask(c, 'eat', 1.2, granary.x, granary.y);
      return;
    } else if (c.hunger > 85) {
      G.res.food--;
      c.hunger = 8;
      return;
    }
  }

  var night = (G.tod > 0.86 || G.tod < 0.18);
  if (night && c.energy < 55) {
    var hut = findBuilding('hut', true);
    if (hut && pathToBuilding(c, hut)) {
      startTask(c, 'sleep', 999, hut.x, hut.y);
      return;
    } else {
      c.path = [];
      startTask(c, 'sleep', 999, c.x, c.y);
      return;
    }
  }

  var blueprint = null;
  for (var i = 0; i < G.buildings.length; i++) {
    if (!G.buildings[i].done) { blueprint = G.buildings[i]; break; }
  }
  if (blueprint && (c.job === 'hauler' || c.job === 'woodcutter') && pathToBuilding(c, blueprint)) {
    c.task = { kind: 'build', dur: 0, bld: blueprint, cx: blueprint.x, cy: blueprint.y };
    c.state = c.path.length === 0 ? 'work' : 'go';
    return;
  }

  if (c.job === 'woodcutter') {
    var cell = findNearestCell(c, function(cell) { return cell.tree !== null; });
    if (cell && pathToAdjacent(c, cell[0], cell[1])) {
      startTask(c, 'chop', 2.2, cell[0], cell[1]);
      return;
    }
  } else if (c.job === 'quarryman') {
    var cell = findNearestCell(c, function(cell) { return cell.rock !== null; });
    if (cell && pathToAdjacent(c, cell[0], cell[1])) {
      startTask(c, 'mine', 2.6, cell[0], cell[1]);
      return;
    }
  } else if (c.job === 'farmer') {
    var ripe = findNearestCell(c, function(cell) {
      return cell.farm && cell.farm.stage === 3 && cell.bld && cell.bld.done;
    });
    if (ripe && pathToAdjacent(c, ripe[0], ripe[1])) {
      startTask(c, 'harvest', 1.6, ripe[0], ripe[1]);
      return;
    }
    var unplanted = findNearestCell(c, function(cell) {
      return cell.farm && cell.farm.grow < 0 && cell.bld && cell.bld.done;
    });
    if (unplanted && pathToAdjacent(c, unplanted[0], unplanted[1])) {
      startTask(c, 'plant', 1.2, unplanted[0], unplanted[1]);
      return;
    }
  } else if (c.job === 'hauler') {
    var well = findBuilding('well', true);
    if (well && pathToBuilding(c, well)) {
      startTask(c, 'fetch', 1.4, well.x, well.y);
      return;
    }
    var pond = findNearestCell(c, function(cell) { return cell.t === 'water'; });
    if (pond && pathToAdjacent(c, pond[0], pond[1])) {
      startTask(c, 'fetch', 1.4, pond[0], pond[1]);
      return;
    }
  }

  var cx = 20, cy = 11;
  var found = false;
  for (var attempt = 0; attempt < 8; attempt++) {
    var rx = cx + Math.floor(G.rand() * 13) - 6;
    var ry = cy + Math.floor(G.rand() * 13) - 6;
    if (inBounds(rx, ry) && isPassable(rx, ry)) {
      var path = bfsPath(colonistTile(c)[0], colonistTile(c)[1], function(x, y) { return x === rx && y === ry; });
      if (path) {
        c.path = path;
        startTask(c, 'wander', 0, rx, ry);
        found = true;
        break;
      }
    }
  }
  if (!found) {
    c.task = { kind: 'idle', dur: 1 };
    c.state = 'idle';
  }
}
function moveAlong(c, dt) {
  if (c.path.length === 0) return;
  var wp = c.path[0];
  var tx = wp[0] * TILE + TILE / 2;
  var ty = wp[1] * TILE + TILE / 2;
  var dx = tx - c.x;
  var dy = ty - c.y;
  var dist = Math.sqrt(dx * dx + dy * dy);
  var speed = c.speed * (c.carry ? 0.85 : 1);
  if (dist <= 2) {
    c.x = tx; c.y = ty;
    c.path.shift();
    if (c.path.length === 0 && c.state === 'go') {
      c.state = 'work';
      c.workT = c.task ? c.task.dur : 0;
    }
  } else {
    c.x += (dx / dist) * speed * dt;
    c.y += (dy / dist) * speed * dt;
  }
}

function completeTask(c) {
  var task = c.task;
  if (!task) return;
  switch (task.kind) {
    case 'chop':
      var cell = cellAt(task.cx, task.cy);
      if (cell && cell.tree !== null) {
        cell.tree--;
        if (cell.tree <= 0) {
          cell.tree = null;
          c.carry = 'wood';
        } else {
          c.task = { kind: 'chop', dur: 2.2, cx: task.cx, cy: task.cy };
          c.state = 'work';
          c.workT = 2.2;
          return;
        }
      }
      break;
    case 'mine':
      var cell = cellAt(task.cx, task.cy);
      if (cell && cell.rock !== null) {
        cell.rock--;
        if (cell.rock <= 0) {
          cell.rock = null;
          c.carry = 'stone';
        } else {
          c.task = { kind: 'mine', dur: 2.6, cx: task.cx, cy: task.cy };
          c.state = 'work';
          c.workT = 2.6;
          return;
        }
      }
      break;
    case 'plant':
      var cell = cellAt(task.cx, task.cy);
      if (cell && cell.farm) cell.farm.grow = 0;
      break;
    case 'harvest':
      var cell = cellAt(task.cx, task.cy);
      if (cell && cell.farm) {
        cell.farm.grow = -1;
        cell.farm.stage = 0;
        c.carry = 'food';
      }
      break;
    case 'fetch':
      c.carry = 'water';
      break;
    case 'deliver':
      if (c.carry) {
        G.res[c.carry] += CARRY_GAIN[c.carry];
        c.carry = null;
      }
      break;
    case 'eat':
      if (G.res.food > 0) G.res.food--;
      c.hunger = 8;
      break;
    case 'build':
      break;
    case 'sleep':
    case 'wander':
      break;
  }
  c.task = null;
  c.state = 'idle';
}

function updateColonists(dt) {
  for (var i = 0; i < G.colonists.length; i++) {
    var c = G.colonists[i];
    c.hunger = Math.min(100, c.hunger + dt * 0.5);
    var sleeping = c.task && c.task.kind === 'sleep';
    if (!sleeping) c.energy = Math.max(0, c.energy - dt * 0.20);
    if (c.state === 'idle') {
      chooseTask(c);
    } else if (c.state === 'go') {
      moveAlong(c, dt);
    } else if (c.state === 'work') {
      var task = c.task;
      if (task && task.kind === 'sleep') {
        c.energy = Math.min(100, c.energy + dt * 7);
        if (c.energy >= 99 || (G.tod > 0.22 && G.tod < 0.8)) {
          completeTask(c);
        }
      } else if (task && task.kind === 'build') {
        if (!task.bld || task.bld.done) {
          completeTask(c);
        } else {
          var def = BUILDINGS[task.bld.type];
          task.bld.progress += dt / def.build;
          if (task.bld.progress >= 1) {
            finishBuilding(task.bld);
            completeTask(c);
          }
        }
      } else {
        c.workT -= dt;
        if (c.workT <= 0) completeTask(c);
      }
    }
  }
}
