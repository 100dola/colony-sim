function drawGame(ctx) {
  const { grid, res, buildings, colonists, day, tod, season, buildType, mouse } = G;
  const TILE = 32, COLS = 40, ROWS = 21;

  // 1. Tiles
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const cell = grid[ty][tx];
      const px = tx * TILE, py = ty * TILE;
      let fillStyle;
      if (cell.t === 'sand') fillStyle = 'hsl(43, 58%, ' + (56 + cell.shade * 8) + '%)';
      else if (cell.t === 'grass') fillStyle = 'hsl(96, 40%, ' + (36 + cell.shade * 6) + '%)';
      else if (cell.t === 'path') fillStyle = '#dbbd7f';
      else if (cell.t === 'water') fillStyle = 'hsl(202, 62%, ' + (42 + ((tx + ty) % 3) * 3) + '%)';
      else fillStyle = '#e8d5b7';
      ctx.fillStyle = fillStyle;
      ctx.fillRect(px, py, TILE, TILE);
      // Water sparkle
      if (cell.t === 'water' && ((tx * 7 + ty * 13) % 5 === 0)) {
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.fillRect(px + 6, py + 10, 12, 3);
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
      // Crops by stage
      const s = cell.farm.stage;
      if (s === 0) {
        // Tilled: 4 tiny dots
        ctx.fillStyle = '#6f4525';
        [[8,8],[24,8],[8,24],[24,24]].forEach(([dx,dy]) => ctx.fillRect(px+dx, py+dy, 2, 2));
      } else if (s === 1) {
        // Sprouts: short vertical lines with leaf ticks
        ctx.strokeStyle = '#58a34c';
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
        // Stalks: taller with leaves
        ctx.strokeStyle = '#3e8e3a';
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
        // Golden: grain heads
        ctx.strokeStyle = '#e3b505';
        ctx.lineWidth = 2;
        [[10,28],[18,28],[26,28],[14,22],[22,22]].forEach(([dx,dy]) => {
          ctx.beginPath();
          ctx.moveTo(px+dx, py+dy);
          ctx.lineTo(px+dx, py+dy-14);
          ctx.stroke();
          // grain head
          ctx.fillStyle = '#f2cd4d';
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
      // Trunk - slightly curved
      ctx.strokeStyle = '#8a5a33';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(px + 16, py + 30);
      ctx.quadraticCurveTo(px + 17, py + 22, px + 15, py + 14);
      ctx.stroke();
      // Fronds - 6 arcs radiating and drooping
      ctx.strokeStyle = '#2e8b3a';
      ctx.lineWidth = 3;
      const frondTargets = [
        [px + 2, py + 8], [px + 8, py + 3], [px + 16, py + 2],
        [px + 24, py + 3], [px + 30, py + 8], [px + 28, py + 14]
      ];
      frondTargets.forEach(([tx2, ty2]) => {
        ctx.beginPath();
        ctx.moveTo(px + 15, py + 13);
        const cpx = (px + 15 + tx2) / 2 + (Math.random() - 0.5) * 4;
        const cpy = py + 5;
        ctx.quadraticCurveTo(cpx, cpy, tx2, ty2);
        ctx.stroke();
      });
      // Dates - 3 small orange dots under fronds
      ctx.fillStyle = '#e67e22';
      [[px+12, py+10], [px+16, py+9], [px+20, py+10]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, 2, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  // 4. Rocks
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const cell = grid[ty][tx];
      if (cell.rock == null) continue;
      const px = tx * TILE, py = ty * TILE;
      const cx = px + 16, cy = py + 20;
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
    if (t === 'hut') {
      // Walls
      ctx.fillStyle = '#b0824a';
      ctx.fillRect(bx + 2, by + 8, bw - 4, bh - 8);
      // Roof
      ctx.fillStyle = '#7a4a21';
      ctx.fillRect(bx, by + 2, bw, 9);
      // Roof ridge
      ctx.fillStyle = '#9a653a';
      ctx.fillRect(bx + 4, by + 3, bw - 8, 2);
      // Door
      ctx.fillStyle = '#4a2e15';
      ctx.fillRect(bx + bw/2 - 6, by + bh - 16, 12, 16);
      // Window
      ctx.fillStyle = '#ffe9a8';
      ctx.fillRect(bx + 8, by + 16, 8, 8);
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
      // Roof triangle
      ctx.fillStyle = '#a03d2d';
      ctx.beginPath();
      ctx.moveTo(bx + 4, by + 8);
      ctx.lineTo(bx + bw - 4, by + 8);
      ctx.lineTo(bx + bw/2, by + 1);
      ctx.closePath();
      ctx.fill();
    } else if (t === 'granary') {
      // Walls
      ctx.fillStyle = '#9c6b30';
      ctx.fillRect(bx + 2, by + 10, bw - 4, bh - 10);
      // Roof
      ctx.fillStyle = '#6e4520';
      ctx.fillRect(bx, by + 2, bw, 10);
      // Wide door
      ctx.fillStyle = '#4a2e15';
      ctx.fillRect(bx + bw/2 - 10, by + bh - 18, 20, 18);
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
    } else if (t === 'farm') {
      // Corner posts only (soil/crops drawn per-cell)
      ctx.fillStyle = '#7a4a21';
      const cs = 4;
      ctx.fillRect(bx, by, cs, cs);
      ctx.fillRect(bx + bw - cs, by, cs, cs);
      ctx.fillRect(bx, by + bh - cs, cs, cs);
      ctx.fillRect(bx + bw - cs, by + bh - cs, cs, cs);
    } else if (t === 'palm') {
      // Nothing - rendered as tree
    }
  }

  // 6. Season tint
  const tint = (season === 'summer') ? 'rgba(255,170,0,0.06)' :
               (season === 'autumn') ? 'rgba(230,110,20,0.06)' :
               (season === 'winter') ? 'rgba(160,200,255,0.09)' : null;
  if (tint) {
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE);
  }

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

  // 8. Colonists
  for (const c of colonists) {
    const bob = (c.state === 'work') ? Math.sin(Date.now() / 130) * 1.5 : 0;
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(c.x, c.y + 11, 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Body
    ctx.fillStyle = JOB_COLORS[c.job] || '#888888';
    ctx.beginPath();
    ctx.arc(c.x, c.y + 2 + bob * 0.3, 8, 0, Math.PI * 2);
    ctx.fill();
    // Head
    ctx.fillStyle = '#f2c894';
    ctx.beginPath();
    ctx.arc(c.x, c.y - 7 + bob * 0.3, 5.5, 0, Math.PI * 2);
    ctx.fill();
    // Hat band
    ctx.fillStyle = JOB_COLORS[c.job] || '#888888';
    ctx.fillRect(c.x - 6, c.y - 12 + bob * 0.3, 12, 3);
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
}