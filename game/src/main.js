// Entry point: wires Astral Tide engine, renderer, mouse, keyboard, and URL shot params
import { AstralTideEngine } from './engine.js';
import { createRenderer } from './render.js';
import { sound } from './audio.js';

let engine;
let renderer;

function handleCardClick(index) {
  if (!engine.state || engine.state.screen !== 'playing') return;
  engine.state.selectedIndex = index;
  engine.playCard('player', index);
}

function handleCardSelect(index) {
  if (!engine.state || engine.state.screen !== 'playing') return;
  if (engine.state.selectedIndex !== index) {
    engine.state.selectedIndex = index;
    renderer.render(engine.state);
  }
}

renderer = createRenderer(handleCardClick, handleCardSelect);
engine = new AstralTideEngine(
  (state) => renderer.render(state),
  (text, color) => renderer.spawnFloat(text, color)
);

// Buttons
document.getElementById('btn-start').addEventListener('click', () => {
  engine.startNewGame({ difficulty: engine.difficulty });
});

document.getElementById('btn-end-turn').addEventListener('click', () => {
  engine.endPlayerTurn();
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  engine.startNewGame({ difficulty: engine.difficulty });
});

document.getElementById('btn-to-title').addEventListener('click', () => {
  engine.setTitleScreen();
});

document.getElementById('btn-restart').addEventListener('click', () => {
  engine.startNewGame({ difficulty: engine.difficulty });
});

const btnMute = document.getElementById('btn-mute');
btnMute.addEventListener('click', () => {
  const muted = sound.toggleMute();
  btnMute.textContent = muted ? 'SFX: Off' : 'SFX: On';
});

document.getElementById('btn-help').addEventListener('click', () => {
  if (!engine.state) return;
  engine.state.showHelp = !engine.state.showHelp;
  renderer.render(engine.state);
});

document.getElementById('btn-close-help').addEventListener('click', () => {
  if (!engine.state) return;
  engine.state.showHelp = false;
  renderer.render(engine.state);
});

document.querySelectorAll('.diff-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.diff-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    engine.difficulty = btn.dataset.diff || 'adept';
  });
});

// Keyboard controls
window.addEventListener('keydown', (ev) => {
  if (!engine.state) return;
  const key = ev.key;

  if (key === 'm' || key === 'M') {
    const muted = sound.toggleMute();
    btnMute.textContent = muted ? 'SFX: Off' : 'SFX: On';
    return;
  }
  if (key === 'h' || key === 'H') {
    engine.state.showHelp = !engine.state.showHelp;
    renderer.render(engine.state);
    return;
  }
  if (key === 'Escape' && engine.state.showHelp) {
    engine.state.showHelp = false;
    renderer.render(engine.state);
    return;
  }
  if (key === 'r' || key === 'R') {
    engine.startNewGame({ difficulty: engine.difficulty });
    return;
  }

  if (engine.state.screen === 'title' || engine.state.screen === 'win' || engine.state.screen === 'loss') {
    if (key === 'Enter' || key === ' ') {
      ev.preventDefault();
      engine.startNewGame({ difficulty: engine.difficulty });
    }
    return;
  }

  if (engine.state.screen !== 'playing' || engine.state.activeSide !== 'player') return;

  const handLen = engine.state.player.hand.length;
  if (key >= '1' && key <= '6') {
    const idx = Number(key) - 1;
    if (idx < handLen) {
      engine.state.selectedIndex = idx;
      renderer.render(engine.state);
    }
  } else if (key === 'ArrowLeft') {
    if (handLen > 0) {
      engine.state.selectedIndex = (engine.state.selectedIndex - 1 + handLen) % handLen;
      renderer.render(engine.state);
    }
  } else if (key === 'ArrowRight') {
    if (handLen > 0) {
      engine.state.selectedIndex = (engine.state.selectedIndex + 1) % handLen;
      renderer.render(engine.state);
    }
  } else if (key === 'Enter') {
    ev.preventDefault();
    engine.playCard('player', engine.state.selectedIndex);
  } else if (key === ' ' || key === 'e' || key === 'E') {
    ev.preventDefault();
    engine.endPlayerTurn();
  }
});

// Boot from URL query parameters (?shot=title|table|win|loss&seed=1)
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed')) || 1;
if (shot) {
  engine.loadShotPreset(shot, seed);
} else {
  engine.seed = seed;
  engine.setTitleScreen();
}

// Expose test handle for automated verification
window.__ASTRAL_TIDE__ = { engine, renderer };
