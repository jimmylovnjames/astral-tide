// Procedural WebAudio sound effects (zero external assets)
class SoundEngine {
  constructor() {
    this.muted = false;
    this.ctx = null;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone(freq, dur, type = 'triangle', gainVal = 0.08, delay = 0, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  playCard(suit, isSurge = false) {
    const base = { solar: 440, lunar: 523.25, verdant: 392, umbral: 311.13 }[suit] || 440;
    this.tone(base, 0.14, 'triangle', 0.09, 0, base * 1.25);
    if (isSurge) {
      this.tone(base * 1.5, 0.18, 'sine', 0.09, 0.07, base * 2);
      this.tone(base * 2, 0.22, 'sine', 0.07, 0.14);
    }
  }

  hit() {
    this.tone(160, 0.16, 'sawtooth', 0.08, 0, 58);
  }

  ward() {
    this.tone(587.33, 0.16, 'sine', 0.07, 0, 783.99);
  }

  endTurn() {
    this.tone(330, 0.1, 'triangle', 0.06, 0, 261.63);
  }

  win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.28, 'triangle', 0.09, i * 0.1));
  }

  loss() {
    [349.23, 311.13, 277.18, 220].forEach((f, i) => this.tone(f, 0.3, 'sawtooth', 0.07, i * 0.12));
  }
}

export const sound = new SoundEngine();
