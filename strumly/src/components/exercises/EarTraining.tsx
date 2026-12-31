import { useMemo, useRef, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { INTERVALS } from '../../lib/music';
import { playMidi, blip } from '../../lib/audio';
import { Feedback, OptionGrid, RoundHeader, shuffle } from './common';
import { useStore } from '../../lib/store';
import { createChordCapture, createNoteDetector, detectQuality, pcName } from '../../lib/listen';
import { Heard, MicHint, useMicFrames } from './Mic';
import { midiToName } from '../../lib/music';

const ROUNDS = 6;

export function EarInterval({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const ids = exercise.intervals ?? ['M2', 'M3', 'P4', 'P5', 'P8'];
  const rounds = useMemo(() => Array.from({ length: ROUNDS }, () => ({ id: ids[Math.floor(Math.random() * ids.length)], root: 52 + Math.floor(Math.random() * 12) })), [ids]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [played, setPlayed] = useState(false);
  const soundOn = useStore((s) => s.soundOn);
  const r = rounds[i];
  const options = useMemo(() => shuffle(ids).slice(0, Math.min(4, ids.length)).includes(r.id) ? shuffle(ids).slice(0, Math.min(4, ids.length)) : shuffle([r.id, ...shuffle(ids.filter((x) => x !== r.id)).slice(0, 3)]), [r, ids]);
  const answer = options.indexOf(r.id);
  const [heard, setHeard] = useState<{ text: string; ok: boolean | null } | null>(null);
  const seq = useRef<number[]>([]);
  const detect = useMemo(() => createNoteDetector(), []);

  const play = () => {
    playMidi(r.root, 0, 1);
    playMidi(r.root + INTERVALS[r.id].semitones, 0.8, 1.2);
    setPlayed(true);
  };
  const pick = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    const ok = k === answer;
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) window.setTimeout(() => blip(ok ? 'ok' : 'bad'), 100);
  };
  // microphone: play the two notes back on the guitar; the distance between them is the answer
  const listening = useMicFrames((f) => {
    if (!played || picked !== null) return;
    const m = detect(f);
    if (m === null) return;
    seq.current.push(m);
    if (seq.current.length < 2) { setHeard({ text: `Heard ${midiToName(m)}. Now the second note.`, ok: null }); return; }
    const [a, b] = seq.current;
    seq.current = [];
    const diff = Math.abs(b - a);
    const k = options.findIndex((o) => INTERVALS[o].semitones === diff) >= 0 ? options.findIndex((o) => INTERVALS[o].semitones === diff) : options.findIndex((o) => INTERVALS[o].semitones % 12 === diff % 12);
    if (k < 0) { setHeard({ text: `Heard ${midiToName(a)} then ${midiToName(b)}: ${diff} semitones, not one of the options. Try again.`, ok: null }); return; }
    setHeard({ text: `Heard ${midiToName(a)} then ${midiToName(b)}: ${INTERVALS[options[k]].name}`, ok: k === answer });
    pick(k);
  });
  const next = () => {
    if (i + 1 >= ROUNDS) onComplete(correct / ROUNDS);
    else { setI(i + 1); setPicked(null); setPlayed(false); setHeard(null); seq.current = []; }
  };

  return (
    <div>
      <RoundHeader round={i} total={ROUNDS} score={correct} />
      <MicHint text="After listening, play the two notes on your guitar; the mic works out the interval." />
      <div className="text-center mb-4">
        <button onClick={play} className="w-28 h-28 rounded-full bg-tint text-white text-4xl active:scale-95 transition">🔊</button>
        <div className="text-footnote font-semibold text-muted mt-2">{listening ? 'Tap to hear two notes, then play them back or pick the interval.' : 'Tap to hear two notes. What interval is it?'}</div>
      </div>
      <Heard text={heard?.text ?? null} ok={heard?.ok} />
      <OptionGrid options={options.map((o) => INTERVALS[o].name)} onPick={pick} picked={picked} answer={answer} disabled={!played} />
      <Feedback state={picked === null ? null : picked === answer ? 'ok' : 'bad'}>
        <span className="font-semibold opacity-90"> {INTERVALS[r.id].name} – think "{INTERVALS[r.id].hint}".</span>
      </Feedback>
      {picked !== null && <button onClick={next} className="btn-primary w-full mt-4">{i + 1 >= ROUNDS ? 'Finish' : 'Next'}</button>}
    </div>
  );
}

export function EarChord({ onComplete }: { exercise?: Exercise; onComplete: (s: number) => void }) {
  const rounds = useMemo(() => Array.from({ length: ROUNDS }, () => ({ minor: Math.random() < 0.5, root: 48 + Math.floor(Math.random() * 12) })), []);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [played, setPlayed] = useState(false);
  const soundOn = useStore((s) => s.soundOn);
  const r = rounds[i];
  const answer = r.minor ? 1 : 0;
  const [heard, setHeard] = useState<{ text: string; ok: boolean | null } | null>(null);
  const capture = useMemo(() => createChordCapture(), []);

  const play = () => {
    const third = r.minor ? 3 : 4;
    [0, third, 7, 12].forEach((iv, k) => playMidi(r.root + iv, k * 0.06, 1.8));
    setPlayed(true);
  };
  const pick = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    const ok = k === answer;
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) window.setTimeout(() => blip(ok ? 'ok' : 'bad'), 100);
  };
  // microphone: strum any major or minor chord that matches what you heard
  const listening = useMicFrames((f) => {
    if (!played || picked !== null) return;
    const ch = capture(f);
    if (!ch) return;
    const q = detectQuality(ch);
    if (q.score < 0.6) { setHeard({ text: 'Could not make out a chord. Strum once, cleanly.', ok: null }); return; }
    setHeard({ text: `Heard ${pcName(q.root)} ${q.minor ? 'minor' : 'major'}`, ok: q.minor === r.minor });
    pick(q.minor ? 1 : 0);
  });
  const next = () => {
    if (i + 1 >= ROUNDS) onComplete(correct / ROUNDS);
    else { setI(i + 1); setPicked(null); setPlayed(false); setHeard(null); }
  };
  return (
    <div>
      <RoundHeader round={i} total={ROUNDS} score={correct} />
      <MicHint text="After listening, strum a chord of the same type (any root) and the mic will judge major or minor." />
      <div className="text-center mb-4">
        <button onClick={play} className="w-28 h-28 rounded-full bg-tint text-white text-4xl active:scale-95 transition">🔊</button>
        <div className="text-footnote font-semibold text-muted mt-2">{listening ? 'Tap to hear a chord, then strum one like it or choose.' : 'Tap to hear a chord. Is it major (bright) or minor (dark)?'}</div>
      </div>
      <Heard text={heard?.text ?? null} ok={heard?.ok} />
      <OptionGrid options={['Major 😊', 'Minor 😢']} onPick={pick} picked={picked} answer={answer} disabled={!played} />
      <Feedback state={picked === null ? null : picked === answer ? 'ok' : 'bad'} />
      {picked !== null && <button onClick={next} className="btn-primary w-full mt-4">{i + 1 >= ROUNDS ? 'Finish' : 'Next'}</button>}
    </div>
  );
}
