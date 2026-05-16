// ============================================================
//  DESENHO - personagens e objetos (com câmera)
// ============================================================

function drawPlayer() {
  if (invincibleTimer > 0 && Math.floor(invincibleTimer / 4) % 2 === 0) return;

  const x = player.x - cameraX;
  const y = player.y;
  let w = player.w, h = player.h;

  ctx.save();

  // SOMBRA
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath();
  ctx.ellipse(x + w/2, y + h + 2, w*0.38, 3, 0, 0, Math.PI*2);
  ctx.fill();

  // PERNAS (animadas ao andar)
  const legOff = player.onGround ? Math.sin(player.animFrame * Math.PI/2) * 3 : 0;
  ctx.fillStyle = '#FFE4C4';
  ctx.fillRect(x+6, y+h*0.65, 7, h*0.35 + legOff);
  ctx.fillRect(x+w-13, y+h*0.65, 7, h*0.35 - legOff);

  // SAPATINHOS
  ctx.fillStyle = '#FF1493';
  ctx.fillRect(x+4, y+h-6, 10, 6);
  ctx.fillRect(x+w-14, y+h-6, 10, 6);

  // VESTIDO (cor muda por fase)
  const dressColors = ['#FF69B4', '#DA70D6', '#BA55D3'];
  const dressColor = dressColors[currentLevel];
  
  // Saia triangular
  ctx.fillStyle = dressColor;
  ctx.beginPath();
  ctx.moveTo(x, y+h);
  ctx.lineTo(x-3, y+h*0.55);
  ctx.lineTo(x+w/2, y+h*0.28);
  ctx.lineTo(x+w+3, y+h*0.55);
  ctx.closePath();
  ctx.fill();

  // Corpo superior
  ctx.fillStyle = dressColor;
  ctx.fillRect(x+4, y+h*0.25, w-8, h*0.35);

  // Detalhe do vestido (cinto)
  ctx.fillStyle = '#FFD700';
  ctx.fillRect(x+3, y+h*0.50, w-6, 3);

  // CABELO dourado
  ctx.fillStyle = '#DAA520';
  ctx.beginPath();
  ctx.arc(x+w/2, y+h*0.14, w*0.48, Math.PI, 0);
  ctx.fill();
  // Franja
  ctx.fillRect(x+1, y+h*0.05, w-2, h*0.16);
  // Mechas laterais
  ctx.fillRect(x+2, y+h*0.20, 5, h*0.13);
  ctx.fillRect(x+w-7, y+h*0.20, 5, h*0.13);

  // TIARA
  ctx.fillStyle = '#FF1493';
  ctx.fillRect(x+2, y+h*0.02, w-4, 4);
  // Joia
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.arc(x+w/2, y+h*0.05, 5, 0, Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#FFF';
  ctx.beginPath();
  ctx.arc(x+w/2 - 1, y+h*0.03, 2, 0, Math.PI*2);
  ctx.fill();

  // ROSTO
  ctx.fillStyle = '#FFE4C4';
  ctx.beginPath();
  ctx.arc(x+w/2, y+h*0.20, w*0.30, 0, Math.PI*2);
  ctx.fill();

  // OLHOS
  ctx.fillStyle = '#333';
  const eyeX = x + w/2 + player.facing * 4;
  ctx.beginPath();
  ctx.arc(eyeX, y+h*0.17, 2.5, 0, Math.PI*2);
  ctx.fill();
  // Brilho
  ctx.fillStyle = '#FFF';
  ctx.beginPath();
  ctx.arc(eyeX + 1, y+h*0.16, 1, 0, Math.PI*2);
  ctx.fill();

  // SORRISO
  ctx.strokeStyle = '#D44';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x+w/2, y+h*0.23, 4.5, 0.1*Math.PI, 0.9*Math.PI);
  ctx.stroke();

  // BOCHECHAS ROSADAS
  ctx.fillStyle = 'rgba(255,140,140,0.45)';
  ctx.beginPath(); ctx.arc(x+w*0.22, y+h*0.22, 4, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(x+w*0.78, y+h*0.22, 4, 0, Math.PI*2); ctx.fill();

  // COROA
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.moveTo(x+w*0.18, y-h*0.04);
  ctx.lineTo(x+w*0.18, y-h*0.18);
  ctx.lineTo(x+w*0.33, y-h*0.10);
  ctx.lineTo(x+w*0.50, y-h*0.23);
  ctx.lineTo(x+w*0.67, y-h*0.10);
  ctx.lineTo(x+w*0.82, y-h*0.18);
  ctx.lineTo(x+w*0.82, y-h*0.04);
  ctx.closePath();
  ctx.fill();
  
  // Brilhos na coroa
  ctx.fillStyle = '#FFF';
  ctx.beginPath(); ctx.arc(x+w*0.28, y-h*0.12, 1.5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(x+w*0.50, y-h*0.18, 2, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(x+w*0.72, y-h*0.12, 1.5, 0, Math.PI*2); ctx.fill();

  ctx.restore();
}

function drawEnemies() {
  for (let e of enemies) {
    if (!e.alive) continue;
    const ex = e.x - cameraX;
    const ey = e.y;
    const ew = e.w, eh = e.h;
    
    // Culling
    if (ex + ew < -50 || ex > W + 50) continue;

    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.ellipse(ex+ew/2, ey+eh, ew*0.42, 3, 0, 0, Math.PI*2);
    ctx.fill();

    // Corpo da jujuba (gradiente radial)
    const grad = ctx.createRadialGradient(ex+ew/2, ey+eh*0.35, 2, ex+ew/2, ey+eh/2, ew*0.7);
    grad.addColorStop(0, '#FF7777');
    grad.addColorStop(0.5, '#EE3333');
    grad.addColorStop(1, '#AA0000');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(ex+ew/2, ey+eh/2 - 1, ew/2 - 1, 0, Math.PI*2);
    ctx.fill();

    // Brilho no topo
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.arc(ex+ew*0.4, ey+eh*0.28, ew*0.22, 0, Math.PI*2);
    ctx.fill();

    // Olhos (brancos)
    ctx.fillStyle = '#FFF';
    const eyeY = ey + eh*0.35;
    ctx.beginPath(); ctx.arc(ex+ew*0.30, eyeY, ew*0.16, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(ex+ew*0.70, eyeY, ew*0.16, 0, Math.PI*2); ctx.fill();

    // Pupilas (olhando pra baixo/neutro)
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(ex+ew*0.32, eyeY+1, ew*0.08, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(ex+ew*0.72, eyeY+1, ew*0.08, 0, Math.PI*2); ctx.fill();

    // Sobrancelhas zangadas
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ex+ew*0.15, eyeY-7);
    ctx.lineTo(ex+ew*0.42, eyeY-4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ex+ew*0.85, eyeY-7);
    ctx.lineTo(ex+ew*0.58, eyeY-4);
    ctx.stroke();

    // Boca (carrancuda)
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(ex+ew/2, ey+eh*0.58, ew*0.16, 0.2*Math.PI, 0.8*Math.PI);
    ctx.stroke();
  }
}

function drawCollectibles() {
  const t = Date.now() / 300;
  for (let c of collectibles) {
    if (c.collected) continue;
    const cx = c.x + c.w/2 - cameraX;
    const cy = c.y + c.h/2;
    
    // Culling
    if (cx < -20 || cx > W + 20) continue;

    // Flutuação suave
    const floatY = cy + Math.sin(t + c.x * 0.05) * 3;

    // Palito do pirulito
    ctx.fillStyle = '#FFF';
    ctx.fillRect(cx - 2, floatY - 2, 4, c.h * 0.7);

    // Doce espiral
    const candyColors = ['#FF69B4','#FFD700','#FF6347','#7B68EE','#00CED1','#FF1493'];
    for (let i = 3; i >= 0; i--) {
      ctx.fillStyle = candyColors[(i + Math.floor(t)) % candyColors.length];
      ctx.beginPath();
      ctx.arc(cx, floatY - c.h*0.1, (i+1)*(c.w*0.22), -Math.PI/2, Math.PI);
      ctx.fill();
    }

    // Brilho
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath(); ctx.arc(cx-1, floatY-c.h*0.2, 2, 0, Math.PI*2); ctx.fill();
  }
}

function drawGoal() {
  if (!goal || !goal.active) return;
  const gx = goal.x - cameraX;
  const gy = goal.y;
  const gw = goal.w, gh = goal.h;
  
  if (gx + gw < -50 || gx > W + 50) return;

  // Base
  const baseGrad = ctx.createLinearGradient(gx, gy, gx, gy+gh);
  baseGrad.addColorStop(0, '#F4A460');
  baseGrad.addColorStop(1, '#D2691E');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(gx, gy+gh*0.45, gw, gh*0.55);

  // Torres laterais
  ctx.fillStyle = '#DEB887';
  ctx.fillRect(gx-6, gy+gh*0.25, 16, gh*0.35);
  ctx.fillRect(gx+gw-10, gy+gh*0.25, 16, gh*0.35);

  // Telhados cônicos
  ctx.fillStyle = '#FF6347';
  ctx.beginPath(); ctx.moveTo(gx-8, gy+gh*0.25); ctx.lineTo(gx+2, gy+gh*0.10); ctx.lineTo(gx+12, gy+gh*0.25); ctx.fill();
  ctx.beginPath(); ctx.moveTo(gx+gw-12, gy+gh*0.25); ctx.lineTo(gx+gw-2, gy+gh*0.10); ctx.lineTo(gx+gw+8, gy+gh*0.25); ctx.fill();

  // Torre central
  ctx.fillStyle = '#DEB887';
  ctx.fillRect(gx+gw*0.33, gy+gh*0.08, gw*0.34, gh*0.40);
  ctx.fillStyle = '#FF6347';
  ctx.beginPath(); 
  ctx.moveTo(gx+gw*0.31, gy+gh*0.08); 
  ctx.lineTo(gx+gw*0.50, gy-gh*0.06); 
  ctx.lineTo(gx+gw*0.69, gy+gh*0.08); 
  ctx.fill();

  // Bandeira
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(gx+gw*0.50-1, gy-gh*0.22, 2, gh*0.2);
  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.moveTo(gx+gw*0.50+1, gy-gh*0.22);
  ctx.lineTo(gx+gw*0.50+18, gy-gh*0.15);
  ctx.lineTo(gx+gw*0.50+1, gy-gh*0.07);
  ctx.fill();

  // Porta em arco
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(gx+gw*0.30, gy+gh*0.58, gw*0.40, gh*0.22);
  ctx.beginPath();
  ctx.arc(gx+gw/2, gy+gh*0.58, gw*0.20, Math.PI, 0);
  ctx.fill();

  // Janelas brilhantes
  ctx.fillStyle = '#FFD700';
  ctx.beginPath(); ctx.arc(gx+gw*0.22, gy+gh*0.38, 5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(gx+gw*0.78, gy+gh*0.38, 5, 0, Math.PI*2); ctx.fill();

  // Brilhos decorativos
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.beginPath(); ctx.arc(gx+8, gy+gh*0.48, 2.5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(gx+gw-8, gy+gh*0.50, 2.5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(gx+gw/2, gy+gh*0.12, 3, 0, Math.PI*2); ctx.fill();
}
