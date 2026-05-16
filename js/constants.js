// ============================================================
//  CONSTANTES DO JOGO
// ============================================================

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const W = 800, H = 500;
canvas.width = W;
canvas.height = H;

const GRAVITY = 0.55;
const PLAYER_SPEED = 4.5;
const JUMP_FORCE = -11;
const TILE_SIZE = 40;
const PLAYER_W = 30;
const PLAYER_H = 42;

// Mundo: largura total (bem maior que a tela)
const WORLD_W = 4800; // ~6 telas de largura
const WORLD_H = H;
const CAMERA_LOOKAHEAD = 250; // quantos px à frente do centro

const COLORS = {
  sky:         ['#87CEEB', '#FFB6C1', '#DDA0DD'],
  ground:      ['#8B4513', '#CD853F', '#D2691E'],
  groundTop:   ['#D2691E', '#DEB887', '#F4A460'],
  groundAccent:['#A0522D', '#B8860B', '#8B4513'],
};
