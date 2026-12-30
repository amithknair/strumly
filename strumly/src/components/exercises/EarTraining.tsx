import { useMemo, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { INTERVALS } from '../../lib/music';
import { playMidi, blip } from '../../lib/audio';
import { Feedback, OptionGrid, RoundHeader, shuffle } from './common';
import { useStore } from '../../lib/store';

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

  const play = () => {
    playMidi(r.root, 0, 1);
    playMidi(r.root + INTERVALS[r.id].semitones, 0.8, 1.2);
    setPlayed(true);
  };
  const pick = (k: number) => {
    setPicked(k);
    const ok = k === answer;
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) window.setTimeout(() => blip(ok ? 'ok' : 'bad'), 100);
  };
  const next = () => {
    if (i + 1 >= ROUNDS) onComplete(correct / ROUNDS);
    else { setI(i + 1); setPicked(null); setPlayed(false); }
  };

  return (
    <div>
      <RoundHeader round={i} total={ROUNDS} score={correct} />
      <div className="text-center mb-4">
        <button onClick={play} className="w-28 h-28 rounded-full bg-gradient-to-br from-brand-purple to-brand-orange text-white text-4xl shadow-glow active:scale-95 transition">🔊</button>
        <div className="text-sm font-bold text-muted mt-2">Tap to hear two notes. What interval is it?</div>
      </div>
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

  const play = () => {
    const third = r.minor ? 3 : 4;
    [0, third, 7, 12].forEach((iv, k) => playMidi(r.root + iv, k * 0.06, 1.8));
    setPlayed(true);
  };
  const pick = (k: number) => {
    setPicked(k);
    const ok = k === answer;
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) window.setTimeout(() => blip(ok ? 'ok' : 'bad'), 100);
  };
  const next = () => {
    if (i + 1 >= ROUNDS) onComplete(correct / ROUNDS);
    else { setI(i + 1); setPicked(null); setPlayed(false); }
  };
  return (
    <div>
      <RoundHeader round={i} total={ROUNDS} score={correct} />
      <div className="text-center mb-4">
        <button onClick={play} className="w-28 h-28 rounded-full bg-gradient-to-br from-brand-orange to-brand-yellow text-white text-4xl shadow-glow active:scale-95 transition">🔊</button>
        <div className="text-sm font-bold text-muted mt-2">Tap to hear a chord. Is it major (bright) or minor (dark)?</div>
      </div>
      <OptionGrid options={['Major 😊', 'Minor 😢']} onPick={pick} picked={picked} answer={answer} disabled={!played} />
      <Feedback state={picked === null ? null : picked === answer ? 'ok' : 'bad'} />
      {picked !== null && <button onClick={next} className="btn-primary w-full mt-4">{i + 1 >= ROUNDS ? 'Finish' : 'Next'}</button>}
    </div>
  );
}
