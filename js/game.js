// ============================================================
//  LÓGICA DO JOGO (update, câmera, colisões)
// ============================================================

function updateCamera() {
  // Alvo da câmera: player à frente do centro da tela
  const targetX = player.x - W * 0.35;
  
  // Suavização da câmera (lerp)
  cameraX += (targetX - cameraX) * 0.12;
  
  // Limites: não pode mostrar fora do mundo
  if (cameraX < 0) cameraX = 0;
  if (cameraX > WORLD_W - W) cameraX = WORLD_W - W;
}

function update() {
  if (gameState === 'title') { updateTitle(); return; }
  if (gameState === 'levelComplete') { updateLevelTransition(); return; }
  if (gameState === 'gameOver') { updateGameOver(); return; } // nunca acontece, Helena é imortal
  if (gameState === 'win') { updateWin(); return; }

  // Invencibilidade
  if (invincibleTimer > 0) invincibleTimer--;

  // Movimento horizontal
  player.vx = 0;
  if (keys['ArrowLeft'] || keys['KeyA'] || keys['KeyJ']) {
    player.vx = -PLAYER_SPEED;
    player.facing = -1;
  }
  if (keys['ArrowRight'] || keys['KeyD'] || keys['KeyL']) {
    player.vx = PLAYER_SPEED;
    player.facing = 1;
  }

  // Pulo
  const jumpKeys = ['Space','ArrowUp','KeyW','KeyI','KeyK'];
  if (jumpKeys.some(k => keys[k]) && player.onGround) {
    player.vy = JUMP_FORCE;
    player.onGround = false;
    playJumpSound();
  }

  // Gravidade
  player.vy += GRAVITY;
  if (player.vy > 15) player.vy = 15; // terminal velocity

  // Colisão vertical
  player.y += player.vy;
  player.onGround = false;

  for (let p of platforms) {
    if (player.x + player.w > p.x && player.x < p.x + p.w) {
      // Colisão ao cair em cima
      if (player.vy >= 0 &&
          player.y + player.h > p.y &&
          player.y + player.h - player.vy <= p.y + 6) {
        player.y = p.y - player.h;
        player.vy = 0;
        player.onGround = true;
      }
      // Colisão com teto
      else if (player.vy < 0 &&
               player.y < p.y + p.h &&
               player.y - player.vy >= p.y + p.h - 6) {
        player.y = p.y + p.h;
        player.vy = 0;
      }
    }
  }

  // Movimento horizontal + colisão com paredes
  player.x += player.vx;
  for (let p of platforms) {
    if (player.y + player.h > p.y + 5 && player.y < p.y + p.h - 5) {
      // Movendo pra direita
      if (player.vx > 0 && player.x + player.w > p.x && player.x < p.x) {
        player.x = p.x - player.w;
      }
      // Movendo pra esquerda
      if (player.vx < 0 && player.x < p.x + p.w && player.x + player.w > p.x + p.w) {
        player.x = p.x + p.w;
      }
    }
  }

  // Limites do mundo
  if (player.x < 0) player.x = 0;
  if (player.x + player.w > WORLD_W) player.x = WORLD_W - player.w;

  // Caiu fora do mundo - volta pro começo
  if (player.y > WORLD_H + 50) {
    player.x = 80;
    player.y = 100;
    player.vy = 0;
    player.vx = 0;
    cameraX = 0;
    invincibleTimer = 30;
    return;
  }

  // Animação do player
  if (player.onGround && Math.abs(player.vx) > 0) {
    player.animTimer++;
    if (player.animTimer > 7) {
      player.animFrame = (player.animFrame + 1) % 4;
      player.animTimer = 0;
    }
  } else if (player.onGround) {
    player.animFrame = 0;
    player.animTimer = 0;
  }

  // Atualizar câmera
  updateCamera();

  // Atualizar inimigos
  for (let e of enemies) {
    if (!e.alive) continue;
    
    // Movimento de patrulha
    e.x += e.vx;
    if (e.x <= e.minX || e.x + e.w >= e.maxX) {
      e.vx = -e.vx;
    }
    
    // Sempre no chão
    e.y = findGroundY(e.x, e.w) - e.h;

    // Animação lenta
    e.animTimer++;
    if (e.animTimer > 15) { 
      e.animFrame = (e.animFrame + 1) % 2; 
      e.animTimer = 0; 
    }

    // Colisão player-inimigo
    if (invincibleTimer <= 0 && e.alive && rectCollide(player, e)) {
      // Verifica se player está caindo em cima do inimigo
      if (player.vy > 0 && player.y + player.h - e.y < 22) {
        // Derrubou o inimigo!
        e.alive = false;
        player.vy = -7; // quique pra cima
        score += 100;
        playStompSound();
      } else {
        // Princesa Helena é imortal! Só toma um sustinho
        invincibleTimer = 40;
        player.vy = -6; // quique pra trás
        player.vx = -player.facing * 3;
      }
    }
  }

  // Colecionáveis
  for (let c of collectibles) {
    if (c.collected) continue;
    if (rectCollide(player, {x:c.x, y:c.y, w:c.w, h:c.h})) {
      c.collected = true;
      score += 50;
      playCollectSound();
    }
  }

  // Meta (castelo)
  if (goal && goal.active && rectCollide(player, goal)) {
    if (currentLevel < 2) {
      gameState = 'levelComplete';
      levelTransitionTimer = 150; // ~2.5 segundos
    } else {
      gameState = 'win';
    }
  }

  // Nuvens se movem sozinhas (além do parallax)
  for (let c of bgClouds) {
    c.x -= c.speed;
    if (c.x + c.w < -100) c.x = WORLD_W + 50;
  }

  updateUI();
}

