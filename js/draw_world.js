// ============================================================
//  DESENHO - mundo com parallax
// ============================================================

function drawBackground() {
  // Céu gradiente
  const skyColor = COLORS.sky[currentLevel];
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, skyColor);
  grad.addColorStop(0.6, '#FFF0F5');
  grad.addColorStop(1, '#FFE4E1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}

// ==========================================
// PARALLAX: 3 camadas de fundo
// ==========================================

function drawMountains() {
  // Camada 0: montanhas distantes (paralaxe mais lento - 0.15)
  ctx.fillStyle = '#E8D5F5';
  for (let m of bgMountains) {
    const sx = m.x - cameraX * 0.15;
    if (sx + m.w < -50 || sx > W + 50) continue;
    ctx.fillStyle = m.color;
    const baseY = H - 40;
    ctx.beginPath();
    ctx.moveTo(sx, baseY);
    ctx.lineTo(sx + m.w * 0.25, baseY - m.h * 0.5);
    ctx.lineTo(sx + m.w * 0.5, baseY - m.h);
    ctx.lineTo(sx + m.w * 0.75, baseY - m.h * 0.5);
    ctx.lineTo(sx + m.w, baseY);
    ctx.closePath();
    ctx.fill();
  }
}

function drawHills() {
  // Camada 1: colinas verdes (paralaxe médio - 0.35)
  for (let h of bgHills) {
    const sx = h.x - cameraX * 0.35;
    if (sx + h.w < -50 || sx > W + 50) continue;
    ctx.fillStyle = h.color;
    const baseY = H - 30;
    ctx.beginPath();
    ctx.moveTo(sx, baseY);
    ctx.quadraticCurveTo(sx + h.w * 0.3, baseY - h.h, sx + h.w * 0.5, baseY - h.h * 0.7);
    ctx.quadraticCurveTo(sx + h.w * 0.7, baseY - h.h * 0.3, sx + h.w, baseY);
    ctx.closePath();
    ctx.fill();
  }
}

function drawSun() {
  // Sol fixo na tela (posição no mundo)
  const sunX = 600 - cameraX * 0.05;
  const sunY = 70;
  
  // Só desenha se visível
  if (sunX < -80 || sunX > W + 80) return;
  
  // Brilho externo
  ctx.fillStyle = 'rgba(255,215,0,0.2)';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 60, 0, Math.PI * 2);
  ctx.fill();

  // Sol
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 38, 0, Math.PI * 2);
  ctx.fill();

  // Raios
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const sx = sunX + Math.cos(a) * 46;
    const sy = sunY + Math.sin(a) * 46;
    const ex = sunX + Math.cos(a) * 56;
    const ey = sunY + Math.sin(a) * 56;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  }

  // Carinha feliz
  ctx.fillStyle = '#FF8C00';
  ctx.beginPath(); ctx.arc(sunX - 8, sunY - 6, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(sunX + 8, sunY - 6, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#FF8C00';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(sunX, sunY + 2, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}

function drawClouds() {
  // Camada 2: nuvens (paralaxe mais rápido - 0.6)
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  for (let c of bgClouds) {
    // Nuvens se movem sozinhas + parallax
    let sx = c.x - cameraX * 0.6;
    if (sx + c.w < -50) {
      c.x += WORLD_W + 100;
      sx = c.x - cameraX * 0.6;
    }
    if (sx > W + 50) continue;

    const h = c.h;
    ctx.beginPath();
    ctx.arc(sx, c.y + h * 0.5, h * 0.6, 0, Math.PI * 2);
    ctx.arc(sx + c.w * 0.25, c.y + h * 0.3, h * 0.7, 0, Math.PI * 2);
    ctx.arc(sx + c.w * 0.5, c.y + h * 0.35, h * 0.65, 0, Math.PI * 2);
    ctx.arc(sx + c.w * 0.75, c.y + h * 0.4, h * 0.55, 0, Math.PI * 2);
    ctx.arc(sx + c.w * 0.9, c.y + h * 0.5, h * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ==========================================
// PLATAFORMAS (com câmera)
// ==========================================

function drawPlatforms() {
  for (let p of platforms) {
    const sx = p.x - cameraX;
    // Culling: só desenha plataformas visíveis
    if (sx + p.w < -TILE_SIZE || sx > W + TILE_SIZE) continue;

    // Gradiente do bloco
    const grad = ctx.createLinearGradient(sx, p.y, sx, p.y + p.h);
    grad.addColorStop(0, COLORS.groundTop[currentLevel]);
    grad.addColorStop(1, COLORS.ground[currentLevel]);
    ctx.fillStyle = grad;
    ctx.fillRect(sx, p.y, p.w, p.h);

    // Borda superior brilhante
    ctx.fillStyle = COLORS.groundTop[currentLevel];
    ctx.fillRect(sx, p.y, p.w, 4);

    // Contorno
    ctx.strokeStyle = COLORS.groundAccent[currentLevel];
    ctx.lineWidth = 1;
    ctx.strokeRect(sx + 1, p.y + 1, p.w - 2, p.h - 2);
  }
}

// ==========================================
// DECORAÇÕES (arbustos, flores)
// ==========================================

function drawDecorations() {
  // Pequenos arbustos no chão
  const bushPositions = [150, 500, 850, 1300, 1800, 2300, 2900, 3400, 3900, 4300];
  for (let bx of bushPositions) {
    const sx = bx - cameraX;
    if (sx < -30 || sx > W + 30) continue;
    
    // Encontra o chão nessa posição
    const gy = findGroundY(bx + 15, 0);
    if (gy > H) continue;
    const by = gy - 18;
    
    // Arbusto
    ctx.fillStyle = '#228B22';
    ctx.beginPath();
    ctx.arc(sx, by, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#32CD32';
    ctx.beginPath();
    ctx.arc(sx - 7, by + 3, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx + 7, by + 3, 9, 0, Math.PI * 2);
    ctx.fill();

    // Florzinhas
    const flowerColors = ['#FF69B4', '#FFD700', '#FF6347', '#DA70D6'];
    for (let j = 0; j < 3; j++) {
      ctx.fillStyle = flowerColors[(bx + j) % flowerColors.length];
      ctx.beginPath();
      ctx.arc(sx - 5 + j * 5, by - 5, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
