var toastTimer = null;

function toast(msg) {
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    el.style.opacity = '0';
  }, 2200);
}

function phaseName(tod) {
  if (tod < 0.20) return 'Night';
  if (tod < 0.30) return 'Dawn';
  if (tod < 0.45) return 'Morning';
  if (tod < 0.62) return 'Midday';
  if (tod < 0.78) return 'Afternoon';
  if (tod < 0.88) return 'Dusk';
  return 'Night';
}

function buildMenuItems() {
  var box = document.getElementById('build-items');
  box.innerHTML = '';
  var keys = Object.keys(BUILDINGS);
  for (var i = 0; i < keys.length; i++) {
    var key = keys[i];
    var def = BUILDINGS[key];
    var btn = document.createElement('button');
    btn.className = 'build-item';
    btn.dataset.type = key;
    btn.innerHTML = '<span class="bicon">' + (def.icon || '') + '</span><b>' + def.name + '</b> <span class="cost">' + costText(def.cost) + '</span><br><small>' + def.desc + '</small>';
    btn.title = def.desc + ' — costs ' + costText(def.cost);
    btn.addEventListener('click', function (e) {
      selectBuildType(e.currentTarget.dataset.type);
    });
    box.appendChild(btn);
  }
}
function selectBuildType(type) {
  if (!canAfford(BUILDINGS[type].cost)) {
    toast('Not enough resources for ' + BUILDINGS[type].name);
    return;
  }
  G.buildType = (G.buildType === type ? null : type);
  refreshUI();
}

function toggleBuildMenu(force) {
  G.menuOpen = (force !== undefined ? force : !G.menuOpen);
  document.getElementById('buildmenu').classList.toggle('hidden', !G.menuOpen);
}

function setSpeed(v) {
  G.speed = v;
  G.paused = false;
  refreshUI();
}

function togglePause() {
  G.paused = !G.paused;
  document.getElementById('btn-pause').textContent = G.paused ? 'Resume' : 'Pause';
  refreshUI();
}

function refreshUI() {
  document.getElementById('res-wood').textContent = G.res.wood;
  document.getElementById('res-food').textContent = G.res.food;
  document.getElementById('res-stone').textContent = G.res.stone;
  document.getElementById('res-water').textContent = G.res.water;
  document.getElementById('res-planks').textContent = G.res.planks;
  document.getElementById('res-bread').textContent = G.res.bread;
  document.getElementById('res-pop').textContent = G.colonists.length;
  document.getElementById('day-label').textContent = 'Day ' + G.day;
  document.getElementById('season-label').textContent = G.season;
  document.getElementById('phase-label').textContent = phaseName(G.tod);
  var speedBtns = document.querySelectorAll('[data-speed]');
  for (var i = 0; i < speedBtns.length; i++) {
    var btn = speedBtns[i];
    var active = !G.paused && G.speed === Number(btn.dataset.speed);
    btn.classList.toggle('active', active);
  }
  var buildItems = document.querySelectorAll('.build-item');
  for (var i = 0; i < buildItems.length; i++) {
    var btn = buildItems[i];
    var affordable = canAfford(BUILDINGS[btn.dataset.type].cost);
    btn.disabled = !affordable;
    btn.classList.toggle('selected', G.buildType === btn.dataset.type);
  }
  updateRoster();
  updateAlert();
}

function updateAlert() {
  var el = document.getElementById('alertbar');
  if (!el) return;
  if (G.res.food <= 0 && G.res.bread <= 0) { el.textContent = '⚠ No food left — colonists are going hungry!'; el.classList.remove('hidden'); }
  else if (G.res.food + G.res.bread < 6) { el.textContent = '⚠ Food is running low'; el.classList.remove('hidden'); }
  else el.classList.add('hidden');
}
function updateRoster() {
  G.rosterTick = (G.rosterTick || 0) + 1;
  if (G.rosterTick % 12 !== 1) return;
  var box = document.getElementById('roster-rows');
  if (!box) return;
  var html = '';
  for (var i = 0; i < G.colonists.length; i++) {
    var c = G.colonists[i];
    html += '<div class="rrow"><span class="rdot" style="background:' + (JOB_COLORS[c.job] || '#888') + '"></span>' +
      '<span class="rname">' + c.name + '</span> <span class="rtask">' + taskLabel(c) + '</span><br>' +
      '🍽<span class="rbar"><div style="width:' + Math.round(100 - c.hunger) + '%;background:#e0a526"></div></span>' +
      ' ⚡<span class="rbar"><div style="width:' + Math.round(c.energy) + '%;background:#4d96ff"></div></span></div>';
  }
  box.innerHTML = html;
}

