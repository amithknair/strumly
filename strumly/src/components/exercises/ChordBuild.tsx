import { useState } from 'react';
import type { Exercise } from '../../lib/types';
import { ChordDiagram } from '../ChordDiagram';
import { CHORDS } from '../../data/chords';
import { RoundHeader } from './common';
import { blip, strumChord } from '../../lib/audio';
import { useStore } from '../../lib/store';

export function ChordBuild({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const chords = exercise.chords ?? ['Em'];
  const [i, setI] = useState(0);
  const [frets, setFrets] = useState<number[]>(() => Array(6).fill(0));
  const [checked, setChecked] = useState<boolean[] | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [total, setTotal] = useState(0);
  const soundOn = useStore((s) => s.soundOn);
  const shape = CHORDS[chords[i]];
  const base = shape.baseFret ?? 1;

  const tap = (s: number, f: number) => {
    if (checked?.every((x) => !x)) return;
    setFrets((prev) => {
      const n = [...prev];
      n[s] = f;
      return n;
    });
    setChecked(null);
  };
  const check = () => {
    const errs = shape.frets.map((f, k) => f !== frets[k]);
    setChecked(errs);
    setAttempts((a) => a + 1);
    const ok = errs.every((e) => !e);
    if (soundOn) {
      if (ok) strumChord(shape); else blip('bad');
    }
    if (ok) {
      const pts = attempts === 0 ? 1 : attempts === 1 ? 0.75 : 0.5;
      setTotal((t) => t + pts);
    }
  };
  const next = () => {
    const finalTotal = total;
    if (i + 1 >= chords.length) onComplete(finalTotal / chords.length);
    else { setI(i + 1); setFrets(Array(6).fill(0)); setChecked(null); setAttempts(0); }
  };
  const reveal = () => { setFrets(shape.frets); setChecked(shape.frets.map(() => false)); setAttempts(3); };
  const solved = checked?.every((e) => !e);

  return (
    <div>
      <RoundHeader round={i} total={chords.length} />
      <div className="h3 text-center">Build <span className="text-brand-orange">{shape.name}</span></div>
      <p className="text-center text-sm text-muted font-semibold mb-3">Tap the fretboard to place dots. Tap above the nut to toggle open (O) / muted (✕).{base > 1 && ` Diagram starts at fret ${base}.`}</p>
      <div className="flex justify-center text-ink">
        <ChordDiagram chord={shape} size={220} showName={false} frets={frets} onTap={tap} highlightErrors={checked ?? undefined} playable={false} />
      </div>
      {checked && (
        <div className={`mt-3 rounded-xl p-3 font-bold text-center animate-pop ${solved ? 'bg-brand-green/15 text-brand-green' : 'bg-brand-red/15 text-brand-red'}`}>
          {solved ? '✓ Perfect shape!' : `✗ ${checked.filter(Boolean).length} string${checked.filter(Boolean).length === 1 ? '' : 's'} wrong – red dots show mistakes.`}
        </div>
      )}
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
