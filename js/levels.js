// ============================================================
//  CONSTRUÇÃO DAS FASES (mundo contínuo com parallax)
// ============================================================

function buildLevel(levelNum) {
  platforms = [];
  enemies = [];
  collectibles = [];
  goal = null;
  bgMountains = [];
  bgHills = [];
  bgClouds = [];

  // --- PARALLAX: 3 camadas de fundo distribuídas pelo mundo inteiro ---
  // Montanhas (camada 0 - mais lenta, paralaxe 0.2)
  for (let i = 0; i < 20; i++) {
    bgMountains.push({
      x: i * 280 + (Math.random() - 0.5) * 80,
      w: 180 + Math.random() * 200,
      h: 80 + Math.random() * 140,
      color: ['#E8D5F5','#F0E0FF','#E0D0F0','#DDC8F0'][Math.floor(Math.random()*4)]
    });
  }
  bgMountains.sort((a,b) => a.x - b.x);

  // Colinas (camada 1 - média, paralaxe 0.4)
  for (let i = 0; i < 16; i++) {
    bgHills.push({
      x: i * 340 + (Math.random() - 0.5) * 100,
      w: 120 + Math.random() * 160,
      h: 40 + Math.random() * 60,
      color: ['#C8F5C8','#B8E8B8','#D0F0D8','#C0E8D0'][Math.floor(Math.random()*4)]
    });
  }
  bgHills.sort((a,b) => a.x - b.x);

  // Nuvens (camada 2 - mais rápida, paralaxe 0.7)
  for (let i = 0; i < 30; i++) {
    bgClouds.push({
      x: Math.random() * WORLD_W,
      y: 20 + Math.random() * 140,
      w: 50 + Math.random() * 90,
      h: 20 + Math.random() * 20,
      speed: 0.15 + Math.random() * 0.35
    });
  }

  if (levelNum === 0) {
    // ==========================================
    // FASE 1: PRIMAVERA DOCE (fácil, quase sem buracos)
    // ==========================================
    // Chão do início ao fim com pequenas variações
    for (let x = 0; x < WORLD_W; x += TILE_SIZE) {
      // Pequenas variações de altura no chão
      let groundY = H - TILE_SIZE;
      // Alguns degraus pra deixar interessante
      if (x >= 800 && x < 880) groundY = H - TILE_SIZE - 40;
      if (x >= 1600 && x < 1760) groundY = H - TILE_SIZE - 80;
      if (x >= 2400 && x < 2520) groundY = H - TILE_SIZE;
      if (x >= 3200 && x < 3280) groundY = H - TILE_SIZE - 40;
      
      platforms.push({ x, y: groundY, w: TILE_SIZE, h: TILE_SIZE });
    }

    // Plataformas flutuantes
    addPlatform(400, 300, 3);
    addPlatform(600, 220, 2);
    addPlatform(900, 310, 2);
    addPlatform(1100, 250, 3);
    addPlatform(1500, 190, 2);
    addPlatform(1800, 280, 3);
    addPlatform(2100, 210, 2);
    addPlatform(2500, 300, 2);
    addPlatform(2700, 220, 3);
    addPlatform(3100, 250, 2);
    addPlatform(3400, 180, 3);
    addPlatform(3700, 280, 2);
    addPlatform(4100, 310, 3);

    // Inimigos (espaçados, só no chão)
    enemies.push(makeEnemy(500, 380, 700));
    enemies.push(makeEnemy(1000, 880, 1120));
    enemies.push(makeEnemy(1400, 1300, 1550));
    enemies.push(makeEnemy(2000, 1880, 2120));
    enemies.push(makeEnemy(2600, 2450, 2700));
    enemies.push(makeEnemy(3000, 2850, 3150));
    enemies.push(makeEnemy(3500, 3380, 3620));
    enemies.push(makeEnemy(4000, 3850, 4150));

    // Doces colecionáveis
    addCandy(350, 380);
    addCandy(620, 180);
    addCandy(920, 270);
    addCandy(1150, 210);
    addCandy(1550, 150);
    addCandy(1850, 230);
    addCandy(2150, 170);
    addCandy(2520, 260);
    addCandy(2750, 180);
    addCandy(3150, 210);
    addCandy(3450, 140);
    addCandy(3750, 240);
    addCandy(4150, 270);

    // Meta (castelo no final)
    goal = { x: WORLD_W - 120, y: H - TILE_SIZE - 100, w: 60, h: 100, active: true };

  } else if (levelNum === 1) {
    // ==========================================
    // FASE 2: FLORESTA DE BALAS (média, alguns buracos)
    // ==========================================
    for (let x = 0; x < WORLD_W; x += TILE_SIZE) {
      let groundY = H - TILE_SIZE;
      // Variações mais acentuadas
      if (x >= 600 && x < 720) groundY = H - TILE_SIZE - 40;
      if (x >= 1200 && x < 1320) groundY = H - TILE_SIZE - 80;
      if (x >= 2000 && x < 2160) groundY = H - TILE_SIZE;
      if (x >= 2800 && x < 2960) groundY = H - TILE_SIZE - 40;
      if (x >= 3600 && x < 3760) groundY = H - TILE_SIZE - 80;
      
      platforms.push({ x, y: groundY, w: TILE_SIZE, h: TILE_SIZE });
    }

    // Sem buracos! Fase amigável para crianças

    // Plataformas flutuantes
    addPlatform(300, 300, 2);
    addPlatform(550, 230, 3);
    addPlatform(850, 280, 2);
    addPlatform(1100, 200, 3);
    addPlatform(1500, 260, 2);
    addPlatform(1900, 180, 3);
    addPlatform(2300, 270, 2);
    addPlatform(2700, 210, 3);
    addPlatform(3100, 250, 2);
    addPlatform(3500, 190, 2);
    addPlatform(3900, 280, 3);
    addPlatform(4300, 220, 2);

    // Inimigos
    enemies.push(makeEnemy(400, 280, 560));
    enemies.push(makeEnemy(900, 780, 1050));
    enemies.push(makeEnemy(1300, 1180, 1420));
    enemies.push(makeEnemy(1700, 1580, 1780));
    enemies.push(makeEnemy(2200, 2080, 2300));
    enemies.push(makeEnemy(2500, 2400, 2580));
    enemies.push(makeEnemy(3000, 2880, 3120));
    enemies.push(makeEnemy(3400, 3280, 3520));
    enemies.push(makeEnemy(3800, 3680, 3920));
    enemies.push(makeEnemy(4400, 4280, 4500));

    // Doces
    addCandy(320, 260);
    addCandy(580, 190);
    addCandy(880, 240);
    addCandy(1150, 160);
    addCandy(1550, 220);
    addCandy(1940, 140);
    addCandy(2350, 230);
    addCandy(2750, 170);
    addCandy(3150, 210);
    addCandy(3550, 150);
    addCandy(3950, 240);
    addCandy(4350, 180);
    addCandy(4500, 380);

    goal = { x: WORLD_W - 120, y: H - TILE_SIZE - 100, w: 60, h: 100, active: true };

  } else if (levelNum === 2) {
    // ==========================================
    // FASE 3: CASTELO DE CHOCOLATE (mais desafiadora)
    // ==========================================
    for (let x = 0; x < WORLD_W; x += TILE_SIZE) {
      let groundY = H - TILE_SIZE;
      if (x >= 400 && x < 520) groundY = H - TILE_SIZE - 40;
      if (x >= 1000 && x < 1120) groundY = H - TILE_SIZE - 80;
      if (x >= 1600 && x < 1760) groundY = H - TILE_SIZE;
      if (x >= 2200 && x < 2320) groundY = H - TILE_SIZE - 40;
      if (x >= 3000 && x < 3160) groundY = H - TILE_SIZE - 80;
      if (x >= 3800 && x < 4000) groundY = H - TILE_SIZE;
      
      platforms.push({ x, y: groundY, w: TILE_SIZE, h: TILE_SIZE });
    }

    // Sem buracos! Chão contínuo

    // Plataformas flutuantes
    addPlatform(250, 300, 2);
    addPlatform(500, 220, 3);
    addPlatform(700, 310, 2);
    addPlatform(950, 200, 2);
    addPlatform(1200, 280, 3);
    addPlatform(1550, 210, 2);
    addPlatform(1800, 290, 3);
    addPlatform(2150, 180, 2);
    addPlatform(2500, 260, 2);
    addPlatform(2800, 200, 3);
    addPlatform(3200, 240, 2);
    addPlatform(3600, 190, 3);
    addPlatform(4000, 280, 2);
    addPlatform(4300, 220, 2);

    // Inimigos
    enemies.push(makeEnemy(350, 250, 500));
    enemies.push(makeEnemy(600, 520, 700));
    enemies.push(makeEnemy(1100, 980, 1180));
    enemies.push(makeEnemy(1500, 1380, 1620));
    enemies.push(makeEnemy(1900, 1800, 1980));
    enemies.push(makeEnemy(2300, 2180, 2400));
    enemies.push(makeEnemy(2700, 2580, 2780));
    enemies.push(makeEnemy(3100, 2980, 3220));
    enemies.push(makeEnemy(3500, 3380, 3600));
    enemies.push(makeEnemy(3900, 3780, 4020));
    enemies.push(makeEnemy(4200, 4100, 4400));

    // Doces
    addCandy(270, 260);
    addCandy(530, 180);
    addCandy(730, 270);
    addCandy(980, 160);
    addCandy(1250, 240);
    addCandy(1600, 170);
    addCandy(1850, 250);
    addCandy(2200, 140);
    addCandy(2550, 220);
    addCandy(2850, 160);
    addCandy(3250, 200);
    addCandy(3650, 150);
    addCandy(4050, 240);
    addCandy(4350, 180);

    goal = { x: WORLD_W - 120, y: H - TILE_SIZE - 100, w: 60, h: 100, active: true };
  }
}

