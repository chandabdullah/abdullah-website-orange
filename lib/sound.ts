/**
 * Small sound engine. Every effect is synthesised with Web Audio (no files),
 * except the pop-up clip, which is decoded once and looped while the pop-up is open.
 */
export type SoundName = 'ping' | 'pop' | 'tick' | 'coin' | 'boing' | 'whoosh' | 'sting' | 'tada';

type ToneOpts = { type?: OscillatorType; f0: number; f1?: number; t?: number; dur?: number; vol?: number; filter?: number };

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private popupBuf: AudioBuffer | null = null;
  private popupSrc: AudioBufferSourceNode | null = null;
  private popupEl: HTMLAudioElement | null = null;
  private loading = false;


  constructor(private popupUrl: string) {}

  private ac(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!C) return null;
      this.ctx = new C();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  private tone(c: AudioContext, { type = 'sine', f0, f1, t = 0, dur = 0.2, vol = 0.08, filter }: ToneOpts) {
    const o = c.createOscillator();
    const g = c.createGain();
    const now = c.currentTime + t;
    o.type = type;
    o.frequency.setValueAtTime(f0, now);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, now + dur * 0.6);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    let node: AudioNode = o;
    if (filter) {
      const fl = c.createBiquadFilter();
      fl.type = 'lowpass';
      fl.frequency.value = filter;
      o.connect(fl);
      node = fl;
    }
    node.connect(g);
    g.connect(c.destination);
    o.start(now);
    o.stop(now + dur + 0.05);
  }

  play(name: SoundName) {
    const c = this.ac();
    if (!c) return;
    switch (name) {
      case 'ping': this.tone(c, { f0: 880, f1: 1320, dur: 0.3, vol: 0.07 }); break;
      case 'pop': this.tone(c, { f0: 620, f1: 180, dur: 0.14, vol: 0.09 }); break;
      case 'tick': this.tone(c, { type: 'triangle', f0: 1400, dur: 0.05, vol: 0.04 }); break;
      case 'boing': this.tone(c, { type: 'triangle', f0: 160, f1: 520, dur: 0.35, vol: 0.12 }); break;
      case 'coin':
        this.tone(c, { type: 'square', f0: 988, dur: 0.09, vol: 0.035 });
        this.tone(c, { type: 'square', f0: 1319, t: 0.08, dur: 0.3, vol: 0.035 });
        break;
      case 'tada':
        [72, 76, 79, 84].forEach((m, i) => this.tone(c, { type: 'triangle', f0: midi(m), t: i * 0.08, dur: 0.5, vol: 0.06 }));
        break;
      case 'whoosh': {
        const len = 0.4;
        const buf = c.createBuffer(1, c.sampleRate * len, c.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
        const s = c.createBufferSource();
        const bp = c.createBiquadFilter();
        const g = c.createGain();
        const n = c.currentTime;
        bp.type = 'bandpass';
        bp.Q.value = 1.2;
        bp.frequency.setValueAtTime(300, n);
        bp.frequency.exponentialRampToValueAtTime(3200, n + len);
        g.gain.setValueAtTime(0.12, n);
        g.gain.exponentialRampToValueAtTime(0.0001, n + len);
        s.buffer = buf;
        s.connect(bp);
        bp.connect(g);
        g.connect(c.destination);
        s.start(n);
        break;
      }
      case 'sting': {
        const stab = (notes: number[], t: number, dur: number, vol = 0.045) =>
          notes.forEach((m) => {
            this.tone(c, { type: 'sawtooth', f0: midi(m), t, dur, vol, filter: 2400 });
            this.tone(c, { type: 'square', f0: midi(m - 12), t, dur, vol: vol * 0.5, filter: 900 });
          });
        stab([55, 62, 67], 0, 0.22);
        stab([55, 62, 67], 0.26, 0.22);
        [67, 70, 72, 74].forEach((m, i) => this.tone(c, { type: 'sawtooth', f0: midi(m), t: 0.56 + i * 0.09, dur: 0.14, vol: 0.04, filter: 3000 }));
        stab([60, 67, 72, 76], 0.96, 1.1, 0.05);
        this.tone(c, { type: 'triangle', f0: midi(36), t: 0.96, dur: 1.1, vol: 0.12 });
        break;
      }
    }
  }

  /** Decode the pop-up clip ahead of time (safe to call more than once). */
  loadPopup() {
    const c = this.ac();
    if (!c || this.popupBuf || this.loading) return;
    this.loading = true;
    fetch(this.popupUrl)
      .then((r) => {
        if (!r.ok) throw new Error('missing');
        return r.arrayBuffer();
      })
      .then((ab) => new Promise<AudioBuffer>((res, rej) => c.decodeAudioData(ab, res, rej)))
      .then((buf) => (this.popupBuf = buf))
      .catch(() => undefined)
      .finally(() => (this.loading = false));
  }

  /** Loops the clip until stopPopup(). Falls back to <audio>, then to the built-in sting. */
  playPopup() {
    this.stopPopup();
    const c = this.ac();
    if (c && this.popupBuf) {
      const src = c.createBufferSource();
      const g = c.createGain();
      g.gain.value = 0.8;
      src.buffer = this.popupBuf;
      src.loop = true;
      src.connect(g);
      g.connect(c.destination);
      src.start();
      this.popupSrc = src;
      return;
    }
    try {
      this.popupEl = this.popupEl || new Audio(this.popupUrl);
      this.popupEl.loop = true;
      this.popupEl.currentTime = 0;
      this.popupEl.volume = 0.8;
      this.popupEl.play().catch(() => this.play('sting'));
    } catch {
      this.play('sting');
    }
    this.loadPopup();
  }

  stopPopup() {
    if (this.popupSrc) {
      try { this.popupSrc.stop(); } catch { /* already stopped */ }
      this.popupSrc = null;
    }
    if (this.popupEl) this.popupEl.pause();
  }
}
