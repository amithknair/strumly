/**
 * Microphone listener shared by every exercise.
 * Produces ~25 frames/s with loudness, detected pitch (autocorrelation), a 12-bin chroma
 * vector and an onset flag. Everything runs locally in the browser; nothing is recorded.
 */
import { NOTE_NAMES, noteAt } from './music';
import type { ChordShape } from '../data/chords';

export interface Frame {
  t: number;              // performance.now() / 1000 at analysis time
  rms: number;            // loudness 0..1
  midi: number | null;    // detected sounding pitch (fractional), null if unclear
  clarity: number;        // 0..1 confidence of the pitch estimate
  chroma: Float32Array;   // 12 pitch classes, max-normalised
  onset: boolean;         // a new attack started in this frame
}
export type ListenStatus = 'idle' | 'starting' | 'listening' | 'denied' | 'unsupported' | 'error';
type Sub = (f: Frame) => void;

const FRAME_MS = 40;

class Listener {
  status: ListenStatus = 'idle';
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private timer = 0;
  private startToken = 0;
  private subs = new Set<Sub>();
  private statusSubs = new Set<(s: ListenStatus) => void>();
  private timeBuf = new Float32Array(2048);
  private freqBuf = new Float32Array(1024);
  private avgRms = 0;
  private prevRms = 0;
  private pendingOnset: { t: number; rms: number } | null = null;
  private lastOnsetT = -1;
  latest: Frame | null = null;

  onStatus(cb: (s: ListenStatus) => void) { this.statusSubs.add(cb); return () => { this.statusSubs.delete(cb); }; }
  private setStatus(s: ListenStatus) { this.status = s; this.statusSubs.forEach((cb) => cb(s)); }

  subscribe(cb: Sub) { this.subs.add(cb); return () => { this.subs.delete(cb); }; }

  async start(): Promise<ListenStatus> {
    if (this.status === 'listening' || this.status === 'starting') return this.status;
    if (!navigator.mediaDevices?.getUserMedia) { this.setStatus('unsupported'); return this.status; }
    this.setStatus('starting');
    const token = ++this.startToken;
    try {
      // fail fast when the site is already blocked, and do not hang forever if the prompt never settles
      try {
        const perm = await navigator.permissions?.query({ name: 'microphone' as PermissionName });
        if (perm?.state === 'denied') { this.setStatus('denied'); return this.status; }
      } catch { /* Permissions API unavailable: fall through to the prompt */ }
      const stream = await Promise.race([
        navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } }),
        new Promise<MediaStream>((_, reject) => window.setTimeout(() => reject(new Error('timeout')), 12000)),
      ]);
      if (token !== this.startToken || (this.status as ListenStatus) !== 'starting') { stream.getTracks().forEach((t) => t.stop()); return this.status; }
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.2;
      ctx.createMediaStreamSource(stream).connect(analyser);
      this.stream = stream; this.ctx = ctx; this.analyser = analyser;
      this.freqBuf = new Float32Array(analyser.frequencyBinCount);
      this.avgRms = 0; this.prevRms = 0; this.pendingOnset = null; this.lastOnsetT = -1;
      this.timer = window.setInterval(() => this.tick(), FRAME_MS);
      this.setStatus('listening');
    } catch (e) {
      // only a refused permission is "blocked"; a busy or missing device is a different problem
      const name = (e as { name?: string } | null)?.name ?? '';
      this.setStatus(name === 'NotAllowedError' || name === 'SecurityError' || name === 'PermissionDeniedError' ? 'denied' : 'error');
    }
    return this.status;
  }

  stop() {
    this.startToken++;
    window.clearInterval(this.timer);
    this.stream?.getTracks().forEach((t) => t.stop());
    this.ctx?.close().catch(() => {});
    this.stream = null; this.ctx = null; this.analyser = null; this.latest = null;
    if (this.status !== 'denied' && this.status !== 'unsupported') this.setStatus('idle');
  }

  private tick() {
    const an = this.analyser, ctx = this.ctx;
    if (!an || !ctx) return;
    an.getFloatTimeDomainData(this.timeBuf);
    an.getFloatFrequencyData(this.freqBuf);
    const t = performance.now() / 1000;
    let sum = 0;
    for (let i = 0; i < this.timeBuf.length; i++) sum += this.timeBuf[i] * this.timeBuf[i];
    const rms = Math.sqrt(sum / this.timeBuf.length);

    // onset: a sharp rise above the running average, confirmed by the next frame still being loud
    let onset = false;
    if (this.pendingOnset) {
      if (rms > this.pendingOnset.rms * 0.45 && t - this.lastOnsetT > 0.12) { onset = true; this.lastOnsetT = this.pendingOnset.t; }
      this.pendingOnset = null;
    } else if (rms > Math.max(this.avgRms * 2.2, 0.02) && rms > this.prevRms * 1.6 && t - this.lastOnsetT > 0.12) {
      this.pendingOnset = { t, rms };
    }
    this.avgRms = this.avgRms * 0.9 + rms * 0.1;
    this.prevRms = rms;

    const { midi, clarity } = rms > 0.008 ? detectPitch(this.timeBuf, ctx.sampleRate) : { midi: null, clarity: 0 };
    const chroma = computeChroma(this.freqBuf, ctx.sampleRate, an.fftSize);
    const frame: Frame = { t, rms, midi, clarity, chroma, onset };
    this.latest = frame;
    this.subs.forEach((cb) => cb(frame));
  }
}

