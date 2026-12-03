// Optional Web Audio API space sound synthesizer (strictly muted until user toggles ON)
class SpaceSoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientGain = null;
    this.oscA = null;
    this.oscB = null;
  }

  initContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggle() {
    this.initContext();
    if (!this.ctx) return false;

    this.enabled = !this.enabled;
    if (this.enabled) {
      this.startAmbient();
      this.playChime(660, 0.08);
    } else {
      this.stopAmbient();
    }
    return this.enabled;
  }

  startAmbient() {
    if (!this.ctx || this.oscA) return;
    const now = this.ctx.currentTime;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, now);

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.0001, now);
    this.ambientGain.gain.exponentialRampToValueAtTime(0.035, now + 1.2);

    this.oscA = this.ctx.createOscillator();
    this.oscA.type = "sine";
    this.oscA.frequency.setValueAtTime(55, now); // Deep cosmic A1 drone

    this.oscB = this.ctx.createOscillator();
    this.oscB.type = "triangle";
    this.oscB.frequency.setValueAtTime(82.41, now); // Soft fifth harmonic

    this.oscA.connect(filter);
    this.oscB.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.ctx.destination);

    this.oscA.start();
    this.oscB.start();
  }

  stopAmbient() {
    if (!this.ctx || !this.ambientGain) return;
    const now = this.ctx.currentTime;
    this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    const oscA = this.oscA;
    const oscB = this.oscB;
    this.oscA = null;
    this.oscB = null;
    setTimeout(() => {
      try {
        oscA?.stop();
        oscB?.stop();
      } catch {
        // Ignore already stopped oscillators
      }
    }, 380);
  }

  playChime(freq = 520, duration = 0.06) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + duration);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }
}

export const spaceSound = new SpaceSoundEngine();
