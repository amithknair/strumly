import { midiToFreq, noteAt } from './music';
import type { ChordShape } from '../data/chords';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;

export function getCtx(): AudioContext {
  if (!ctx) {
    ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.6;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function out(): GainNode {
  getCtx();
  return master!;
}

/** Karplus-Strong-ish plucked string using filtered noise burst + resonant body. */
export function pluck(midi: number, when = 0, duration = 1.6, velocity = 0.8) {
  const ac = getCtx();
  const t0 = ac.currentTime + when;
  const freq = midiToFreq(midi);

  // Delay-line string
  const sampleRate = ac.sampleRate;
  const period = Math.round(sampleRate / freq);
  const len = Math.ceil(sampleRate * duration);
  const buf = ac.createBuffer(1, len, sampleRate);
  const data = buf.getChannelData(0);
  const ring = new Float32Array(period);
  for (let i = 0; i < period; i++) ring[i] = Math.random() * 2 - 1;
  let idx = 0;
  const damp = 0.996 - Math.min(0.01, (freq / 1000) * 0.004);
  for (let i = 0; i < len; i++) {
    const cur = ring[idx];
    const next = ring[(idx + 1) % period];
    const v = (cur + next) * 0.5 * damp;
    ring[idx] = v;
    data[i] = cur;
    idx = (idx + 1) % period;
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  const g = ac.createGain();
  g.gain.setValueAtTime(velocity, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  const lp = ac.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = Math.min(6000, 1500 + freq * 4);
  src.connect(lp).connect(g).connect(out());
  src.start(t0);
  src.stop(t0 + duration + 0.05);
}

/** Strum a chord shape. frets: 6 values low E → high e, -1 = muted */
export function strumChord(shape: ChordShape, direction: 'D' | 'U' = 'D', when = 0, velocity = 0.75) {
  const order = direction === 'D' ? [6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6];
  let i = 0;
  for (const s of order) {
    const fret = shape.frets[6 - s];
    if (fret < 0) continue;
    pluck(noteAt(s, fret), when + i * 0.03, 1.8, velocity);
    i++;
  }
}

/** Play a single fretted note */
export function playNote(stringNumber: number, fret: number, when = 0) {
  pluck(noteAt(stringNumber, fret), when, 1.4, 0.85);
}

export function playMidi(midi: number, when = 0, dur = 1.2) {
  pluck(midi, when, dur, 0.85);
}

/** Metronome click. accent = downbeat */
export function click(when = 0, accent = false) {
  const ac = getCtx();
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = 'square';
  osc.frequency.value = accent ? 1600 : 1000;
  g.gain.setValueAtTime(accent ? 0.5 : 0.3, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.06);
  osc.connect(g).connect(out());
  osc.start(t0);
  osc.stop(t0 + 0.08);
}

/** Short UI blip for success / failure */
export function blip(kind: 'ok' | 'bad' | 'tap' = 'ok') {
  const ac = getCtx();
  const t0 = ac.currentTime;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = 'sine';
  if (kind === 'ok') {
    osc.frequency.setValueAtTime(660, t0);
    osc.frequency.exponentialRampToValueAtTime(990, t0 + 0.12);
  } else if (kind === 'bad') {
    osc.frequency.setValueAtTime(220, t0);
    osc.frequency.exponentialRampToValueAtTime(140, t0 + 0.2);
  } else {
    osc.frequency.setValueAtTime(880, t0);
  }
  g.gain.setValueAtTime(0.25, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + (kind === 'tap' ? 0.05 : 0.25));
  osc.connect(g).connect(out());
  osc.start(t0);
  osc.stop(t0 + 0.3);
}

export function now() {
  return getCtx().currentTime;
}

/**
 * Metronome scheduler using look-ahead timing.
 */
export class Metronome {
  bpm = 80;
  beatsPerBar = 4;
  subdivision = 1; // 1 = quarter, 2 = eighths
  private timer: number | null = null;
  private nextTime = 0;
  private beat = 0;
  onBeat?: (beat: number, sub: number, time: number) => void;

  get running() {
    return this.timer !== null;
  }

  start() {
    const ac = getCtx();
    this.nextTime = ac.currentTime + 0.1;
    this.beat = 0;
    const tick = () => {
      const ac2 = getCtx();
      while (this.nextTime < ac2.currentTime + 0.15) {
        const sub = this.beat % this.subdivision;
        const beatIdx = Math.floor(this.beat / this.subdivision) % this.beatsPerBar;
        if (sub === 0) click(this.nextTime - ac2.currentTime, beatIdx === 0);
        else {
          // soft subdivision tick
          const t = this.nextTime - ac2.currentTime;
          const osc = ac2.createOscillator();
          const g = ac2.createGain();
          osc.frequency.value = 700;
          g.gain.setValueAtTime(0.1, ac2.currentTime + t);
          g.gain.exponentialRampToValueAtTime(0.001, ac2.currentTime + t + 0.03);
          osc.connect(g).connect(out());
          osc.start(ac2.currentTime + t);
          osc.stop(ac2.currentTime + t + 0.05);
        }
        const fireAt = this.nextTime;
        const b = beatIdx, s = sub;
        const delay = Math.max(0, (fireAt - ac2.currentTime) * 1000);
        window.setTimeout(() => this.onBeat?.(b, s, fireAt), delay);
        this.nextTime += 60 / this.bpm / this.subdivision;
        this.beat++;
      }
    };
    tick();
    this.timer = window.setInterval(tick, 50);
  }
  stop() {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
  }
}
