// ============================================================
//  TELAS (título, transição, game over, vitória)
// ============================================================

function drawTitle() {
  // Fundo fixo bonito pra tela de título
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#FFB6C1');
  grad.addColorStop(0.5, '#DDA0DD');
  grad.addColorStop(1, '#FFE4E1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Nuvens decorativas
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 8; i++) {
    const cx = 80 + i * 100, cy = 50 + i * 25;
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI*2);
    ctx.arc(cx+18, cy-5, 22, 0, Math.PI*2);
    ctx.arc(cx+35, cy+2, 18, 0, Math.PI*2);
    ctx.fill();
  }

  // Painel central
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  roundRect(80, 50, 640, 360, 20);
  ctx.fill();

  // Borda dourada
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 3;
  roundRect(80, 50, 640, 360, 20);
  ctx.stroke();

  // Título
  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 38px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('👑 PRINCESA HELENA 👑', W/2, 115);

  ctx.fillStyle = '#FF69B4';
  ctx.font = 'bold 24px "Segoe UI", sans-serif';
  ctx.fillText('no Reino dos Doces', W/2, 155);

  // Separador decorativo
  ctx.fillStyle = '#FFD700';
  ctx.fillRect(W/2 - 100, 175, 200, 3);
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    ctx.arc(W/2 - 60 + i*30, 176, 6, 0, Math.PI*2);
    ctx.fill();
  }

  ctx.fillStyle = '#FFF';
  ctx.font = '17px "Segoe UI", sans-serif';
  ctx.fillText('Uma aventura doce te espera!', W/2, 215);
  ctx.fillText('Colete pirulitos, pule nas jujubas malvadas', W/2, 245);
  ctx.fillText('e salve o Reino dos Doces!', W/2, 270);

  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 22px "Segoe UI", sans-serif';
  const alpha = 0.5 + 0.5 * Math.sin(Date.now() / 400);
  ctx.globalAlpha = alpha;
  ctx.fillText('PRESSIONE ESPAÇO PARA JOGAR', W/2, 330);
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '14px "Segoe UI", sans-serif';
  ctx.fillText('🕹️ Setas para andar  |  Espaço para pular', W/2, 365);

  ctx.textAlign = 'left';
}

function drawLevelComplete() {
  // Fundo semitransparente sobre a fase
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  roundRect(150, 130, 500, 200, 20);
  ctx.fill();
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 3;
  roundRect(150, 130, 500, 200, 20);
  ctx.stroke();

  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 32px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🌟 FASE COMPLETA! 🌟', W/2, 180);

  const phaseNames = ['Primavera Doce', 'Floresta de Balas', 'Castelo de Chocolate'];
  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 20px "Segoe UI", sans-serif';
  ctx.fillText(phaseNames[currentLevel], W/2, 220);

  ctx.fillStyle = '#FF69B4';
  ctx.font = '18px "Segoe UI", sans-serif';
  ctx.fillText(`🍬 Doces coletados: ${score} pontos`, W/2, 260);

  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 16px "Segoe UI", sans-serif';
  ctx.fillText('Prepare-se para a próxima fase...', W/2, 295);

  ctx.textAlign = 'left';
}

function drawGameOver() {
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#FF6347';
  ctx.font = 'bold 38px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('😢 Oh não!', W/2, 160);

  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 22px "Segoe UI", sans-serif';
  ctx.fillText('As jujubas venceram...', W/2, 210);
  ctx.fillText(`Você fez ${score} pontos!`, W/2, 245);

  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 20px "Segoe UI", sans-serif';
  const alpha = 0.5 + 0.5 * Math.sin(Date.now() / 400);
  ctx.globalAlpha = alpha;
  ctx.fillText('PRESSIONE ESPAÇO PARA TENTAR DE NOVO', W/2, 310);
  ctx.globalAlpha = 1;

  ctx.textAlign = 'left';
}

function drawWin() {
  // Fundo escuro com estrelas
  ctx.fillStyle = 'rgba(30,10,60,0.9)';
  ctx.fillRect(0, 0, W, H);

  // Estrelinhas
  ctx.fillStyle = '#FFD700';
  for (let i = 0; i < 40; i++) {
    const sx = (i * 197 + Date.now() * 0.02) % W;
    const sy = (i * 113 + 30) % (H - 60);
    const size = 2 + (i % 3);
    ctx.beginPath();
    ctx.arc(sx, sy, size, 0, Math.PI*2);
    ctx.fill();
  }

  // Confetes caindo
  const confettiColors = ['#FF69B4','#FFD700','#FF6347','#7B68EE','#00CED1','#FF1493','#32CD32','#FFA500'];
  for (let i = 0; i < 50; i++) {
    const cx = (i * 73 + Date.now() * 0.25) % W;
    const cy = ((i * 47 + Date.now() * 0.15) % (H + 150)) - 80;
    ctx.fillStyle = confettiColors[i % confettiColors.length];
    ctx.fillRect(cx, cy, 5, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillRect(cx, cy, 5, 3);
  }

  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 42px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('👑 PARABÉNS! 👑', W/2, 140);

  ctx.fillStyle = '#FF69B4';
  ctx.font = 'bold 28px "Segoe UI", sans-serif';
  ctx.fillText('Princesa Helena', W/2, 185);

  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 20px "Segoe UI", sans-serif';
  ctx.fillText('Você salvou o Reino dos Doces!', W/2, 230);

  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 22px "Segoe UI", sans-serif';
  ctx.fillText(`🍬 Pontuação final: ${score} doces ✨`, W/2, 275);

  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 18px "Segoe UI", sans-serif';
  const alpha = 0.5 + 0.5 * Math.sin(Date.now() / 400);
  ctx.globalAlpha = alpha;
  ctx.fillText('PRESSIONE ESPAÇO PARA JOGAR DE NOVO', W/2, 340);
  ctx.globalAlpha = 1;

  ctx.textAlign = 'left';
}

// Helper: retângulo arredondado
function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
