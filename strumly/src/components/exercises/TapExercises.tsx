import { useEffect, useRef, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { Metronome, now, blip } from '../../lib/audio';
import { parseStrum } from '../../lib/music';
import { StrumPattern } from '../StrumPattern';
import { BigButton } from './common';
import { useStore } from '../../lib/store';
import { MicHint, useMicFrames } from './Mic';

// a mic onset is confirmed one analysis frame after the attack, so pull the tap time back a little
const MIC_LATENCY = 0.06;

type Hit = 'perfect' | 'good' | 'miss' | null;

/**
 * Shared tap-timing engine. Schedules `slots` per bar at `bpm` with a 1-bar count-in,
 * records tap deviations and scores them.
 */
function useTapEngine(bpm: number, bars: number, slotsPerBar: number, active: boolean[] /* which slots expect a tap */) {
  const [phase, setPhase] = useState<'idle' | 'countin' | 'playing' | 'done'>('idle');
  const [slot, setSlot] = useState(-1); // current global slot during playing
  const [hits, setHits] = useState<Hit[]>([]);
  const [score, setScore] = useState(0);
  const metro = useRef<Metronome | null>(null);
  const slotTimes = useRef<number[]>([]);
  const hitsRef = useRef<Hit[]>([]);
  const timers = useRef<number[]>([]);
  const soundOn = useStore((s) => s.soundOn);

  const start = () => {
    const m = new Metronome();
    m.bpm = bpm;
    m.beatsPerBar = slotsPerBar === 6 ? 3 : 4;
    m.subdivision = slotsPerBar / m.beatsPerBar; // 2 for eighths
    metro.current = m;
    const slotDur = 60 / bpm / m.subdivision;
    const t0 = now() + 0.1;
    const countInSlots = slotsPerBar;
    const totalSlots = slotsPerBar * bars;
    slotTimes.current = Array.from({ length: totalSlots }, (_, i) => t0 + (countInSlots + i) * slotDur);
    hitsRef.current = Array(totalSlots).fill(null);
    setHits(hitsRef.current);
    setPhase('countin');
    m.start();
    // UI slot cursor
    for (let i = 0; i < countInSlots + totalSlots; i++) {
      const t = (t0 + i * slotDur - now()) * 1000;
      timers.current.push(window.setTimeout(() => {
        if (i < countInSlots) { setSlot(i - countInSlots); }
        else { setPhase('playing'); setSlot(i - countInSlots); }
      }, Math.max(0, t)));
    }
    // finish
    const endT = (slotTimes.current[totalSlots - 1] + slotDur * 0.6 - now()) * 1000;
    timers.current.push(window.setTimeout(() => {
      m.stop();
      // mark misses
      const h = hitsRef.current.map((x, i) => (active[i % slotsPerBar] ? x ?? 'miss' : x));
      hitsRef.current = h;
      setHits(h);
      const expected = h.filter((_, i) => active[i % slotsPerBar]).length;
      const pts = h.reduce((a, x) => a + (x === 'perfect' ? 1 : x === 'good' ? 0.6 : 0), 0);
      setScore(expected ? pts / expected : 1);
      setPhase('done');
    }, endT));
  };

  const tap = (at?: number) => {
    if (phase !== 'playing' && phase !== 'countin') return;
    const t = at ?? now();
    // find nearest expected slot
    let best = -1, bestD = Infinity;
    slotTimes.current.forEach((st, i) => {
      const d = Math.abs(st - t);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best < 0) return;
    const slotDur = 60 / bpm / (slotsPerBar / (slotsPerBar === 6 ? 3 : 4));
    if (!active[best % slotsPerBar]) {
      // tapped a rest slot – penalise nearest active slot lightly if not already hit
      if (soundOn) blip('bad');
      return;
    }
    if (hitsRef.current[best]) return;
    const grade: Hit = bestD < slotDur * 0.18 ? 'perfect' : bestD < slotDur * 0.4 ? 'good' : 'miss';
    hitsRef.current[best] = grade;
    setHits([...hitsRef.current]);
    if (soundOn) blip(grade === 'miss' ? 'bad' : 'tap');
  };

  useEffect(() => () => { metro.current?.stop(); timers.current.forEach(clearTimeout); }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.code === 'Space') { e.preventDefault(); tap(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  return { phase, slot, hits, score, start, tap };
}

/** Strums or taps picked up by the microphone count as taps */
function useMicTaps(eng: { phase: string; tap: (at?: number) => void }) {
  return useMicFrames((f) => { if (f.onset) eng.tap(now() - MIC_LATENCY); }, eng.phase === 'playing' || eng.phase === 'countin');
}

export function StrumTap({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const pattern = exercise.pattern ?? 'D - D U - U D U';
  const slots = parseStrum(pattern);
  const bpm = exercise.bpm ?? 70;
  const bars = exercise.bars ?? 4;
  const eng = useTapEngine(bpm, bars, slots.length, slots.map((s) => s !== '-'));
  const listening = useMicTaps(eng);
  const barHits = eng.phase === 'done' ? undefined : eng.hits.slice(Math.max(0, Math.floor(eng.slot / slots.length)) * slots.length, Math.max(0, Math.floor(eng.slot / slots.length)) * slots.length + slots.length);

  return (
    <div>
      <MicHint text="Strum your guitar on the marked slots; each strum counts as a tap. Headphones keep the metronome out of the mic." />
      <div className="text-center text-sm text-muted font-bold mb-3">{bpm} BPM · {bars} bars · {listening ? 'strum' : 'tap'} on ⬇ and ⬆ only</div>
      <StrumPattern pattern={pattern} active={eng.phase === 'playing' ? eng.slot % slots.length : -1} hits={barHits} />
      <div className="mt-5">
        {eng.phase === 'idle' && <button onClick={eng.start} className="btn-primary w-full h-14 text-lg">▶ Start (1 bar count-in)</button>}
        {(eng.phase === 'countin' || eng.phase === 'playing') && (
          <BigButton onClick={() => eng.tap()}>{eng.phase === 'countin' ? `Get ready… ${Math.max(1, Math.ceil((eng.slot + slots.length + 1) / (slots.length / 4)))}` : listening ? 'STRUM' : 'TAP'}</BigButton>
        )}
        {eng.phase === 'done' && <Result score={eng.score} hits={eng.hits} onDone={() => onComplete(eng.score)} onRetry={eng.start} />}
      </div>
      <p className="text-center text-xs text-muted mt-3 font-semibold">Tip: press the space bar on desktop.</p>
    </div>
  );
}

export function RhythmTap({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const bpm = exercise.bpm ?? 80;
  const bars = exercise.bars ?? 4;
  const eng = useTapEngine(bpm, bars, 4, [true, true, true, true]);
  const listening = useMicTaps(eng);
  const beat = eng.slot % 4;
  return (
    <div>
      <MicHint text="Play a muted strum or a single note on every click. Headphones keep the metronome out of the mic." />
      <div className="text-center text-sm text-muted font-bold mb-3">{bpm} BPM · {bars} bars · {listening ? 'play' : 'tap'} on every click</div>
      <div className="flex justify-center gap-3 mb-5">
        {[0, 1, 2, 3].map((b) => {
          const h = eng.phase === 'playing' ? eng.hits[Math.floor(eng.slot / 4) * 4 + b] : null;
          const col = h === 'perfect' ? 'bg-sys-green' : h === 'good' ? 'bg-sys-yellow' : h === 'miss' ? 'bg-sys-red' : 'bg-fill';
          return <div key={b} className={`w-14 h-14 rounded-[12px] ${col} flex items-center justify-center text-xl font-bold transition-all ${eng.phase === 'playing' && beat === b ? 'ring-4 ring-tint scale-110' : ''}`}>{b + 1}</div>;
        })}
      </div>
      {eng.phase === 'idle' && <button onClick={eng.start} className="btn-primary w-full h-14 text-lg">▶ Start (1 bar count-in)</button>}
      {(eng.phase === 'countin' || eng.phase === 'playing') && <BigButton onClick={() => eng.tap()}>{eng.phase === 'countin' ? 'Get ready…' : listening ? 'PLAY' : 'TAP'}</BigButton>}
      {eng.phase === 'done' && <Result score={eng.score} hits={eng.hits} onDone={() => onComplete(eng.score)} onRetry={eng.start} />}
      <p className="text-center text-xs text-muted mt-3 font-semibold">Tip: press the space bar on desktop.</p>
    </div>
  );
}

function Result({ score, hits, onDone, onRetry }: { score: number; hits: Hit[]; onDone: () => void; onRetry: () => void }) {
  const perfect = hits.filter((h) => h === 'perfect').length;
  const good = hits.filter((h) => h === 'good').length;
  const miss = hits.filter((h) => h === 'miss').length;
  const pct = Math.round(score * 100);
  return (
    <div className="card p-5 text-center animate-pop">
      <div className="text-4xl font-bold" style={{ color: pct >= 80 ? 'rgb(var(--green))' : pct >= 50 ? 'rgb(var(--yellow))' : 'rgb(var(--red))' }}>{pct}%</div>
      <div className="text-footnote font-semibold text-muted mt-1">timing accuracy</div>
      <div className="flex justify-center gap-4 mt-3 text-footnote font-semibold">
        <span className="text-sys-green">● {perfect} perfect</span>
        <span className="text-sys-yellow">● {good} good</span>
        <span className="text-sys-red">● {miss} missed</span>
      </div>
      <div className="flex gap-2 mt-4">
        <button onClick={onRetry} className="btn-ghost flex-1">Try again</button>
        <button onClick={onDone} className="btn-primary flex-1">Continue</button>
      </div>
    </div>
  );
}
