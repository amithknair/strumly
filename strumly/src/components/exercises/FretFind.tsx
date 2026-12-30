import { useMemo, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { Fretboard } from '../Fretboard';
import { noteNameAt, STRING_NAMES } from '../../lib/music';
import { RoundHeader, shuffle } from './common';
import { blip } from '../../lib/audio';
import { useStore } from '../../lib/store';

const ROUNDS = 8;

export function FretFind({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const notes = exercise.notes ?? ['E', 'A', 'D', 'G', 'B'];
  const strings = exercise.strings ?? [1, 2, 3, 4, 5, 6];
  const maxFret = exercise.maxFret ?? 12;
  const soundOn = useStore((s) => s.soundOn);

  const prompts = useMemo(() => {
    const out: { note: string; string: number | null }[] = [];
    const pool = shuffle(notes);
    for (let i = 0; i < ROUNDS; i++) {
      const note = pool[i % pool.length];
      // choose a string on which the note exists within range
      const candidates = strings.filter((s) => Array.from({ length: maxFret + 1 }).some((_, f) => noteNameAt(s, f) === note));
      const string = maxFret === 0 ? null : candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;
      out.push({ note, string });
    }
    return out;
  }, [notes, strings, maxFret]);

  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; s: number; f: number } | null>(null);
  const p = prompts[i];

  const tap = (s: number, f: number) => {
    if (fb) return;
    const ok = noteNameAt(s, f) === p.note && (p.string === null || s === p.string) && (maxFret > 0 || f === 0);
    setFb({ ok, s, f });
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) blip(ok ? 'ok' : 'bad');
    window.setTimeout(() => {
      setFb(null);
      if (i + 1 >= ROUNDS) onComplete((correct + (ok ? 1 : 0)) / ROUNDS);
      else setI(i + 1);
    }, 900);
  };

  const hl = fb ? [{ string: fb.s, fret: fb.f, color: fb.ok ? '#35B779' : '#E75C62', label: noteNameAt(fb.s, fb.f) }] : [];

  return (
    <div>
      <RoundHeader round={i} total={ROUNDS} score={correct} />
      <div className="h3 text-center mb-1">
        Find <span className="text-brand-orange text-2xl">{p.note}</span>
        {p.string !== null && <> on the <span className="text-brand-purple dark:text-brand-yellow">{STRING_NAMES[6 - p.string]} string</span> (string {p.string})</>}
        {maxFret === 0 && <> — tap the open string</>}
      </div>
      <p className="text-center text-sm text-muted font-semibold mb-3">Tap the fretboard.</p>
      <Fretboard from={0} to={Math.max(maxFret, 3)} highlights={hl} onTap={tap} playable={false} compact={maxFret > 7} />
    </div>
  );
}
