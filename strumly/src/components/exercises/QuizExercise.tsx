import { useState } from 'react';
import type { Exercise, QuizQuestion } from '../../lib/types';
import { Feedback, OptionGrid, RoundHeader } from './common';
import { blip } from '../../lib/audio';
import { useStore } from '../../lib/store';

export function QuizExercise({ questions, onComplete }: { questions: QuizQuestion[]; onComplete: (s: number) => void; exercise?: Exercise }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const soundOn = useStore((s) => s.soundOn);
  const q = questions[i];

  const pick = (k: number) => {
    setPicked(k);
    const ok = k === q.answer;
    if (ok) setCorrect((c) => c + 1);
    if (soundOn) blip(ok ? 'ok' : 'bad');
  };
  const next = () => {
    if (i + 1 >= questions.length) onComplete(correct / questions.length);
    else { setI(i + 1); setPicked(null); }
  };

  return (
    <div>
      <RoundHeader round={i} total={questions.length} score={correct} />
      <div className="h3 mb-4">{q.q}</div>
      <OptionGrid options={q.options} onPick={pick} picked={picked} answer={q.answer} />
      <Feedback state={picked === null ? null : picked === q.answer ? 'ok' : 'bad'}>{q.explain && <span className="font-semibold opacity-90"> {q.explain}</span>}</Feedback>
      {picked !== null && <button onClick={next} className="btn-primary w-full mt-4">{i + 1 >= questions.length ? 'Finish' : 'Next'}</button>}
    </div>
  );
}
