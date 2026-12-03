// Shadow helper: draws a soft ellipse at the base of an object
function drawShadow(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(59,42,18,0.28)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 2, Math.max(w, h) * 0.45, Math.max(w, h) * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawDeco(ctx) {
  const TILE = 32;
  for (let ty = 0; ty < G.rows; ty++) {
    for (let tx = 0; tx < G.cols; tx++) {
      const cell = G.grid[ty][tx];
      if (!cell.deco) continue;
      const px = tx * TILE, py = ty * TILE;
      const v = (tx * 5 + ty * 9) % 4;
      if (cell.deco === 'crates') {
        // Shadow for crates
        drawShadow(ctx, px, py, TILE, TILE);
        ctx.fillStyle = '#a9743f';
        ctx.fillRect(px + 4, py + 16, 13, 13);
        ctx.fillRect(px + 17, py + 20, 11, 9);
        ctx.strokeStyle = '#7a4a21';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 4, py + 16, 13, 13);
        ctx.beginPath();
        ctx.moveTo(px + 4, py + 16);
        ctx.lineTo(px + 17, py + 29);
        ctx.moveTo(px + 17, py + 16);
        ctx.lineTo(px + 4, py + 29);
        ctx.stroke();
      } else if (cell.deco === 'pots') {
        ctx.fillStyle = '#b5651d';
        [[10, 22, 6], [20, 24, 5], [15, 18, 4]].forEach(([cx, cy, r]) => {
          ctx.beginPath();
          ctx.ellipse(px + cx, py + cy, r, r * 0.8, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#7a3c10';
        [[10, 18], [20, 20], [15, 14]].forEach(([cx, cy]) => ctx.fillRect(px + cx - 3, py + cy, 6, 2));
      } else if (cell.deco === 'rug') {
        const rugColors = ['#a03d2d', '#2a7a7a', '#7a3a6e', '#c07a2a'];
        ctx.fillStyle = rugColors[v];
        ctx.fillRect(px + 3, py + 10, 26, 14);
        ctx.strokeStyle = '#f5f0e6';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 5, py + 12, 22, 10);
        ctx.fillStyle = '#f5f0e6';
        ctx.beginPath();
        ctx.moveTo(px + 16, py + 13);
        ctx.lineTo(px + 20, py + 17);
        ctx.lineTo(px + 16, py + 21);
        ctx.lineTo(px + 12, py + 17);
        ctx.closePath();
        ctx.fill();
      } else if (cell.deco === 'cart') {
        // Shadow for cart
        drawShadow(ctx, px, py, TILE, TILE);
        ctx.fillStyle = '#8a5a33';
        ctx.fillRect(px + 5, py + 12, 20, 10);
        ctx.fillStyle = '#d9b878';
        ctx.fillRect(px + 7, py + 9, 16, 4);
        ctx.strokeStyle = '#5d3a1a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px + 25, py + 16);
        ctx.lineTo(px + 30, py + 10);
        ctx.stroke();
        ctx.fillStyle = '#4a2e15';
        [[10, 25], [21, 25]].forEach(([cx, cy]) => {
          ctx.beginPath();
          ctx.arc(px + cx, py + cy, 4, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (cell.deco === 'stall') {
        // Shadow for market stall
        drawShadow(ctx, px, py, TILE, TILE);
        ctx.fillStyle = '#7a4a21';
        ctx.fillRect(px + 4, py + 10, 3, 18);
        ctx.fillRect(px + 25, py + 10, 3, 18);
        for (let si = 0; si < 4; si++) {
          ctx.fillStyle = si % 2 ? '#f5f0e6' : (v % 2 ? '#2a7a7a' : '#c0392b');
          ctx.fillRect(px + 2 + si * 7, py + 4, 7, 6);
        }
        ctx.fillStyle = '#8a5a33';
        ctx.fillRect(px + 3, py + 20, 26, 5);
        ctx.fillStyle = '#e67e22';
        ctx.beginPath(); ctx.arc(px + 9, py + 18, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#58a34c';
        ctx.beginPath(); ctx.arc(px + 16, py + 18, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e0a526';
        ctx.beginPath(); ctx.arc(px + 23, py + 18, 2.5, 0, Math.PI * 2); ctx.fill();
      } else if (cell.deco === 'sacks') {
        // Shadow for sacks
        drawShadow(ctx, px, py, TILE, TILE);
        ctx.fillStyle = '#d9b878';
        [[11, 23, 7], [21, 24, 6], [16, 17, 5]].forEach(([cx, cy, r]) => {
          ctx.beginPath();
          ctx.ellipse(px + cx, py + cy, r, r * 0.85, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#a8853f';
        [[11, 17], [21, 19], [16, 12]].forEach(([cx, cy]) => ctx.fillRect(px + cx - 1.5, py + cy, 3, 3));
      } else if (cell.deco === 'banner') {
        ctx.fillStyle = '#7a4a21';
        ctx.fillRect(px + 3, py + 4, 3, 26);
        ctx.strokeStyle = '#4a2e15';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(px + 5, py + 5);
        ctx.lineTo(px + 30, py + 9);
        ctx.stroke();
        const penColors = ['#c0392b', '#e0a526', '#2a7a7a', '#7a3a6e'];
        for (let pi = 0; pi < 4; pi++) {
          ctx.fillStyle = penColors[pi];
          const bxp = px + 8 + pi * 6, byp = py + 6 + pi;
          ctx.beginPath();
          ctx.moveTo(bxp, byp);
          ctx.lineTo(bxp + 5, byp + 1);
          ctx.lineTo(bxp + 2, byp + 7);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
  }
}

function roofVariant(b) {
  return Math.abs(b.x * 3 + b.y * 7) % 3;
}

function drawSmoke(ctx, sx, sy, seedOff) {
  for (var k = 0; k < 3; k++) {
    var ph = (G.time * 0.45 + k * 0.33 + seedOff) % 1;
    ctx.fillStyle = 'rgba(240,240,240,' + ((1 - ph) * 0.38) + ')';
    ctx.beginPath();
    ctx.arc(sx + ph * 12 - 4, sy - ph * 24, 2 + ph * 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Helper: framed window with glass, highlight, and mullion
function drawWindow(ctx, x, y, w, h) {
  // Dark wood frame 1px larger on all sides
  ctx.fillStyle = '#4a2e15';
  ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  // Warm glass fill
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(x, y, w, h);
  // Highlight on top-left quarter
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(x, y, Math.ceil(w / 2), Math.ceil(h / 2));
  // Mullion cross
  ctx.fillStyle = '#4a2e15';
  ctx.fillRect(x + Math.floor(w / 2), y, 1, h);
  ctx.fillRect(x, y + Math.floor(h / 2), w, 1);
}

// Helper: framed door with lintel, posts, leaf, plank lines, knob
function drawDoor(ctx, x, y, w, h) {
  // Light trim: lintel and side posts
  ctx.fillStyle = '#d9c9a3';
  ctx.fillRect(x - 2, y - 2, w + 4, 3); // lintel
  ctx.fillRect(x - 2, y, 2, h);          // left post
  ctx.fillRect(x + w, y, 2, h);          // right post
  // Door leaf
  ctx.fillStyle = '#4a2e15';
  ctx.fillRect(x, y, w, h);
  // Vertical plank lines
  ctx.fillStyle = 'rgba(217,201,163,0.35)';
  ctx.fillRect(x + Math.floor(w / 3), y, 1, h);
  ctx.fillRect(x + Math.floor(2 * w / 3), y, 1, h);
  // Gold knob
  ctx.fillStyle = '#e0a526';
  ctx.beginPath();
  ctx.arc(x + w - 3, y + h / 2, 1.4, 0, Math.PI * 2);
  ctx.fill();
}

// Helper: subtle roof tiling texture on a roof band
function roofTexture(ctx, bx, bw, roofY, roofH) {
  // Top highlight
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(bx + 1, roofY, bw - 2, 1);
  // Horizontal tile lines
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  for (let ry = roofY + 3; ry < roofY + roofH; ry += 3) {
    ctx.fillRect(bx + 1, ry + 0.5, bw - 2, 1);
  }
  // Short vertical ticks in bottom 3px of band
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  const tickStartY = roofY + roofH - 3;
  for (let tx = bx + 6; tx < bx + bw - 1; tx += 8) {
    ctx.fillRect(tx, tickStartY + 0.5, 1, 2);
  }
}

function drawGame(ctx) {
  const { grid, res, buildings, colonists, day, tod, season, buildType, mouse } = G;
  const TILE = 32, COLS = 40, ROWS = 21;

  // 1. Tiles
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const cell = grid[ty][tx];
      const px = tx * TILE, py = ty * TILE;
      let fillStyle;
      if (cell.t === 'sand') {
        let L = 54 + cell.shade * 8 + ((tx * 7 + ty * 13) % 3 - 1);
        if (cell.shore) L += 7;
        fillStyle = 'hsl(43, 58%, ' + L + '%)';
      } else if (cell.t === 'grass') {
        fillStyle = 'hsl(96, 42%, ' + (34 + cell.shade * 6 + ((tx * 5 + ty * 11) % 3 - 1)) + '%)';
      } else if (cell.t === 'path') {
        fillStyle = '#cfa75e';
      } else if (cell.t === 'water') {
        fillStyle = 'hsl(202, 64%, ' + (40 + ((tx + ty) % 3) * 3 + Math.sin(G.time * 1.6 + tx * 0.9 + ty * 0.6) * 2.5) + '%)';
      } else {
        fillStyle = '#e8d5b7';
      }
      ctx.fillStyle = fillStyle;
      ctx.fillRect(px, py, TILE, TILE);
      // Water sparkle with pulsing alpha
      if (cell.t === 'water' && ((tx * 7 + ty * 13) % 4 === 0)) {
        ctx.fillStyle = 'rgba(255,255,255,' + (0.16 + 0.12 * Math.sin(G.time * 2 + tx * 1.7 + ty)) + ')';
        ctx.fillRect(px + 6, py + 10, 12, 3);
        // Second shorter sparkle stroke
        ctx.fillRect(px + 14, py + 20, 8, 2);
      }
      // Soft reflection tint on some water cells
      if (cell.t === 'water' && ((tx * 3 + ty) % 6 === 0)) {
        ctx.fillStyle = 'rgba(190,225,250,0.10)';
        ctx.beginPath();
        ctx.ellipse(px + TILE / 2, py + TILE / 2, 10, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Path detail: worn strips and stepping stones
      if (cell.t === 'path') {
        // Worn strip along bottom 3px
        ctx.fillStyle = 'rgba(146,108,56,0.35)';
        ctx.fillRect(px, py + TILE - 3, TILE, 3);
        // Worn strip along top 2px
        ctx.fillRect(px, py, TILE, 2);
        // Light stepping-stone ellipses (deterministic)
        const ps = (tx * 31 + ty * 17) % 3;
        ctx.fillStyle = 'rgba(240,226,190,0.5)';
        ctx.beginPath();
        ctx.ellipse(px + 8 + ps * 7, py + 8, 3, 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(px + 20 - ps * 5, py + 22, 3, 2, 0, 0, Math.PI * 2);
        ctx.fill();
        // Small dark pebble
        ctx.fillStyle = 'rgba(120,88,44,0.4)';
        ctx.beginPath();
        ctx.ellipse(px + 16, py + 16, 1.5, 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  // Foam edges: water cells next to non-water
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const cell = grid[ty][tx];
      if (cell.t !== 'water') continue;
      const px = tx * TILE, py = ty * TILE;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 2;
      // up
      if (ty === 0 || grid[ty - 1][tx].t !== 'water') {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + TILE, py);
        ctx.stroke();
      }
      // down
      if (ty === ROWS - 1 || grid[ty + 1][tx].t !== 'water') {
        ctx.beginPath();
        ctx.moveTo(px, py + TILE);
        ctx.lineTo(px + TILE, py + TILE);
        ctx.stroke();
      }
      // left
      if (tx === 0 || grid[ty][tx - 1].t !== 'water') {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py + TILE);
        ctx.stroke();
      }
      // right
      if (tx === COLS - 1 || grid[ty][tx + 1].t !== 'water') {
        ctx.beginPath();
        ctx.moveTo(px + TILE, py);
        ctx.lineTo(px + TILE, py + TILE);
        ctx.stroke();
      }
    }
  }

  // Ground decoration: deterministic micro-texture on every sand/grass cell
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const cell = grid[ty][tx];
      const px = tx * TILE, py = ty * TILE;
      const h = (tx * 37 + ty * 17) % 32; // hash for deterministic placement
      const h2 = (tx * 23 + ty * 41) % 32;

      if (cell.t === 'sand') {
        // Pebble dots (every 2-3 cells)
        if ((tx + ty * 2) % 3 === 0) {
          const px1 = px + (h % 18) + 4;
          const py1 = py + (h2 % 18) + 5;
          ctx.fillStyle = 'rgba(110,100,85,0.55)';
          ctx.beginPath();
          ctx.ellipse(px1, py1, 2, 2, 0, 0, Math.PI * 2);
          ctx.fill();
          // second pebble occasionally
          if ((tx * 2 + ty) % 5 === 0) {
            ctx.beginPath();
            ctx.ellipse(px1 + 7, py1 + 4, 1.5, 1.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        // Dry grass speckles (every ~3 cells)
        if ((tx * 3 + ty) % 4 === 0) {
          ctx.strokeStyle = 'rgba(140,125,95,0.45)';
          ctx.lineWidth = 1;
          for (let k = 0; k < 2; k++) {
            const gx = px + ((h + k * 11) % 20) + 4;
            const gy = py + ((h2 + k * 7) % 18) + 8;
            ctx.beginPath();
            ctx.moveTo(gx, gy + 2);
            ctx.lineTo(gx - 1, gy - 3);
            ctx.stroke();
          }
        }
      } else if (cell.t === 'grass') {
        // Small tufts (every 2-3 cells)
        if ((tx + ty * 2) % 3 === 0) {
          ctx.strokeStyle = '#3d7a2f';
          ctx.lineWidth = 1;
          for (let k = 0; k < 3; k++) {
            const gx = px + ((h + k * 9) % 20) + 4;
            const gy = py + ((h2 + k * 5) % 18) + 8;
            ctx.beginPath();
            ctx.moveTo(gx, gy + 2);
            ctx.lineTo(gx - 1, gy - 4);
            ctx.stroke();
          }
          // lighter highlight tuft
          ctx.strokeStyle = '#6abf5e';
          const gx2 = px + (h % 20) + 6;
          const gy2 = py + (h2 % 18) + 10;
          ctx.beginPath();
          ctx.moveTo(gx2, gy2 + 1);
          ctx.lineTo(gx2, gy2 - 3);
          ctx.stroke();
        }
        // Tiny flower dots (every ~4 cells)
        if ((tx * 2 + ty * 3) % 5 === 0) {
          const flowerColors = ['#e86a92', '#f5f0e6', '#f2b04d', '#fff', '#ffb8c8'];
          const fc = flowerColors[(tx * 7 + ty * 11) % flowerColors.length];
          const fx = px + (h % 22) + 4;
          const fy = py + (h2 % 18) + 6;
          ctx.fillStyle = fc;
          ctx.beginPath();
          ctx.arc(fx, fy, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        // Pond shore stones: for shore cells that are not water and not path
        if (cell.shore && cell.t !== 'water' && cell.t !== 'path') {
          ctx.fillStyle = 'rgba(150,148,140,0.8)';
          ctx.beginPath();
          ctx.ellipse(px + (h % 16) + 6, py + TILE - (h2 % 8) - 4, 2, 1.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(190,186,176,0.7)';
          ctx.beginPath();
          ctx.ellipse(px + (h2 % 18) + 5, py + TILE - (h % 10) - 6, 1.5, 1.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.ellipse(px + ((h + h2) % 20) + 4, py + TILE - ((h * 2) % 12) - 5, 2, 1.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // 2. Farm crops
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const cell = grid[ty][tx];
      if (!cell.farm) continue;
      const px = tx * TILE, py = ty * TILE;
      // Soil
      ctx.fillStyle = '#8a5a33';
      ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
      // Furrows
      ctx.strokeStyle = '#6b4423';
      ctx.lineWidth = 1;
      for (let fy = py + 6; fy < py + TILE - 4; fy += 8) {
        ctx.beginPath();
        ctx.moveTo(px + 4, fy);
        ctx.lineTo(px + TILE - 4, fy);
        ctx.stroke();
      }
      // Stone border on outer edges of farm blocks
      // Check four neighbors: up, down, left, right
      const up = ty === 0 || !grid[ty - 1][tx].farm;
      const down = ty === ROWS - 1 || !grid[ty + 1][tx].farm;
      const left = tx === 0 || !grid[ty][tx - 1].farm;
      const right = tx === COLS - 1 || !grid[ty][tx + 1].farm;
      ctx.fillStyle = '#cfc4ae';
      if (up) {
        for (let sx = px + 2; sx < px + TILE - 2; sx += 7) {
          ctx.beginPath();
          ctx.arc(sx, py + 2, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (down) {
        for (let sx = px + 2; sx < px + TILE - 2; sx += 7) {
          ctx.beginPath();
          ctx.arc(sx, py + TILE - 4, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (left) {
        for (let sy = py + 2; sy < py + TILE - 2; sy += 7) {
          ctx.beginPath();
          ctx.arc(px + 2, sy, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (right) {
        for (let sy = py + 2; sy < py + TILE - 2; sy += 7) {
          ctx.beginPath();
          ctx.arc(px + TILE - 4, sy, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Crops by stage - richer, more saturated colors
      const s = cell.farm.stage;
      if (s === 0) {
        // Tilled: 4 tiny dots (richer soil tone)
        ctx.fillStyle = '#5d3a1a';
        [[8,8],[24,8],[8,24],[24,24]].forEach(([dx,dy]) => ctx.fillRect(px+dx, py+dy, 2, 2));
      } else if (s === 1) {
        // Sprouts: vibrant spring green with leaf ticks
        ctx.strokeStyle = '#2ecc71';
        ctx.lineWidth = 2;
        [[10,28],[18,28],[26,28],[14,22],[22,22]].forEach(([dx,dy]) => {
          ctx.beginPath();
          ctx.moveTo(px+dx, py+dy);
          ctx.lineTo(px+dx, py+dy-8);
          // leaf ticks
          ctx.moveTo(px+dx-3, py+dy-5);
          ctx.lineTo(px+dx, py+dy-8);
          ctx.moveTo(px+dx+3, py+dy-5);
          ctx.lineTo(px+dx, py+dy-8);
          ctx.stroke();
        });
      } else if (s === 2) {
        // Stalks: deeper saturated green with leaves
        ctx.strokeStyle = '#1e8a32';
        ctx.lineWidth = 2;
        [[10,28],[18,28],[26,28],[14,22],[22,22]].forEach(([dx,dy]) => {
          ctx.beginPath();
          ctx.moveTo(px+dx, py+dy);
          ctx.lineTo(px+dx, py+dy-12);
          // leaves
          ctx.moveTo(px+dx-5, py+dy-8);
          ctx.lineTo(px+dx, py+dy-11);
          ctx.moveTo(px+dx+5, py+dy-8);
          ctx.lineTo(px+dx, py+dy-11);
          ctx.stroke();
        });
      } else if (s >= 3) {
        // Golden: rich amber grain heads
        ctx.strokeStyle = '#c89600';
        ctx.lineWidth = 2;
        [[10,28],[18,28],[26,28],[14,22],[22,22]].forEach(([dx,dy]) => {
          ctx.beginPath();
          ctx.moveTo(px+dx, py+dy);
          ctx.lineTo(px+dx, py+dy-14);
          ctx.stroke();
          // grain head - richer gold
          ctx.fillStyle = '#e8c41a';
          ctx.beginPath();
          ctx.ellipse(px+dx, py+dy-15, 3, 2, 0, 0, Math.PI*2);
          ctx.fill();
        });
      }
    }
  }

  // 3. Trees (palm)
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const cell = grid[ty][tx];
      if (cell.tree == null) continue;
      const px = tx * TILE, py = ty * TILE;
      // Shadow (helper)
      drawShadow(ctx, px, py, TILE, TILE);
      // Trunk - slightly curved
      ctx.strokeStyle = '#8a5a33';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(px + 16, py + 30);
      ctx.quadraticCurveTo(px + 17, py + 22, px + 15, py + 14);
      ctx.stroke();
      // Fronds - two-tone: deep green base, brighter green tips
      const frondTargets = [
        [px + 2, py + 8], [px + 8, py + 3], [px + 16, py + 2],
        [px + 24, py + 3], [px + 30, py + 8], [px + 28, py + 14]
      ];
      // Base layer - deep green
      ctx.strokeStyle = '#1a6b2e';
      ctx.lineWidth = 3;
      frondTargets.forEach(([tx2, ty2]) => {
        ctx.beginPath();
        ctx.moveTo(px + 15, py + 13);
        const cpx = (px + 15 + tx2) / 2 + ((tx * 73 + ty * 37) % 7 - 3);
        const cpy = py + 5;
        ctx.quadraticCurveTo(cpx, cpy, tx2, ty2);
        ctx.stroke();
      });
      // Tip layer - brighter green (shorter, on top)
      ctx.strokeStyle = '#3fd85c';
      ctx.lineWidth = 2;
      frondTargets.forEach(([tx2, ty2]) => {
        ctx.beginPath();
        ctx.moveTo(px + 15, py + 13);
        const cpx = (px + 15 + tx2) / 2 + ((tx * 73 + ty * 37) % 7 - 3);
        const cpy = py + 5;
        // Shorter curve for tips
        const midX = (px + 15 + tx2) / 2;
        const midY = py + 5;
        const tipX = px + 15 + (tx2 - (px + 15)) * 0.7;
        const tipY = py + 13 + (ty2 - (py + 13)) * 0.7;
        ctx.quadraticCurveTo(cpx, cpy, tipX, tipY);
        ctx.stroke();
      });
      // Dates - 3 small orange dots under fronds
      ctx.fillStyle = '#e67e22';
      [[px+12, py+10], [px+16, py+9], [px+20, py+10]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, 2, 0, Math.PI * 2);
        ctx.fill();
      });
      // Bushes (deterministic)
      if ((tx * 31 + ty) % 4 === 0) {
        ctx.fillStyle = '#2c6e2f';
        ctx.beginPath();
        ctx.arc(px + 6, py + 27, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px + 25, py + 28, 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 4. Rocks
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const cell = grid[ty][tx];
      if (cell.rock == null) continue;
      const px = tx * TILE, py = ty * TILE;
      const cx = px + 16, cy = py + 20;
      // Shadow (helper)
      drawShadow(ctx, px + 4, py + 8, 24, 24);
      ctx.fillStyle = '#9aa0a6';
      ctx.strokeStyle = '#6f757c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 11, cy + 6);
      ctx.lineTo(cx - 7, cy - 8);
      ctx.lineTo(cx + 2, cy - 12);
      ctx.lineTo(cx + 11, cy - 5);
      ctx.lineTo(cx + 10, cy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Lighter facet triangle
      ctx.fillStyle = '#b8bcc2';
      ctx.beginPath();
      ctx.moveTo(cx - 3, cy - 2);
      ctx.lineTo(cx + 3, cy - 6);
      ctx.lineTo(cx + 1, cy + 1);
      ctx.closePath();
      ctx.fill();
    }
  }

  // 5. Buildings
  for (const b of buildings) {
    const bx = b.x * TILE, by = b.y * TILE;
    const bw = b.w * TILE, bh = b.h * TILE;
    if (!b.done) {
      // Under construction
      ctx.fillStyle = 'rgba(255,246,220,0.35)';
      ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#7a4a21';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx + 1, by + 1, bw - 2, bh - 2);
      // Scaffold cross
      ctx.beginPath();
      ctx.moveTo(bx + 2, by + 2);
      ctx.lineTo(bx + bw - 2, by + bh - 2);
      ctx.moveTo(bx + bw - 2, by + 2);
      ctx.lineTo(bx + 2, by + bh - 2);
      ctx.stroke();
      // Progress bar
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(bx + 4, by + 4, bw - 8, 6);
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(bx + 4, by + 4, (bw - 8) * b.progress, 6);
      ctx.setLineDash([]);
      continue;
    }
    // Done buildings by type
    const t = b.type;
    // Building shadow (skip farm and palm) - use helper
    if (t !== 'farm' && t !== 'palm') {
      drawShadow(ctx, bx, by, bw, bh);
    }
    // Outline helper for building body
    const outlineBody = (wx, wy, ww, wh, wallColor) => {
      ctx.fillStyle = wallColor;
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = 'rgba(74,48,22,0.6)';
      ctx.lineWidth = 1;
      ctx.strokeRect(wx, wy, ww, wh);
    };
    if (t === 'hut') {
      // Walls with outline
      outlineBody(bx + 2, by + 8, bw - 4, bh - 8, '#b0824a');
      // Roof - warm terracotta (distinct saturated hue)
      ctx.fillStyle = ['#c05a2e', '#d46a36', '#a84a1e'][roofVariant(b)];
      ctx.fillRect(bx, by + 2, bw, 9);
      // Roof ridge
      ctx.fillStyle = '#e07a3a';
      ctx.fillRect(bx + 4, by + 3, bw - 8, 2);
      // Roof texture
      roofTexture(ctx, bx, bw, by + 2, 9);
      // Door
      drawDoor(ctx, bx + bw/2 - 6, by + bh - 16, 12, 16);
      // Window
      drawWindow(ctx, bx + 8, by + 16, 8, 8);
      // Chimney
      ctx.fillStyle = '#8a6a48';
      ctx.fillRect(bx + bw - 16, by - 2, 7, 10);
      drawSmoke(ctx, bx + bw - 13, by - 4, (b.x % 3) * 0.21);
    } else if (t === 'well') {
      // Base circle
      ctx.fillStyle = '#8d8d94';
      ctx.beginPath();
      ctx.arc(bx + bw/2, by + bh/2 + 4, 13, 0, Math.PI * 2);
      ctx.fill();
      // Inner water
      ctx.fillStyle = '#2f6f9f';
      ctx.beginPath();
      ctx.arc(bx + bw/2, by + bh/2 + 4, 8, 0, Math.PI * 2);
      ctx.fill();
      // Posts
      ctx.fillStyle = '#7a4a21';
      ctx.fillRect(bx + 4, by + 6, 4, bh - 12);
      ctx.fillRect(bx + bw - 8, by + 6, 4, bh - 12);
      // Roof triangle - stone blue-grey (distinct)
      ctx.fillStyle = '#6a7a8a';
      ctx.beginPath();
      ctx.moveTo(bx + 4, by + 8);
      ctx.lineTo(bx + bw - 4, by + 8);
      ctx.lineTo(bx + bw/2, by + 1);
      ctx.closePath();
      ctx.fill();
      // Hanging bucket
      var bucketY = by + 20 + Math.sin(G.time * 2) * 1.5;
      ctx.strokeStyle = '#4a2e15';
      ctx.beginPath();
      ctx.moveTo(bx + bw/2, by + 8);
      ctx.lineTo(bx + bw/2, bucketY);
      ctx.stroke();
      ctx.fillStyle = '#7a4a21';
      ctx.fillRect(bx + bw/2 - 4, bucketY, 8, 6);
    } else if (t === 'granary') {
      // Walls with outline
      outlineBody(bx + 2, by + 10, bw - 4, bh - 10, '#9c6b30');
      // Roof - plum-brown (distinct saturated hue)
      ctx.fillStyle = ['#6e3a4e', '#8a4a5a', '#54333a'][roofVariant(b)];
      ctx.fillRect(bx, by + 2, bw, 10);
      // Roof texture
      roofTexture(ctx, bx, bw, by + 2, 10);
      // Wide door
      drawDoor(ctx, bx + bw/2 - 10, by + bh - 18, 20, 18);
      // Sacks
      ctx.fillStyle = '#d9b878';
      [bx + bw/2 - 12, bx + bw/2, bx + bw/2 + 12].forEach(sx => {
        ctx.beginPath();
        ctx.arc(sx, by + bh - 10, 6, 0, Math.PI * 2);
        ctx.fill();
      });
      // Sign stripe
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(bx + 6, by + 16, bw - 12, 4);
      // Ochre awning under the sign
      for (var gi = 0; gi < 6; gi++) {
        ctx.fillStyle = gi % 2 ? '#f5f0e6' : '#e0a526';
        ctx.fillRect(bx + 8 + gi * 13, by + 22, 13, 5);
      }
      // Small window
      drawWindow(ctx, bx + 8, by + 32, 8, 8);
      // Dark band under sign
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(bx + 2, by + 12, bw - 4, 3);
      // Hanging sign
      ctx.fillStyle = '#4a2e15';
      ctx.fillRect(bx + bw - 10, by + 14, 3, 12);
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(bx + bw - 18, by + 14, 16, 9);
    } else if (t === 'farm') {
      // Corner posts + fence rails
      ctx.fillStyle = '#8a5a33';
      // Top and bottom rails
      ctx.fillRect(bx, by + 1, bw, 2);
      ctx.fillRect(bx, by + bh - 3, bw, 2);
      // Posts along edges
      for (var fx = bx; fx <= bx + bw - 3; fx += TILE) {
        ctx.fillRect(fx, by, 3, 6);
        ctx.fillRect(fx, by + bh - 6, 3, 6);
      }
      // 4 corner posts (larger)
      ctx.fillStyle = '#7a4a21';
      const cs = 4;
      ctx.fillRect(bx, by, cs, cs);
      ctx.fillRect(bx + bw - cs, by, cs, cs);
      ctx.fillRect(bx, by + bh - cs, cs, cs);
      ctx.fillRect(bx + bw - cs, by + bh - cs, cs, cs);
    } else if (t === 'palm') {
      // Nothing - rendered as tree
    } else if (t === 'workshop') {
      // Walls with outline
      outlineBody(bx + 2, by + 8, bw - 4, bh - 8, '#a9743f');
      // Roof - teal-slate (distinct saturated hue)
      ctx.fillStyle = ['#3a7a7a', '#4aaaaa', '#2a6a6a'][roofVariant(b)];
      ctx.fillRect(bx, by + 2, bw, 9);
      // Roof texture
      roofTexture(ctx, bx, bw, by + 2, 9);
      // Open front
      ctx.fillStyle = '#3a2410';
      ctx.fillRect(bx + bw/2 - 12, by + bh - 18, 24, 18);
      // Striped awning over the front
      for (var wi = 0; wi < 6; wi++) {
        ctx.fillStyle = wi % 2 ? '#f5f0e6' : '#2a7a7a';
        ctx.fillRect(bx + 8 + wi * 13, by + bh - 24, 13, 5);
      }
      // Small window
      drawWindow(ctx, bx + bw - 17, by + 17, 8, 8);
      // Plank piles
      ctx.fillStyle = '#d9b878';
      ctx.fillRect(bx + 5, by + bh - 8, 14, 3);
      ctx.fillRect(bx + 5, by + bh - 12, 12, 3);
      ctx.fillRect(bx + 5, by + bh - 16, 10, 3);
      // Chimney
      ctx.fillStyle = '#8a6a48';
      ctx.fillRect(bx + bw - 16, by - 2, 7, 10);
      drawSmoke(ctx, bx + bw - 13, by - 4, (b.x % 5) * 0.19);
    } else if (t === 'bakery') {
      // Walls with outline
      outlineBody(bx + 2, by + 8, bw - 4, bh - 8, '#e8d9b0');
      // Roof - ochre (distinct saturated hue)
      ctx.fillStyle = ['#c07a2a', '#d48a3a', '#a86a1a'][roofVariant(b)];
      ctx.fillRect(bx, by + 2, bw, 9);
      // Roof texture
      roofTexture(ctx, bx, bw, by + 2, 9);
      // Awning
      for (var ai = 0; ai < 5; ai++) {
        ctx.fillStyle = ai % 2 ? '#c0392b' : '#f5f0e6';
        ctx.fillRect(bx + 6 + ai * 10, by + bh - 20, 10, 5);
      }
      // Door
      drawDoor(ctx, bx + bw/2 - 6, by + bh - 16, 12, 16);
      // Window
      drawWindow(ctx, bx + 10, by + 18, 9, 9);
      // Bread sign
      ctx.fillStyle = '#e0a526';
      ctx.beginPath();
      ctx.arc(bx + bw - 12, by + 16, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#a86e0a';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Chimney
      ctx.fillStyle = '#8a6a48';
      ctx.fillRect(bx + bw - 16, by - 2, 7, 10);
      drawSmoke(ctx, bx + bw - 13, by - 4, (b.x % 4) * 0.17);
    } else if (t === 'house') {
      // Walls with outline
      outlineBody(bx + 2, by + 10, bw - 4, bh - 10, '#b0824a');
      // Roof - deep red-brown (distinct saturated hue)
      ctx.fillStyle = ['#8a2a2a', '#a03a3a', '#7a2a2a'][roofVariant(b)];
      ctx.fillRect(bx, by + 1, bw, 11);
      // Ridge
      ctx.fillStyle = '#8a5f30';
      ctx.fillRect(bx + 4, by + 2, bw - 8, 2);
      // Roof texture
      roofTexture(ctx, bx, bw, by + 1, 11);
      // Door
      drawDoor(ctx, bx + bw/2 - 6, by + bh - 16, 12, 16);
      // Windows
      drawWindow(ctx, bx + 7, by + 18, 8, 8);
      drawWindow(ctx, bx + bw - 15, by + 18, 8, 8);
      // Flower box
      ctx.fillStyle = '#c0392b';
      ctx.fillRect(bx + 6, by + 27, 10, 3);
      ctx.fillStyle = '#e86a92';
      ctx.beginPath(); ctx.arc(bx + 8, by + 26, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bx + 11, by + 25, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bx + 14, by + 26, 1.3, 0, Math.PI * 2); ctx.fill();
    } else if (t === 'fountain') {
      // Shadow (helper) - circular footprint
      drawShadow(ctx, bx, by, bw, bh);
      // Basin
      ctx.fillStyle = '#8d8d94';
      ctx.beginPath();
      ctx.arc(bx + bw/2, by + bh/2 + 3, 15, 0, Math.PI * 2);
      ctx.fill();
      // Inner water
      ctx.fillStyle = '#3d8bc2';
      ctx.beginPath();
      ctx.arc(bx + bw/2, by + bh/2 + 3, 11, 0, Math.PI * 2);
      ctx.fill();
      // Pillar
      ctx.fillStyle = '#a8a8ae';
      ctx.fillRect(bx + bw/2 - 2, by + bh/2 - 8, 4, 12);
      // Top bowl
      ctx.fillStyle = '#8d8d94';
      ctx.beginPath();
      ctx.arc(bx + bw/2, by + bh/2 - 9, 4, 0, Math.PI * 2);
      ctx.fill();
      // Water arcs
      ctx.strokeStyle = 'rgba(160,215,245,0.85)';
      ctx.lineWidth = 1.6;
      var fdx = [-1.2, -0.4, 0.4, 1.2];
      for (var fa = 0; fa < 4; fa++) {
        ctx.beginPath();
        ctx.moveTo(bx + bw/2, by + bh/2 - 9);
        ctx.quadraticCurveTo(bx + bw/2 + fdx[fa] * 8, by + bh/2 - 13 + Math.sin(G.time * 3 + fa) * 1.2, bx + bw/2 + fdx[fa] * 11, by + bh/2 + 3);
        ctx.stroke();
      }
    } else if (t === 'wall') {
      // Shadow (helper)
      drawShadow(ctx, bx, by, bw, bh);
      // Base with outline
      outlineBody(bx + 1, by + 10, bw - 2, bh - 10, '#b0824a');
      // Top
      ctx.fillStyle = '#caa06a';
      ctx.fillRect(bx + 1, by + 10, bw - 2, 3);
      // Brick lines
      ctx.strokeStyle = 'rgba(90,55,20,0.5)';
      ctx.lineWidth = 1;
      // Horizontal lines
      ctx.beginPath();
      ctx.moveTo(bx + 2, by + 17);
      ctx.lineTo(bx + bw - 2, by + 17);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx + 2, by + 24);
      ctx.lineTo(bx + bw - 2, by + 24);
      ctx.stroke();
      // Vertical ticks
      ctx.beginPath();
      ctx.moveTo(bx + 10, by + 10);
      ctx.lineTo(bx + 10, by + 17);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx + 20, by + 17);
      ctx.lineTo(bx + 20, by + 24);
      ctx.stroke();
    }
    // Winter snow caps on buildings
    if (G.season === 'Winter' && t !== 'farm' && t !== 'palm' && t !== 'fountain') {
      ctx.fillStyle = 'rgba(245,250,255,0.85)';
      ctx.fillRect(bx + 1, by + 1, bw - 2, 3);
    }
  }

  // Market props and decorations
  drawDeco(ctx);

  // Clouds
  for (var ci = 0; ci < 3; ci++) {
    var ccx = ((G.time * 6 + ci * 470) % 1560) - 140;
    var ccy = 34 + (ci * 67) % 110;
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.ellipse(ccx, ccy, 22, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(ccx - 18, ccy + 2, 15, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(ccx + 18, ccy + 2, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Birds - flying birds (wide flat "m" arcs)
  var bt = G.time % 41;
  if (bt < 9) {
    ctx.strokeStyle = 'rgba(40,40,50,0.7)';
    ctx.lineWidth = 1.8;
    for (var bi = 0; bi < 2; bi++) {
      var bxx = -30 + bt * 165 + bi * 46;
      var byy = 52 + Math.sin(G.time * 0.7 + bi) * 9 + bi * 18;
      var wing = Math.sin(G.time * 9 + bi * 2) * 4;
      ctx.beginPath();
      ctx.moveTo(bxx - 11, byy);
      ctx.quadraticCurveTo(bxx - 6, byy - 4 - wing, bxx, byy);
      ctx.quadraticCurveTo(bxx + 6, byy - 4 - wing, bxx + 11, byy);
      ctx.stroke();
    }
  }

  // Perched birds (deterministic positions on roof edges and fountain)
  ctx.fillStyle = 'rgba(40,35,30,0.85)';
  // Perched on building roofs - use building positions
  for (const b of buildings) {
    if (!b.done) continue;
    const bx = b.x * TILE, by = b.y * TILE;
    const bw = b.w * TILE, bh = b.h * TILE;
    const t = b.type;
    if (t === 'farm' || t === 'palm' || t === 'fountain') continue;
    // Deterministic: 1-2 birds per building based on hash
    const h = (b.x * 31 + b.y * 17) % 3;
    if (h === 0) {
      // Bird on left roof edge
      ctx.beginPath();
      ctx.arc(bx + 6, by + 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
      // Tail tick
      ctx.beginPath();
      ctx.moveTo(bx + 3.5, by + 4);
      ctx.lineTo(bx + 1, by + 6);
      ctx.stroke();
    } else if (h === 1) {
      // Bird on right roof edge
      ctx.beginPath();
      ctx.arc(bx + bw - 6, by + 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(bx + bw - 3.5, by + 4);
      ctx.lineTo(bx + bw + 1, by + 6);
      ctx.stroke();
    } else {
      // Two birds
      ctx.beginPath();
      ctx.arc(bx + 6, by + 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(bx + 3.5, by + 4);
      ctx.lineTo(bx + 1, by + 6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx + bw - 6, by + 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(bx + bw - 3.5, by + 4);
      ctx.lineTo(bx + bw + 1, by + 6);
      ctx.stroke();
    }
  }
  // Perched on fountain rim (2-3 birds)
  for (const b of buildings) {
    if (!b.done || b.type !== 'fountain') continue;
    const bx = b.x * TILE, by = b.y * TILE;
    const bw = b.w * TILE, bh = b.h * TILE;
    const fx = bx + bw / 2, fy = by + bh / 2;
    // Three perched positions around fountain rim
    [[fx - 14, fy - 3], [fx + 14, fy - 3], [fx, fy - 18]].forEach(([px, py], i) => {
      if (i >= 3) return; // max 3
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
      // Tail tick
      ctx.beginPath();
      ctx.moveTo(px - 2.5, py);
      ctx.lineTo(px - 5, py + 2);
      ctx.stroke();
    });
  }

  // 6. Season tint
  const tint = (G.season === 'Summer') ? 'rgba(255,170,0,0.06)' :
               (G.season === 'Autumn') ? 'rgba(230,110,20,0.07)' :
               (G.season === 'Winter') ? 'rgba(170,205,255,0.10)' : null;
  if (tint) { ctx.fillStyle = tint; ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE); }
  let warm = 0;
  if (tod > 0.18 && tod < 0.34) warm = (1 - Math.abs(tod - 0.26) / 0.08) * 0.13;
  else if (tod > 0.72 && tod < 0.88) warm = (1 - Math.abs(tod - 0.80) / 0.08) * 0.15;
  if (warm > 0) { ctx.fillStyle = 'rgba(255,130,40,' + warm + ')'; ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE); }

  // 7. Night overlay
  let dark = 0;
  if (tod < 0.27) {
    dark = (0.27 - tod) / 0.27 * 0.38;
  } else if (tod > 0.75) {
    dark = Math.min(0.38, (tod - 0.75) / 0.25 * 0.38);
  }
  if (dark > 0) {
    ctx.fillStyle = 'rgba(10,14,46,' + dark + ')';
    ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE);
  }

  // Dusk/night window glow
  if (dark > 0.02) {
    const glowA = Math.min(1, dark / 0.30);
    for (const b of buildings) {
      if (!b.done) continue;
      const bx = b.x * TILE, by = b.y * TILE;
      const bw = b.w * TILE, bh = b.h * TILE;
      const t = b.type;
      let spots = [];
      if (t === 'hut') {
        spots = [[bx + 12, by + 20]];
      } else if (t === 'house') {
        spots = [[bx + 11, by + 22], [bx + bw - 11, by + 22]];
      } else if (t === 'bakery') {
        spots = [[bx + 14, by + 22]];
      } else if (t === 'granary') {
        spots = [[bx + 12, by + 36]];
      } else if (t === 'workshop') {
        spots = [[bx + bw / 2, by + bh - 9]];
      }
      for (const [gx, gy] of spots) {
        // Radial gradient glow
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, 17);
        grad.addColorStop(0, 'rgba(255,196,92,' + (0.55 * glowA) + ')');
        grad.addColorStop(1, 'rgba(255,150,50,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(gx, gy, 17, 0, Math.PI * 2);
        ctx.fill();
        // Bright core rect
        ctx.fillStyle = 'rgba(255,226,150,' + (0.85 * glowA) + ')';
        ctx.fillRect(gx - 3, gy - 3, 6, 6);
      }
    }
  }

  // Warm wash + vignette (tints the world but not actors)
  // Warm wash: vertical gradient over whole map
  const warmWash = ctx.createLinearGradient(0, 0, 0, ROWS * TILE);
  warmWash.addColorStop(0, 'rgba(255,186,92,0.05)');
  warmWash.addColorStop(1, 'rgba(122,66,22,0.06)');
  ctx.fillStyle = warmWash;
  ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE);
  // Vignette: radial gradient centered on map center
  const cx = COLS * TILE / 2;
  const cy = ROWS * TILE / 2;
  const vignette = ctx.createRadialGradient(cx, cy, ROWS * TILE * 0.45, cx, cy, COLS * TILE * 0.62);
  vignette.addColorStop(0, 'rgba(43,24,8,0)');
  vignette.addColorStop(1, 'rgba(43,24,8,0.15)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE);

  // Animals
  const animals = G.animals || [];
  for (const a of animals) {
    // Shadow (helper) - approximate footprint
    drawShadow(ctx, a.x - 8, a.y - 6, 16, 16);
    if (a.kind === 'goat') {
      ctx.fillStyle = '#e8e2d4';
      ctx.beginPath(); ctx.ellipse(a.x, a.y, 8, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(a.x + 7, a.y - 4, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#9a8a70'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(a.x + 5, a.y - 7); ctx.lineTo(a.x + 3, a.y - 10); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(a.x + 8, a.y - 7); ctx.lineTo(a.x + 8, a.y - 10.5); ctx.stroke();
      ctx.strokeStyle = '#c9bda6';
      ctx.beginPath(); ctx.moveTo(a.x - 4, a.y + 4); ctx.lineTo(a.x - 4, a.y + 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(a.x + 4, a.y + 4); ctx.lineTo(a.x + 4, a.y + 7); ctx.stroke();
    } else {
      const hopY = a.path.length ? Math.abs(Math.sin(a.hop)) * -1.5 : 0;
      ctx.fillStyle = '#f7f3e8';
      ctx.beginPath(); ctx.arc(a.x, a.y - 1 + hopY, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d43a2a';
      ctx.beginPath(); ctx.arc(a.x + 3, a.y - 6 + hopY, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e0a526';
      ctx.beginPath(); ctx.moveTo(a.x + 6, a.y - 3 + hopY); ctx.lineTo(a.x + 9, a.y - 2 + hopY); ctx.lineTo(a.x + 6, a.y - 1 + hopY); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#d8d2c0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(a.x - 4, a.y - 2 + hopY); ctx.lineTo(a.x - 7, a.y - 5 + hopY); ctx.stroke();
    }
  }

  // 8. Colonists
  for (const c of colonists) {
    const bob = (c.state === 'work') ? Math.sin(Date.now() / 130) * 1.5 : 0;
    const lift = (c.state === 'go') ? Math.sin(G.time * 13 + c.x * 0.06) * 1.3 : bob * 0.3;
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(c.x, c.y + 11, 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Body
    ctx.fillStyle = JOB_COLORS[c.job] || '#888888';
    ctx.beginPath();
    ctx.arc(c.x, c.y + 2 + lift, 8, 0, Math.PI * 2);
    ctx.fill();
    // Head
    ctx.fillStyle = '#f2c894';
    ctx.beginPath();
    ctx.arc(c.x, c.y - 7 + lift, 5.5, 0, Math.PI * 2);
    ctx.fill();
    // Hat band
    ctx.fillStyle = JOB_COLORS[c.job] || '#888888';
    ctx.fillRect(c.x - 6, c.y - 12 + lift, 12, 3);
    // Carry icon
    const cx = c.x + 11, cy = c.y - 12;
    if (c.carry === 'wood') {
      ctx.fillStyle = '#8a5a33';
      ctx.fillRect(c.x + 8, c.y - 16, 10, 4);
    } else if (c.carry === 'stone') {
      ctx.fillStyle = '#9aa0a6';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.carry === 'food') {
      ctx.fillStyle = '#e3b505';
      ctx.fillRect(c.x + 9, c.y - 17, 5, 8);
    } else if (c.carry === 'water') {
      ctx.fillStyle = '#3d8bc2';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.carry === 'planks') {
      ctx.fillStyle = '#d9b878';
      ctx.fillRect(c.x + 8, c.y - 16, 10, 3);
      ctx.fillRect(c.x + 8, c.y - 12, 10, 3);
    } else if (c.carry === 'bread') {
      ctx.fillStyle = '#e8b04b';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // Sleep Z
    if (c.state === 'work' && c.task && c.task.kind === 'sleep') {
      ctx.fillStyle = '#cfe4ff';
      ctx.font = 'bold 11px Georgia';
      ctx.fillText('Z', c.x + 8, c.y - 18);
    }
    // Name label
    ctx.font = '11px Georgia';
    ctx.textAlign = 'center';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(30,20,10,0.7)';
    ctx.strokeText(c.name, c.x, c.y - 20);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(c.name, c.x, c.y - 20);
  }

  // 9. Placement ghost
  if (buildType && mouse && mouse.inside) {
    const def = BUILDINGS[buildType];
    const ok = footprintFree(buildType, mouse.tx, mouse.ty) && canAfford(def.cost);
    ctx.fillStyle = ok ? 'rgba(80,220,120,0.4)' : 'rgba(230,60,40,0.4)';
    ctx.fillRect(mouse.tx * TILE, mouse.ty * TILE, def.w * TILE, def.h * TILE);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(mouse.tx * TILE, mouse.ty * TILE, def.w * TILE, def.h * TILE);
  }

  // Floating popups
  if (G.popups) {
    for (const p of G.popups) {
      const al = Math.max(0, 1 - p.t / 1.4);
      const py = p.y - p.t * 20;
      ctx.font = 'bold 12px Georgia';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(30,20,10,' + (al * 0.8) + ')';
      ctx.strokeText(p.text, p.x, py);
      ctx.globalAlpha = al;
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, py);
      ctx.globalAlpha = 1;
    }
  }
}