export const listener = new Listener();

/** Autocorrelation (ACF2+) pitch detection → fractional midi + clarity */
export function detectPitch(buf: Float32Array, sampleRate: number): { midi: number | null; clarity: number } {
  const SIZE = buf.length;
  let r1 = 0, r2 = SIZE - 1;
  const thres = 0.2;
  for (let i = 0; i < SIZE / 2; i++) if (Math.abs(buf[i]) < thres) { r1 = i; break; }
  for (let i = 1; i < SIZE / 2; i++) if (Math.abs(buf[SIZE - i]) < thres) { r2 = SIZE - i; break; }
  const b = buf.subarray(r1, r2);
  const N = b.length;
  if (N < 256) return { midi: null, clarity: 0 };
  const c = new Float32Array(N);
  for (let i = 0; i < N; i++) { let s = 0; for (let j = 0; j < N - i; j++) s += b[j] * b[j + i]; c[i] = s; }
  let d = 0;
  while (d < N - 1 && c[d] > c[d + 1]) d++;
  let maxval = -1, maxpos = -1;
  for (let i = d; i < N; i++) if (c[i] > maxval) { maxval = c[i]; maxpos = i; }
  if (maxpos <= 0 || c[0] <= 0) return { midi: null, clarity: 0 };
  let T0 = maxpos;
  const x1 = c[T0 - 1], x2 = c[T0], x3 = c[T0 + 1] ?? x2;
  const a = (x1 + x3 - 2 * x2) / 2, bb = (x3 - x1) / 2;
  if (a) T0 = T0 - bb / (2 * a);
  const f = sampleRate / T0;
  const clarity = Math.max(0, Math.min(1, maxval / c[0]));
  if (f < 60 || f > 1400) return { midi: null, clarity: 0 };
  return { midi: 69 + 12 * Math.log2(f / 440), clarity };
}

function computeChroma(db: Float32Array, sampleRate: number, fftSize: number): Float32Array {
  const chroma = new Float32Array(12);
  const binHz = sampleRate / fftSize;
  for (let i = 1; i < db.length; i++) {
    const f = i * binHz;
    if (f < 70 || f > 2000) continue;
    const mag = Math.pow(10, db[i] / 20);
    const midi = 69 + 12 * Math.log2(f / 440);
    const pc = ((Math.round(midi) % 12) + 12) % 12;
    chroma[pc] += mag * mag;
  }
  // remove the noise floor and normalise
  let max = 0, mean = 0;
  for (let i = 0; i < 12; i++) mean += chroma[i] / 12;
  for (let i = 0; i < 12; i++) { chroma[i] = Math.max(0, chroma[i] - mean * 0.5); if (chroma[i] > max) max = chroma[i]; }
  if (max > 0) for (let i = 0; i < 12; i++) chroma[i] /= max;
  return chroma;
}

