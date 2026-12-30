import { useMemo, useRef, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { Fretboard } from '../Fretboard';
import { midiToName, noteNameAt, STRING_NAMES } from '../../lib/music';
import { RoundHeader, shuffle } from './common';
import { blip } from '../../lib/audio';
import { useStore } from '../../lib/store';
import { createNoteDetector } from '../../lib/listen';
import { Heard, MicHint, useMicFrames } from './Mic';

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
      const candidates = strings.filter((s) => Array.from({ length: maxFret + 1 }).some((_, f) => noteNameAt(s, f) === note));
      const string = maxFret === 0 ? null : candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;
      out.push({ note, string });
    }
    return out;
  }, [notes, strings, maxFret]);

  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; s: number; f: number } | null>(null);
  const [heard, setHeard] = useState<{ text: string; ok: boolean } | null>(null);
  const lock = useRef(false);
  const detect = useMemo(() => createNoteDetector(), []);
  const p = prompts[i];

  const resolve = (ok: boolean) => {
    lock.current = true;
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) blip(ok ? 'ok' : 'bad');
    window.setTimeout(() => {
      setFb(null); setHeard(null); lock.current = false;
      if (i + 1 >= ROUNDS) onComplete((correct + (ok ? 1 : 0)) / ROUNDS);
      else setI(i + 1);
    }, 900);
  };
  const tap = (s: number, f: number) => {
    if (lock.current) return;
    const ok = noteNameAt(s, f) === p.note && (p.string === null || s === p.string) && (maxFret > 0 || f === 0);
    setFb({ ok, s, f });
    resolve(ok);
  };
  // microphone: play the note instead of tapping (the string cannot be heard, so any string counts)
  const listening = useMicFrames((fr) => {
    if (lock.current) return;
    const m = detect(fr);
    if (m === null) return;
    const name = midiToName(m, false);
    const ok = name === p.note;
    setHeard({ text: ok ? `Heard ${midiToName(m)}` : `Heard ${midiToName(m)}, not ${p.note}`, ok });
    resolve(ok);
  });

  const hl = fb ? [{ string: fb.s, fret: fb.f, color: fb.ok ? 'rgb(var(--green))' : 'rgb(var(--red))', label: noteNameAt(fb.s, fb.f) }] : [];

  return (
    <div>
      <RoundHeader round={i} total={ROUNDS} score={correct} />
      <MicHint text="Play the note on your guitar, or tap it on the diagram." />
      <div className="h3 text-center mb-1">
        Find <span className="text-tint text-2xl">{p.note}</span>
        {p.string !== null && !listening && <> on the <span className="text-tint">{STRING_NAMES[6 - p.string]} string</span> (string {p.string})</>}
        {p.string !== null && listening && <> <span className="text-muted">(any string)</span></>}
        {maxFret === 0 && <> — tap the open string</>}
      </div>
      <p className="text-center text-sm text-muted font-semibold mb-3">{listening ? 'Listening…' : 'Tap the fretboard.'}</p>
      <Fretboard from={0} to={Math.max(maxFret, 3)} highlights={hl} onTap={tap} playable={false} compact={maxFret > 7} />
      <Heard text={heard?.text ?? null} ok={heard?.ok} />
    </div>
  );
}
