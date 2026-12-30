import { useMemo, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { Staff, parseStaff } from '../Staff';
import { Fretboard } from '../Fretboard';
import { noteAt, noteNameAt } from '../../lib/music';
import { OptionGrid, RoundHeader, shuffle } from './common';
import { blip } from '../../lib/audio';
import { useStore } from '../../lib/store';

const ROUNDS = 8;
const ALL_NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

/** Read a note on the staff: name it (default) or tap it on the fretboard. Written pitch = sounding + 12 (guitar convention). */
export function StaffRead({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const mode = exercise.staffMode ?? 'name';
  const keySig = exercise.keySig ?? 0;
  const maxFret = exercise.maxFret ?? 4;
  const soundOn = useStore((s) => s.soundOn);
  const pool = useMemo(() => parseStaff(exercise.notes ?? ['E4', 'G4', 'B4', 'D5', 'F5'], keySig).filter((e) => e.kind === 'note'), [exercise.notes, keySig]);

  const rounds = useMemo(() => {
    const picks = Array.from({ length: ROUNDS }, (_, i) => shuffle(pool)[i % pool.length]);
    return picks.map((note) => {
      const names = Array.from(new Set(pool.map((p) => p.label!)));
      const base = names.length >= 4 ? names : Array.from(new Set([...names, ...ALL_NAMES]));
      const options = shuffle([note.label!, ...shuffle(base.filter((n) => n !== note.label)).slice(0, 3)]);
      return { note, options, answer: options.indexOf(note.label!) };
    });
  }, [pool]);

  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [fb, setFb] = useState<{ ok: boolean; s: number; f: number } | null>(null);
  const r = rounds[i];

  const advance = (ok: boolean) => {
    if (soundOn) blip(ok ? 'ok' : 'bad');
    if (ok) setCorrect((c) => c + 1);
    window.setTimeout(() => {
      setPicked(null); setFb(null);
      if (i + 1 >= ROUNDS) onComplete((correct + (ok ? 1 : 0)) / ROUNDS); else setI(i + 1);
    }, 900);
  };
  const pick = (k: number) => { if (picked !== null) return; setPicked(k); advance(k === r.answer); };
  const tap = (s: number, f: number) => {
    if (fb) return;
    const ok = noteAt(s, f) + 12 === r.note.midi;
    setFb({ ok, s, f });
    advance(ok);
  };
  const hl = fb ? [{ string: fb.s, fret: fb.f, color: fb.ok ? 'rgb(var(--green))' : 'rgb(var(--red))', label: noteNameAt(fb.s, fb.f) }] : [];

  return (
    <div>
      <RoundHeader round={i} total={ROUNDS} score={correct} />
      <Staff key={i} notes={[r.note.raw]} keySig={keySig} playable={mode === 'name'} className="mb-3" />
      {mode === 'name' ? (
        <>
          <p className="text-center text-subhead text-muted mb-3">Which note is this?</p>
          <OptionGrid options={r.options} onPick={pick} picked={picked} answer={r.answer} />
        </>
      ) : (
        <>
          <p className="text-center text-subhead text-muted mb-3">Tap where you would play it{fb ? `: ${fb.ok ? 'correct' : `that is ${noteNameAt(fb.s, fb.f)}`}` : ''}.</p>
          <Fretboard from={0} to={Math.max(maxFret, 3)} highlights={hl} onTap={tap} playable={false} compact={maxFret > 7} />
        </>
      )}
    </div>
  );
}