// ---------- helpers used by exercises ----------

export function pitchClasses(shape: ChordShape): Set<number> {
  const s = new Set<number>();
  shape.frets.forEach((f, idx) => { if (f >= 0) s.add(noteAt(6 - idx, f + (shape.baseFret && shape.baseFret > 1 && f > 0 ? shape.baseFret - 1 : 0)) % 12); });
  return s;
}

function template(pcs: Set<number>, root?: number): Float32Array {
  const t = new Float32Array(12);
  pcs.forEach((p) => { t[p] = 1; });
  if (root !== undefined) t[root] = 1.2;
  return t;
}

export function cosine(a: Float32Array, b: Float32Array) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < 12; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
}

/** How many pitch classes differ between two shapes (0 = same notes) */
export function chordDistance(a: ChordShape, b: ChordShape) {
  const pa = pitchClasses(a), pb = pitchClasses(b);
  let d = 0;
  pa.forEach((p) => { if (!pb.has(p)) d++; });
  pb.forEach((p) => { if (!pa.has(p)) d++; });
  return d;
}

/** Best-matching chord among candidates for a chroma vector */
export function matchChord(chroma: Float32Array, candidates: ChordShape[]): { shape: ChordShape; score: number; margin: number } | null {
  if (!candidates.length) return null;
  const scored = candidates.map((shape) => {
    const pcs = pitchClasses(shape);
    const root = shape.frets.findIndex((f) => f >= 0);
    return { shape, score: cosine(chroma, template(pcs, root >= 0 ? noteAt(6 - root, shape.frets[root]) % 12 : undefined)) };
  }).sort((a, b) => b.score - a.score);
  return { shape: scored[0].shape, score: scored[0].score, margin: scored[0].score - (scored[1]?.score ?? 0) };
}

/** Major or minor triad detection over all 12 roots */
export function detectQuality(chroma: Float32Array): { root: number; minor: boolean; score: number } {
  let best = { root: 0, minor: false, score: -1 };
  for (let r = 0; r < 12; r++) {
    for (const minor of [false, true]) {
      const t = new Float32Array(12);
      t[r] = 1.2; t[(r + (minor ? 3 : 4)) % 12] = 1; t[(r + 7) % 12] = 1;
      const s = cosine(chroma, t);
      if (s > best.score) best = { root: r, minor, score: s };
    }
  }
  return best;
}

export function pcName(pc: number) { return NOTE_NAMES[((pc % 12) + 12) % 12]; }

/**
 * Confirms a note once the pitch has been stable for a few frames, then stays quiet until a
 * new attack or a different pitch appears. Returns the rounded midi number when a note is confirmed.
 */
export function createNoteDetector(opts: { holdFrames?: number; minClarity?: number } = {}) {
  const hold = opts.holdFrames ?? 3;
  const minClarity = opts.minClarity ?? 0.6;
  let run = 0, last: number | null = null, reported: number | null = null, armed = true;
  return (f: Frame): number | null => {
    if (f.onset) armed = true;
    if (f.midi === null || f.clarity < minClarity || f.rms < 0.012) { run = 0; last = null; if (f.rms < 0.006) { reported = null; armed = true; } return null; }
    const m = Math.round(f.midi);
    if (last !== null && Math.abs(f.midi - last) < 0.6) run++; else run = 1;
    last = f.midi;
    if (run >= hold && (armed || m !== reported)) { reported = m; armed = false; return m; }
    return null;
  };
}

/** Collects chroma for a short window after each attack and returns the averaged vector once. */
export function createChordCapture(windowMs = 320) {
  let collecting = false, until = 0, acc = new Float32Array(12), n = 0;
  return (f: Frame): Float32Array | null => {
    if (f.onset) { collecting = true; until = f.t + windowMs / 1000; acc = new Float32Array(12); n = 0; return null; }
    if (!collecting) return null;
    if (f.t <= until) { for (let i = 0; i < 12; i++) acc[i] += f.chroma[i]; n++; return null; }
    collecting = false;
    if (!n) return null;
    for (let i = 0; i < 12; i++) acc[i] /= n;
    return acc;
  };
}
