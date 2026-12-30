import { useMemo, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { ChordDiagram } from '../ChordDiagram';
import { CHORDS } from '../../data/chords';
import { RoundHeader } from './common';
import { blip, strumChord } from '../../lib/audio';
import { useStore } from '../../lib/store';
import { chordDistance, createChordCapture, matchChord } from '../../lib/listen';
import { Heard, MicHint, useMicFrames } from './Mic';

export function ChordBuild({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const chords = exercise.chords ?? ['Em'];
  const [i, setI] = useState(0);
  const [frets, setFrets] = useState<number[]>(() => Array(6).fill(0));
  const [checked, setChecked] = useState<boolean[] | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [total, setTotal] = useState(0);
  const [heard, setHeard] = useState<{ text: string; ok: boolean | null } | null>(null);
  const soundOn = useStore((s) => s.soundOn);
  const shape = CHORDS[chords[i]];
  const base = shape.baseFret ?? 1;
  const solved = checked?.every((e) => !e);

  const capture = useMemo(() => createChordCapture(), []);
  // chords that share almost every note with the target (Em vs Em7) cannot be told apart by ear, so leave them out
  const candidates = useMemo(() => Object.values(CHORDS).filter((c) => c.id === shape.id || chordDistance(c, shape) >= 2), [shape]);

  const succeed = () => {
    const pts = attempts === 0 ? 1 : attempts === 1 ? 0.75 : 0.5;
    setTotal((t) => t + pts);
    setChecked(shape.frets.map(() => false));
    setAttempts((a) => a + 1);
  };
  const tap = (s: number, f: number) => {
    if (solved) return;
    setFrets((prev) => { const n = [...prev]; n[s] = f; return n; });
    setChecked(null);
  };
  const check = () => {
    const errs = shape.frets.map((f, k) => f !== frets[k]);
    const ok = errs.every((e) => !e);
    if (soundOn) { if (ok) strumChord(shape); else blip('bad'); }
    if (ok) succeed(); else { setChecked(errs); setAttempts((a) => a + 1); }
  };
  const listening = useMicFrames((fr) => {
    if (solved) return;
    const ch = capture(fr);
    if (!ch) return;
    const m = matchChord(ch, candidates);
    if (!m || m.score < 0.6) { setHeard({ text: 'Could not make out a chord. Strum once, cleanly.', ok: null }); return; }
    if (m.shape.id === shape.id && m.score >= 0.7) {
      setFrets(shape.frets);
      setHeard({ text: `Heard ${shape.name}. Nice.`, ok: true });
      if (soundOn) blip('ok');
      succeed();
    } else {
      setHeard({ text: `That sounded like ${m.shape.name}. Try ${shape.name} again.`, ok: false });
    }
  });
  const next = () => {
    if (i + 1 >= chords.length) onComplete(total / chords.length);
    else { setI(i + 1); setFrets(Array(6).fill(0)); setChecked(null); setAttempts(0); setHeard(null); }
  };
  const reveal = () => { setFrets(shape.frets); setChecked(shape.frets.map(() => false)); setAttempts(3); };

  return (
    <div>
      <RoundHeader round={i} total={chords.length} />
      <MicHint text="Strum the chord on your guitar and the mic will check it." />
      <div className="h3 text-center">Build <span className="text-tint">{shape.name}</span></div>
      <p className="text-center text-sm text-muted font-semibold mb-3">{listening ? 'Strum it once, or place the dots and tap Check.' : 'Tap the fretboard to place dots. Tap above the nut to toggle open (O) / muted (✕).'}{base > 1 && ` Diagram starts at fret ${base}.`}</p>
      <div className="flex justify-center text-ink">
        <ChordDiagram chord={shape} size={220} showName={false} frets={frets} onTap={tap} highlightErrors={checked ?? undefined} playable={false} />
      </div>
      {checked && !heard?.ok && (
        <div className={`mt-3 rounded-xl p-3 font-bold text-center animate-pop ${solved ? 'bg-sys-green/15 text-sys-green' : 'bg-sys-red/15 text-sys-red'}`}>
          {solved ? '✓ Perfect shape!' : `✗ ${checked.filter(Boolean).length} string${checked.filter(Boolean).length === 1 ? '' : 's'} wrong – red dots show mistakes.`}
        </div>
      )}
      <Heard text={heard?.text ?? null} ok={heard?.ok} />
      <div className="flex gap-2 mt-4">
        {!solved ? (
          <>
            <button onClick={check} className="btn-primary flex-1">Check</button>
            {attempts >= 2 && <button onClick={reveal} className="btn-ghost">Show me</button>}
          </>
        ) : (
          <button onClick={next} className="btn-primary flex-1">{i + 1 >= chords.length ? 'Finish' : 'Next chord'}</button>
        )}
      </div>
    </div>
  );
}
