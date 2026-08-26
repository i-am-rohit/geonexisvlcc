/* Geonexis AudioManager — soft looping background music only. No narration. */

const AudioManager = {
  bg: null,
  muted: false,
  ready: false,
  master: 0.55,
  targetVol: 0.28,
  inventory: { background: false },
  ctx: null,
  _pad: null,

  async init() {
    try {
      const res = await fetch("/api/assets");
      if (res.ok) this.inventory = await res.json();
    } catch { /* optional */ }

    const src = this.inventory.background
      ? "/audio/background.mp3"
      : "/audio/background.mp3";
    this.bg = new Audio(src);
    this.bg.loop = true;
    this.bg.preload = "auto";
    this.bg.volume = 0;
    this.bg.addEventListener("error", () => {
      this.ready = false;
      this._usePad = true;
    }, { once: true });
    this.ready = true;
  },

  _ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx;
  },

  _startPad() {
    const ctx = this._ensureCtx();
    if (!ctx || this._pad) return;
    const master = ctx.createGain();
    master.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 920;
    filter.Q.value = 0.7;
    filter.connect(master).connect(ctx.destination);

    const freqs = [65.4, 98.0, 155.6, 196.0];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i < 2 ? "sine" : "triangle";
      osc.frequency.value = f;
      g.gain.value = 0.045 - i * 0.006;
      osc.connect(g).connect(filter);
      osc.start();
    });
    this._pad = master;
    const now = ctx.currentTime;
    master.gain.linearRampToValueAtTime(0.22 * this.master, now + 2.4);
  },

  playBg() {
    if (this.muted) return;
    this._ensureCtx();
    if (this.ready && this.bg) {
      this.bg.play()
        .then(() => this.fadeTo(this.targetVol * this.master, 2.2))
        .catch(() => this._startPad());
      return;
    }
    this._startPad();
  },

  fadeTo(vol, dur = 0.8) {
    const v = Math.max(0, Math.min(1, vol));
    if (this.ready && this.bg) {
      if (typeof gsap !== "undefined") gsap.to(this.bg, { volume: v, duration: dur, ease: "sine.inOut" });
      else this.bg.volume = v;
    }
    if (this._pad && this.ctx) {
      this._pad.gain.linearRampToValueAtTime(v * 0.8, this.ctx.currentTime + dur);
    }
  },

  setIntensity() {
    /* music bed stays even — no scene jumps */
    if (!this.muted) this.fadeTo(this.targetVol * this.master, 1.2);
  },

  duck() {},
  restore() {
    if (!this.muted) this.fadeTo(this.targetVol * this.master, 0.6);
  },

  setMaster(v) {
    this.master = v;
    if (!this.muted) this.fadeTo(this.targetVol * this.master, 0.25);
  },

  toggleMute() {
    this.muted = !this.muted;
    if (this.bg) this.bg.muted = this.muted;
    if (this._pad && this.ctx) {
      this._pad.gain.linearRampToValueAtTime(this.muted ? 0 : this.targetVol * this.master, this.ctx.currentTime + 0.3);
    }
    if (this.muted && this.bg) this.bg.volume = 0;
    else if (!this.muted) this.fadeTo(this.targetVol * this.master, 0.5);
    return this.muted;
  },

  sfx() { /* music only */ },
  narrate() {},
  stopNarration() {},
};