function taskLabel(c) {
  if (c.task && c.task.kind === 'deliver' && c.carry) return 'Carrying ' + c.carry;
  if (!c.task) return c.state === 'work' ? 'Working' : 'Resting';
  switch (c.task.kind) {
    case 'chop': return 'Chopping a palm';
    case 'mine': return 'Mining stone';
    case 'plant': return 'Planting wheat';
    case 'harvest': return 'Harvesting wheat';
    case 'fetch': return 'Fetching water';
    case 'deliver': return 'Delivering goods';
    case 'eat': return 'Eating a meal';
    case 'build': return 'Building';
    case 'sleep': return 'Sleeping';
    case 'wander': return 'Wandering';
    case 'craft': return 'Sawing planks';
    case 'bake': return 'Baking bread';
    default: return 'Working';
  }
}

function showInspector(html) {
  var el = document.getElementById('inspector');
  el.innerHTML = html;
  el.classList.remove('hidden');
}

function hideInspector() {
  document.getElementById('inspector').classList.add('hidden');
  G.selected = null;
}

function inspectorForColonist(c) {
  return '<b>' + c.name + '</b> — ' + c.job +
    '<br>Status: ' + taskLabel(c) +
    '<br>Hunger <span class="bar"><div style="width:' + Math.round(100 - c.hunger) + '%;background:#e0a526"></div></span> ' + Math.round(100 - c.hunger) + '%' +
    '<br>Energy <span class="bar"><div style="width:' + Math.round(c.energy) + '%;background:#4d96ff"></div></span> ' + Math.round(c.energy) + '%' +
    (c.carry ? '<br>Carrying: ' + c.carry : '');
}

function inspectorForBuilding(b) {
  var def = BUILDINGS[b.type];
  return '<b>' + def.name + '</b><br>' + def.desc + '<br>' +
    (b.done ? 'In use' : 'Under construction: ' + Math.round(b.progress * 100) + '%');
}
function handleCanvasClick() {
  if (!G.mouse.inside) return;
  var tx = G.mouse.tx, ty = G.mouse.ty;
  if (G.buildType) {
    var type = G.buildType;
    if (placeBlueprint(type, tx, ty)) {
      toast(BUILDINGS[type].name + ' placed');
      if (!canAfford(BUILDINGS[type].cost)) G.buildType = null;
    } else {
      toast('Cannot build there');
    }
    refreshUI();
    return;
  }
  var px = tx * TILE + 16, py = ty * TILE + 16;
  for (var i = 0; i < G.colonists.length; i++) {
    var c = G.colonists[i];
    if (Math.abs(c.x - px) < 20 && Math.abs(c.y - py) < 20) {
      G.selected = c;
      showInspector(inspectorForColonist(c));
      return;
    }
  }
  var cell = cellAt(tx, ty);
  if (cell && cell.bld) {
    G.selected = cell.bld;
    showInspector(inspectorForBuilding(cell.bld));
  } else {
    hideInspector();
  }
}

function initUI(canvas) {
  buildMenuItems();
  document.getElementById('btn-build').addEventListener('click', function () {
    toggleBuildMenu();
  });
  document.getElementById('btn-pause').addEventListener('click', togglePause);
  var speedBtns = document.querySelectorAll('[data-speed]');
  for (var i = 0; i < speedBtns.length; i++) {
    speedBtns[i].addEventListener('click', function (e) {
      setSpeed(Number(e.currentTarget.dataset.speed));
    });
  }
  canvas.addEventListener('mousemove', function (e) {
    var rect = canvas.getBoundingClientRect();
    G.mouse.tx = Math.floor((e.clientX - rect.left) / TILE);
    G.mouse.ty = Math.floor((e.clientY - rect.top) / TILE);
    G.mouse.inside = G.mouse.tx >= 0 && G.mouse.tx < COLS && G.mouse.ty >= 0 && G.mouse.ty < ROWS;
  });
  canvas.addEventListener('mouseleave', function () {
    G.mouse.inside = false;
  });
  canvas.addEventListener('click', handleCanvasClick);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'b' || e.key === 'B') toggleBuildMenu();
    else if (e.key === ' ') { e.preventDefault(); togglePause(); }
    else if (e.key === '1') setSpeed(1);
    else if (e.key === '2') setSpeed(2);
    else if (e.key === '3') setSpeed(4);
    else if (e.key === 'Escape') {
      G.buildType = null;
      hideInspector();
      toggleBuildMenu(false);
      refreshUI();
    }
  });
}