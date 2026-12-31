import { useEffect, useMemo, useRef, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { ChordDiagram } from '../ChordDiagram';
import { Metronome, blip } from '../../lib/audio';
import { useStore } from '../../lib/store';
import { CHORDS } from '../../data/chords';
import { createChordCapture, matchChord } from '../../lib/listen';
import { Heard, MicHint, useMicFrames } from './Mic';

const DURATION = 60;

export function ChordChange({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const chords = exercise.chords ?? ['Em', 'Am'];
  const target = exercise.targetChanges ?? 20;
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [left, setLeft] = useState(DURATION);
  const [count, setCount] = useState(0);
  const [useMetro, setUseMetro] = useState(!!exercise.bpm);
  const [beat, setBeat] = useState(-1);
  const metro = useRef<Metronome | null>(null);
  const timer = useRef<number | null>(null);
  const soundOn = useStore((s) => s.soundOn);
  const [heard, setHeard] = useState<{ text: string; ok: boolean | null } | null>(null);
  const capture = useMemo(() => createChordCapture(280), []);

  const start = () => {
    setCount(0); setLeft(DURATION); setPhase('running');
    if (useMetro) {
      const m = new Metronome();
      m.bpm = exercise.bpm ?? 60;
      m.onBeat = (b) => setBeat(b);
      m.start();
      metro.current = m;
    }
    const t0 = Date.now();
    timer.current = window.setInterval(() => {
      const l = DURATION - Math.floor((Date.now() - t0) / 1000);
      setLeft(Math.max(0, l));
      if (l <= 0) finish();
    }, 200);
  };
  const finish = () => {
    if (timer.current) window.clearInterval(timer.current);
    metro.current?.stop();
    setPhase('done');
  };
  const bump = () => { setCount((c) => c + 1); if (soundOn) blip('tap'); };
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); metro.current?.stop(); }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.code === 'Space' && phase === 'running') { e.preventDefault(); bump(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });
  const score = Math.min(1, count / target);
  const current = chords[count % chords.length];
  const nextChord = chords[(count + 1) % chords.length];
  // microphone: a strum that sounds like the chord you are moving to counts as a clean change
  const listening = useMicFrames((f) => {
    const ch = capture(f);
    if (!ch) return;
    const m = matchChord(ch, chords.map((c) => CHORDS[c]));
    if (!m || m.score < 0.6) return;
    if (m.shape.id === nextChord) { setHeard({ text: `Heard ${m.shape.name}`, ok: true }); bump(); }
    else setHeard({ text: `Heard ${m.shape.name}, waiting for ${CHORDS[nextChord].name}`, ok: false });
  }, phase === 'running');

  return (
    <div>
      <MicHint text="Strum each chord as you land it; the mic counts the change when it hears the right chord." />
      <div className="text-center text-sm text-muted font-bold mb-3">One-minute changes · target {target}</div>
      <div className="flex justify-center items-end gap-4 sm:gap-8 mb-4 text-ink">
        {chords.map((c) => (
          <div key={c} className={`transition-all rounded-[12px] p-2 ${phase === 'running' && c === current ? 'ring-4 ring-tint scale-105 bg-surface' : 'opacity-80'}`}>
            <ChordDiagram chord={c} size={chords.length > 2 ? 100 : 130} />
          </div>
        ))}
      </div>
      {phase === 'idle' && (
        <div className="space-y-3">
          <label className="flex items-center justify-center gap-2 text-footnote font-semibold text-muted"><input type="checkbox" checked={useMetro} onChange={(e) => setUseMetro(e.target.checked)} className="accent-tint w-4 h-4" /> Metronome at {exercise.bpm ?? 60} BPM</label>
          <button onClick={start} className="btn-primary w-full h-14 text-lg">▶ Start 60 seconds</button>
          <p className="text-center text-caption text-muted">Tap the big button (or space bar) every time you land the next chord cleanly.</p>
        </div>
      )}
      {phase === 'running' && (
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="text-3xl font-bold tabular-nums">{left}s</div>
            {useMetro && <div className="flex gap-1">{[0, 1, 2, 3].map((b) => <div key={b} className={`w-3 h-3 rounded-full ${beat === b ? 'bg-tint' : 'bg-line'}`} />)}</div>}
            <div className="text-3xl font-bold tabular-nums text-tint">{count}</div>
          </div>
          <button onPointerDown={(e) => { e.preventDefault(); bump(); }} className="w-full h-40 rounded-[14px] bg-tint text-white active:scale-[0.97] transition select-none touch-none">
            <div className="text-footnote font-semibold opacity-80">now play</div>
            <div className="text-4xl font-bold">{nextChord.replace('sharp', '#')}</div>
            <div className="text-caption font-semibold opacity-80 mt-1">{listening ? 'strum it, or tap when you land it' : 'tap when you land it'}</div>
          </button>
          <Heard text={heard?.text ?? null} ok={heard?.ok} />
          <button onClick={finish} className="btn-ghost w-full mt-3">Stop early</button>
        </div>
      )}
      {phase === 'done' && (
        <div className="card p-5 text-center animate-pop">
          <div className="text-5xl font-bold" style={{ color: score >= 1 ? 'rgb(var(--green))' : score >= 0.6 ? 'rgb(var(--yellow))' : 'rgb(var(--red))' }}>{count}</div>
          <div className="font-bold text-muted">clean changes in 60 seconds · target {target}</div>
          <div className="mt-2 text-sm font-semibold">{score >= 1 ? 'Target smashed! Your changes are getting automatic.' : score >= 0.6 ? 'Solid progress. A few more sessions and you will hit the target.' : 'Keep going – changes are the hardest part of early guitar. Slow and clean beats fast and sloppy.'}</div>
          <div className="flex gap-2 mt-4">
            <button onClick={start} className="btn-ghost flex-1">Again</button>
            <button onClick={() => onComplete(Math.max(0.3, score))} className="btn-primary flex-1">Continue</button>
          </div>
        </div>
      )}
    </div>
  );
}
