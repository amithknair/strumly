import { useMemo, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { ChordDiagram } from '../ChordDiagram';
import { CHORDS } from '../../data/chords';
import { Feedback, OptionGrid, RoundHeader, shuffle } from './common';
import { blip } from '../../lib/audio';
import { useStore } from '../../lib/store';
import { createChordCapture, matchChord } from '../../lib/listen';
import { Heard, MicHint, useMicFrames } from './Mic';

export function ChordQuiz({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const chords = exercise.chords ?? ['Em', 'Am', 'D'];
  const rounds = useMemo(() => shuffle(chords), [chords]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [heard, setHeard] = useState<{ text: string; ok: boolean | null } | null>(null);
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
  const capture = useMemo(() => createChordCapture(), []);

  const pick = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    const ok = k === answer;
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) blip(ok ? 'ok' : 'bad');
  };
  // microphone: play the chord in the diagram; the answer is whichever option it sounded like
  const listening = useMicFrames((fr) => {
    if (picked !== null) return;
    const ch = capture(fr);
    if (!ch) return;
    const m = matchChord(ch, options.map((id) => CHORDS[id]));
    if (!m || m.score < 0.6) { setHeard({ text: 'Could not make out a chord. Strum once, cleanly.', ok: null }); return; }
    setHeard({ text: `Heard ${m.shape.name}`, ok: m.shape.id === target });
    pick(options.indexOf(m.shape.id));
  });
  const next = () => {
    if (i + 1 >= rounds.length) onComplete(correct / rounds.length);
    else { setI(i + 1); setPicked(null); setHeard(null); }
  };

  return (
    <div>
      <RoundHeader round={i} total={rounds.length} score={correct} />
      <MicHint text="Play the chord shown and the mic will name what it hears." />
      <div className="flex justify-center mb-4 text-ink"><ChordDiagram chord={target} size={170} showName={false} hideFingers playable={picked !== null} /></div>
      <div className="h3 text-center mb-4">{listening ? 'Play this chord, or name it' : 'Which chord is this?'}</div>
      <OptionGrid options={options.map(label)} onPick={pick} picked={picked} answer={answer} />
      <Heard text={heard?.text ?? null} ok={heard?.ok} />
      <Feedback state={picked === null ? null : picked === answer ? 'ok' : 'bad'}>{picked !== null && picked !== answer && <span> It was {label(target)}.</span>}</Feedback>
      {picked !== null && <button onClick={next} className="btn-primary w-full mt-4">{i + 1 >= rounds.length ? 'Finish' : 'Next'}</button>}
    </div>
  );
}