function updateTitle() {
  startMusic(); // Inicia música de fundo
  if (keys['Space'] || keys['Enter']) startGame();
}

function updateLevelTransition() {
  levelTransitionTimer--;
  if (levelTransitionTimer <= 0) {
    currentLevel++;
    startLevel();
  }
}

function updateGameOver() {
  if (keys['Space'] || keys['Enter']) {
    score = 0; currentLevel = 0;
    startLevel();
  }
}

function updateWin() {
  if (keys['Space'] || keys['Enter']) {
    lives = 3; score = 0; currentLevel = 0;
    startLevel();
  }
}

function startGame() {
  score = 0; currentLevel = 0; invincibleTimer = 0;
  cameraX = 0;
  startLevel();
}

function startLevel() {
  buildLevel(currentLevel);
  placeEnemiesOnGround();
  player.x = 80;
  player.y = 100;
  player.vy = 0;
  player.vx = 0;
  player.facing = 1;
  cameraX = 0;
  gameState = 'playing';
  updateUI();
}

function updateUI() {
  document.getElementById('level-num').textContent = currentLevel + 1;
  // Helena é imortal! Sempre 3 corações
  document.getElementById('lives-display').textContent = '👑✨💖';
}

function rectCollide(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x &&
         a.y < b.y + b.h && a.y + a.h > b.y;
}

// ============================================================
// DESENHO PRINCIPAL
// ============================================================

function draw() {
  ctx.clearRect(0, 0, W, H);

  if (gameState === 'title') { drawTitle(); return; }
  
  // Sempre desenha o fundo (parallax funciona em qualquer tela)
  drawBackground();
  drawSun();
  drawMountains();
  drawHills();
  drawClouds();
  drawDecorations();

  if (gameState === 'levelComplete') { 
    drawPlatforms();
    drawCollectibles();
    drawGoal();
    drawEnemies();
    drawPlayer();
    drawLevelComplete(); 
    return; 
  }
  if (gameState === 'gameOver') { 
    drawPlatforms();
    drawCollectibles();
    drawGoal();
    drawEnemies();
    drawPlayer();
    drawGameOver(); 
    return; 
  }
  if (gameState === 'win') { drawWin(); return; }

  // Jogando
  drawPlatforms();
  drawCollectibles();
  drawGoal();
  drawEnemies();
  drawPlayer();
}

// ============================================================
// LOOP DO JOGO
// ============================================================

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Iniciar
buildLevel(0);
gameLoop();
