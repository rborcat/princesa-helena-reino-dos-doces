// ============================================================
//  MÚSICA DE FUNDO - Melodia de princesa (Web Audio API)
// ============================================================

let audioCtx = null;
let musicGain = null;
let musicPlaying = false;

// Melodia principal (notas como frequências em Hz)
// Melodia estilo "valsa de princesa" - suave e doce
const melody = [
  // Compasso 1-2: introdução suave
  { note: 523.25, dur: 0.4, time: 0 },     // C5
  { note: 587.33, dur: 0.4, time: 0.5 },    // D5
  { note: 659.25, dur: 0.8, time: 1.0 },    // E5
  // Compasso 3-4
  { note: 783.99, dur: 0.4, time: 2.0 },    // G5
  { note: 659.25, dur: 0.4, time: 2.5 },    // E5
  { note: 587.33, dur: 0.8, time: 3.0 },    // D5
  // Compasso 5-6
  { note: 523.25, dur: 0.4, time: 4.0 },    // C5
  { note: 587.33, dur: 0.4, time: 4.5 },    // D5
  { note: 523.25, dur: 0.4, time: 5.0 },    // C5
  { note: 440.00, dur: 0.8, time: 5.5 },    // A4
  // Compasso 7-8
  { note: 392.00, dur: 0.4, time: 6.5 },    // G4
  { note: 440.00, dur: 0.4, time: 7.0 },    // A4
  { note: 523.25, dur: 1.2, time: 7.5 },    // C5 (sustenta)
];

// Acordes de fundo (padrão de valsa)
const chords = [
  { notes: [261.63, 329.63, 392.00], time: 0, dur: 2.0 },     // C major
  { notes: [293.66, 369.99, 440.00], time: 2.0, dur: 2.0 },   // D minor
  { notes: [261.63, 329.63, 392.00], time: 4.0, dur: 2.0 },   // C major
  { notes: [246.94, 329.63, 392.00], time: 6.0, dur: 2.0 },   // F major
  { notes: [261.63, 329.63, 392.00], time: 8.0, dur: 2.0 },   // C major
];

function initAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  musicGain = audioCtx.createGain();
  musicGain.gain.value = 0.12; // volume baixinho
  musicGain.connect(audioCtx.destination);
}

function playNote(freq, startTime, duration, gainNode, type = 'sine') {
  const osc = audioCtx.createOscillator();
  const env = audioCtx.createGain();
  
  osc.type = type;
  osc.frequency.value = freq;
  
  // Envelope suave (attack/release)
  const now = audioCtx.currentTime + startTime;
  env.gain.setValueAtTime(0, now);
  env.gain.linearRampToValueAtTime(0.7, now + 0.05);  // attack
  env.gain.linearRampToValueAtTime(0.4, now + duration * 0.7); // sustain
  env.gain.linearRampToValueAtTime(0, now + duration);  // release
  
  osc.connect(env);
  env.connect(gainNode);
  
  osc.start(now);
  osc.stop(now + duration + 0.1);
}

function playChord(notes, startTime, duration, gainNode) {
  for (let freq of notes) {
    playNote(freq, startTime, duration, gainNode, 'triangle');
  }
  // Adiciona uma oitava abaixo pra dar corpo
  playNote(notes[0] / 2, startTime, duration, gainNode, 'sine');
}

let musicInterval = null;

function startMusic() {
  if (musicPlaying) return;
  initAudio();
  
  const loopDuration = 9.5; // duração total da melodia
  
  function playMelodyLoop() {
    if (!audioCtx || audioCtx.state === 'closed') return;
    
    // Toca acordes
    for (let ch of chords) {
      playChord(ch.notes, ch.time, ch.dur, musicGain);
    }
    
    // Toca melodia
    const melodyGain = audioCtx.createGain();
    melodyGain.gain.value = 0.8;
    melodyGain.connect(musicGain);
    
    for (let m of melody) {
      playNote(m.note, m.time, m.dur, melodyGain, 'sine');
      // Adiciona harmonia uma oitava acima (mais brilhante)
      playNote(m.note * 2, m.time, m.dur * 0.5, melodyGain, 'sine');
    }
  }
  
  playMelodyLoop();
  musicInterval = setInterval(playMelodyLoop, loopDuration * 1000);
  musicPlaying = true;
}

function stopMusic() {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
    musicGain = null;
  }
  musicPlaying = false;
}

// Tocar um som de "moeda" ao coletar doce
function playCollectSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const env = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, now);
  osc.frequency.linearRampToValueAtTime(1320, now + 0.1);
  env.gain.setValueAtTime(0.3, now);
  env.gain.linearRampToValueAtTime(0, now + 0.2);
  osc.connect(env);
  env.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
}

// Som de derrotar inimigo
function playStompSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const env = audioCtx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(400, now);
  osc.frequency.linearRampToValueAtTime(100, now + 0.15);
  env.gain.setValueAtTime(0.2, now);
  env.gain.linearRampToValueAtTime(0, now + 0.2);
  osc.connect(env);
  env.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
}

// Som de pulo
function playJumpSound() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const env = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(300, now);
  osc.frequency.linearRampToValueAtTime(600, now + 0.15);
  env.gain.setValueAtTime(0.15, now);
  env.gain.linearRampToValueAtTime(0, now + 0.2);
  osc.connect(env);
  env.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
}
