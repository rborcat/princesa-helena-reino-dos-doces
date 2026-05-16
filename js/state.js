// ============================================================
//  ESTADO DO JOGO
// ============================================================

let gameState = 'title'; // title | playing | levelComplete | gameOver | win
let currentLevel = 0;
let lives = 3;
let score = 0;
let invincibleTimer = 0;
let levelTransitionTimer = 0;
let cameraX = 0;

// Input
const keys = {};
window.addEventListener('keydown', e => { keys[e.code] = true; e.preventDefault(); });
window.addEventListener('keyup',   e => { keys[e.code] = false; e.preventDefault(); });

// Player
let player = {
  x: 80, y: 300,
  vx: 0, vy: 0,
  w: PLAYER_W, h: PLAYER_H,
  onGround: false,
  facing: 1,
  animFrame: 0,
  animTimer: 0
};

// Entidades
let platforms = [];
let enemies = [];
let collectibles = [];
let goal = null;
let bgMountains = [];   // parallax: camada 0 (mais lenta)
let bgHills = [];       // parallax: camada 1 (média)
let bgClouds = [];      // parallax: camada 2 (mais rápida)