function addGround(startX, endX, yOffset) {
  const groundY = H - TILE_SIZE - (yOffset || 0);
  for (let x = startX; x < endX; x += TILE_SIZE) {
    platforms.push({ x, y: groundY, w: TILE_SIZE, h: TILE_SIZE });
  }
}

function addPlatform(x, y, tiles) {
  for (let i = 0; i < tiles; i++) {
    platforms.push({ x: x + i * TILE_SIZE, y, w: TILE_SIZE, h: TILE_SIZE });
  }
}

function removePlatforms(fromX, toX) {
  platforms = platforms.filter(p => {
    const isGround = (p.y >= H - TILE_SIZE - 4);
    if (isGround && p.x >= fromX && p.x < toX) return false;
    return true;
  });
}

function makeEnemy(startX, minX, maxX) {
  return {
    x: startX, y: 0,
    w: 32, h: 32,
    vx: 1.0, vy: 0,
    alive: true,
    minX, maxX,
    animFrame: 0, animTimer: 0
  };
}

function addCandy(x, y) {
  collectibles.push({ x, y, w: 20, h: 20, collected: false });
}

function placeEnemiesOnGround() {
  enemies.forEach(e => {
    e.y = findGroundY(e.x, e.w) - e.h;
  });
}

function findGroundY(x, w) {
  // Retorna o Y do topo da plataforma mais BAIXA (maior valor de Y)
  // que está diretamente abaixo do ponto. Isso garante que o inimigo
  // sempre fique no chão, nunca em plataformas flutuantes.
  let bestY = -Infinity;
  for (let p of platforms) {
    if (x + w > p.x + 2 && x < p.x + p.w - 2) {
      if (p.y > bestY) {
        bestY = p.y;
      }
    }
  }
  // Se não encontrou nenhuma plataforma (buraco), retorna H (cai fora da tela)
  return bestY === -Infinity ? H : bestY;
}
