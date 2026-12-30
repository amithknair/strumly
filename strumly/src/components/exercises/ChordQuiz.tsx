import { useMemo, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { ChordDiagram } from '../ChordDiagram';
import { CHORDS } from '../../data/chords';
import { Feedback, OptionGrid, RoundHeader, shuffle } from './common';
import { blip } from '../../lib/audio';
import { useStore } from '../../lib/store';

export function ChordQuiz({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const chords = exercise.chords ?? ['Em', 'Am', 'D'];
  const rounds = useMemo(() => shuffle(chords), [chords]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const soundOn = useStore((s) => s.soundOn);
  const target = rounds[i];
  const options = useMemo(() => {
    const pool = Object.keys(CHORDS).filter((c) => c !== target);
    const distract = shuffle(chords.filter((c) => c !== target)).slice(0, 3);
    while (distract.length < 3) distract.push(shuffle(pool.filter((c) => !distract.includes(c)))[0]);
    return shuffle([target, ...distract]);
  }, [target, chords]);
  const answer = options.indexOf(target);
  const label = (id: string) => id.replace('sharp', '#').replace('barre', ' (barre)');

  const pick = (k: number) => {
    setPicked(k);
    const ok = k === answer;
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) blip(ok ? 'ok' : 'bad');
  };
  const next = () => {
    if (i + 1 >= rounds.length) onComplete(correct / rounds.length);
    else { setI(i + 1); setPicked(null); }
  };

  return (
    <div>
      <RoundHeader round={i} total={rounds.length} score={correct} />
      <div className="flex justify-center mb-4 text-ink"><ChordDiagram chord={target} size={170} showName={false} hideFingers playable={picked !== null} /></div>
      <div className="h3 text-center mb-4">Which chord is this?</div>
      <OptionGrid options={options.map(label)} onPick={pick} picked={picked} answer={answer} />
      <Feedback state={picked === null ? null : picked === answer ? 'ok' : 'bad'}>{picked !== null && picked !== answer && <span> It was {label(target)}.</span>}</Feedback>
      {picked !== null && <button onClick={next} className="btn-primary w-full mt-4">{i + 1 >= rounds.length ? 'Finish' : 'Next'}</button>}
    </div>
  );
}
