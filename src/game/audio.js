class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.lastPlayed = {};
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.34;
    this.masterGain.connect(this.ctx.destination);

    const sr = this.ctx.sampleRate;
    const len = sr * 1.5;
    this.noiseBuffer = this.ctx.createBuffer(1, len, sr);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (this.masterGain) {
      this.masterGain.gain.value = val ? 0.34 : 0;
    }
  }

  canPlay(key, minGapMs = 45) {
    if (!this.enabled) return false;
    this.init();
    if (!this.ctx) return false;
    const now = performance.now();
    if (this.lastPlayed[key] && now - this.lastPlayed[key] < minGapMs) return false;
    this.lastPlayed[key] = now;
    return true;
  }

  playShot(type) {
    const gap = type === 'minigun' ? 42 : type === 'bullet' || type === 'heavy_bullet' ? 62 : 95;
    if (!this.canPlay(`shot_${type}`, gap)) return;
    const t = this.ctx.currentTime;

    if (type === 'bullet') {
      // M4A1 crisp 5.56mm crack
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1750 + Math.random() * 300, t);
      bp.Q.value = 1.6;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
      src.connect(bp).connect(g).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.06);
    } else if (type === 'heavy_bullet') {
      // M2HB .50 cal deep metallic chug
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(48, t + 0.08);
      const og = this.ctx.createGain();
      og.gain.setValueAtTime(0.24, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      osc.connect(og).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.095);

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1150;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.24, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
      src.connect(bp).connect(g).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.08);
    } else if (type === 'minigun') {
      // M134 rapid rotary brrrt buzz
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(115 + Math.random() * 18, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.055);

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1600;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.16, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
      src.connect(bp).connect(ng).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.05);
    } else if (type === 'sniper') {
      // M82A1 .50 BMG supersonic thunder crack
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(210, t);
      osc.frequency.exponentialRampToValueAtTime(38, t + 0.22);
      const og = this.ctx.createGain();
      og.gain.setValueAtTime(0.38, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.connect(og).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.26);

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 950;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.42, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      src.connect(hp).connect(ng).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.17);
    } else if (type === 'howitzer') {
      // M777 155mm artillery cannon boom
      const sub = this.ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(115, t);
      sub.frequency.exponentialRampToValueAtTime(26, t + 0.42);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.55, t);
      sg.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      sub.connect(sg).connect(this.masterGain);
      sub.start(t);
      sub.stop(t + 0.46);

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(620, t);
      lp.frequency.exponentialRampToValueAtTime(90, t + 0.45);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.48, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.46);
      src.connect(lp).connect(ng).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.48);
    } else if (type === 'shotgun') {
      // M1014 12-gauge punchy shotgun blast
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(175, t);
      osc.frequency.exponentialRampToValueAtTime(38, t + 0.14);
      const og = this.ctx.createGain();
      og.gain.setValueAtTime(0.36, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(og).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.17);

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1800;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.32, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
      src.connect(lp).connect(ng).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.14);
    } else if (type === 'flame') {
      // Pressurized napalm flamethrower roar
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(460 + Math.random() * 140, t);
      bp.Q.value = 0.85;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
      src.connect(bp).connect(g).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.2);
    } else if (type === 'javelin') {
      // Javelin soft-launch pop + rocket ignition hiss
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, t);
      osc.frequency.exponentialRampToValueAtTime(70, t + 0.12);
      const og = this.ctx.createGain();
      og.gain.setValueAtTime(0.28, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(og).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.15);

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1100, t);
      bp.frequency.exponentialRampToValueAtTime(340, t + 0.42);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.24, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
      src.connect(bp).connect(ng).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.45);
    } else if (type === 'tank_shell') {
      // M1A2 120mm smoothbore high-velocity tank cannon crack + deep boom
      const sub = this.ctx.createOscillator();
      sub.type = 'sawtooth';
      sub.frequency.setValueAtTime(150, t);
      sub.frequency.exponentialRampToValueAtTime(28, t + 0.34);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.52, t);
      sg.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      sub.connect(sg).connect(this.masterGain);
      sub.start(t);
      sub.stop(t + 0.4);

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1400, t);
      lp.frequency.exponentialRampToValueAtTime(120, t + 0.36);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.46, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      src.connect(lp).connect(ng).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.4);
    } else if (type === 'rocket') {
      // HIMARS rocket ignition whoosh
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(820, t);
      bp.frequency.exponentialRampToValueAtTime(210, t + 0.36);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.28, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      src.connect(bp).connect(g).connect(this.masterGain);
      src.start(t);
      src.stop(t + 0.39);
    }
  }

  playExplosion(big = false) {
    if (!this.canPlay(big ? 'exp_big' : 'exp', big ? 110 : 80)) return;
    const t = this.ctx.currentTime;
    const dur = big ? 0.65 : 0.36;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(big ? 540 : 420, t);
    lp.frequency.exponentialRampToValueAtTime(55, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(big ? 0.55 : 0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(lp).connect(g).connect(this.masterGain);
    src.start(t);
    src.stop(t + dur + 0.02);

    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(big ? 92 : 75, t);
    sub.frequency.exponentialRampToValueAtTime(24, t + dur * 0.8);
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(big ? 0.45 : 0.25, t);
    sg.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.85);
    sub.connect(sg).connect(this.masterGain);
    sub.start(t);
    sub.stop(t + dur);
  }

  playJetFlyby() {
    if (!this.canPlay('jet', 500)) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1600, t);
    bp.frequency.exponentialRampToValueAtTime(260, t + 1.4);
    bp.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.01, t);
    g.gain.linearRampToValueAtTime(0.45, t + 0.35);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.45);
    src.connect(bp).connect(g).connect(this.masterGain);
    src.start(t);
    src.stop(t + 1.5);
  }

  playEmp() {
    if (!this.canPlay('emp', 300)) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, t);
    osc.frequency.exponentialRampToValueAtTime(55, t + 0.75);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.38, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
    osc.connect(g).connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.82);
  }

  playUI(kind = 'click') {
    if (!this.canPlay(`ui_${kind}`, 40)) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    if (kind === 'deploy') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, t);
      osc.frequency.setValueAtTime(390, t + 0.05);
      g.gain.setValueAtTime(0.24, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.17);
    } else if (kind === 'upgrade') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, t);
      osc.frequency.setValueAtTime(587, t + 0.07);
      osc.frequency.setValueAtTime(880, t + 0.14);
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.31);
    } else if (kind === 'alert') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.linearRampToValueAtTime(480, t + 0.2);
      osc.frequency.linearRampToValueAtTime(320, t + 0.4);
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.46);
    } else if (kind === 'error') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(160, t);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.13);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(720, t);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.06);
    }
  }
}

export const sound = new SoundEngine();
