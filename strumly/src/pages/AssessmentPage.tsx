import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { findAssessment, moduleProgress, LEVELS, levelProgress } from '../data/curriculum';
import { useStore, awardLevelBadge } from '../lib/store';
import { ExerciseRunner } from '../components/exercises/ExerciseRunner';
import { QuizExercise } from '../components/exercises/QuizExercise';
import { Confetti, ProgressBar } from '../components/ui';

export function AssessmentPage() {
  const { id } = useParams();
  const a = findAssessment(id!);
  const lessons = useStore((s) => s.lessons);
  const assessments = useStore((s) => s.assessments);
  const record = useStore((s) => s.recordAssessment);
  const [phase, setPhase] = useState<'intro' | 'quiz' | 'practical' | 'result'>('intro');
  const [quizScore, setQuizScore] = useState(0);
  const [pIdx, setPIdx] = useState(0);
  const [pScores, setPScores] = useState<number[]>([]);
  const [passed, setPassed] = useState(false);
  const total = useRef(0);

  if (!a) return <Navigate to="/learn" replace />;
  const mp = moduleProgress(a.module, { lessons, assessments });
  if (mp.done < a.module.lessons.length) return <Navigate to={`/learn/module/${a.module.id}`} replace />;

  const finish = (practicals: number[]) => {
    const pAvg = practicals.length ? practicals.reduce((x, y) => x + y, 0) / practicals.length : 1;
    // weight: 60% quiz, 40% practical
    const score = practicals.length ? quizScore * 0.6 + pAvg * 0.4 : quizScore;
    total.current = score;
    const ok = record(a.id, score, a.passMark, a.xp, a.title);
    setPassed(ok);
    if (ok) {
      const st = useStore.getState();
      const lvl = LEVELS.find((l) => l.id === a.level.id)!;
      if (levelProgress(lvl, { lessons: st.lessons, assessments: st.assessments }).complete) awardLevelBadge(lvl.number);
    }
    setPhase('result');
  };

  const onPractical = (s: number) => {
    const ns = [...pScores, s];
    setPScores(ns);
    if (pIdx + 1 >= a.practical.length) finish(ns);
    else setPIdx(pIdx + 1);
  };

  const nextModule = (() => {
    const all = LEVELS.flatMap((l) => l.modules);
    const i = all.findIndex((m) => m.id === a.module.id);
    return all[i + 1];
  })();

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-5">
        <Link to={`/learn/module/${a.module.id}`} className="w-9 h-9 rounded-full bg-surface2 flex items-center justify-center font-black" aria-label="Back">✕</Link>
        <div className="flex-1"><ProgressBar value={phase === 'intro' ? 0 : phase === 'quiz' ? 0.2 : phase === 'practical' ? 0.5 + (pIdx / Math.max(1, a.practical.length)) * 0.5 : 1} color="bg-brand-purple" /></div>
      </div>

      {phase === 'intro' && (
        <div className="card p-6 text-center animate-slideUp">
          <div className="text-6xl mb-2">🏁</div>
          <div className="label">Module assessment</div>
          <h1 className="h1">{a.title}</h1>
          <p className="text-muted font-semibold mt-2 max-w-md mx-auto">Show what you have learned. You need {Math.round(a.passMark * 100)}% to pass. The knowledge quiz counts 60% and the practical tasks 40%.</p>
          <div className="grid grid-cols-3 gap-3 mt-6 max-w-md mx-auto">
            <div className="card p-3"><div className="text-xl font-black">{a.questions.length}</div><div className="label">Questions</div></div>
            <div className="card p-3"><div className="text-xl font-black">{a.practical.length}</div><div className="label">Practical</div></div>
            <div className="card p-3"><div className="text-xl font-black text-brand-orange">+{a.xp}</div><div className="label">XP</div></div>
          </div>
          {assessments[a.id] && <p className="text-xs font-bold text-muted mt-4">Previous best: {Math.round(assessments[a.id].bestScore * 100)}% · {assessments[a.id].attempts} attempt{assessments[a.id].attempts === 1 ? '' : 's'}</p>}
          <button onClick={() => setPhase('quiz')} className="btn-secondary mt-6 w-full max-w-xs h-12">Begin</button>
        </div>
      )}

      {phase === 'quiz' && (
        <div className="card p-4 sm:p-6 animate-slideUp">
          <div className="chip bg-brand-purple/10 text-brand-purple dark:text-brand-yellow mb-3">💡 Part 1 · Knowledge</div>
          <QuizExercise questions={a.questions} onComplete={(s) => { setQuizScore(s); if (a.practical.length) setPhase('practical'); else finish([]); }} />
        </div>
      )}

      {phase === 'practical' && (
        <div className="animate-slideUp">
          <div className="chip bg-brand-orange/10 text-brand-orange mb-3">🎸 Part 2 · Practical {pIdx + 1}/{a.practical.length}</div>
          <ExerciseRunner exercise={a.practical[pIdx]} onComplete={onPractical} />
        </div>
      )}

      {phase === 'result' && (
        <div className="text-center animate-pop">
          {passed && <Confetti count={70} />}
          <div className="text-7xl mb-3">{passed ? '🏅' : '🔁'}</div>
          <h1 className="h1">{passed ? 'Assessment passed!' : 'Not quite yet'}</h1>
          <p className="text-muted font-semibold mt-1">{passed ? `You scored ${Math.round(total.current * 100)}%. ${a.module.title} is complete.` : `You scored ${Math.round(total.current * 100)}% – you need ${Math.round(a.passMark * 100)}%. Review the lessons and try again; there is no limit on attempts.`}</p>
          <div className="grid grid-cols-2 gap-3 mt-6 max-w-sm mx-auto">
            <div className="card p-4"><div className="text-2xl font-black">{Math.round(quizScore * 100)}%</div><div className="label">Knowledge</div></div>
            <div className="card p-4"><div className="text-2xl font-black">{pScores.length ? Math.round((pScores.reduce((x, y) => x + y, 0) / pScores.length) * 100) : '–'}%</div><div className="label">Practical</div></div>
          </div>
          <div className="flex gap-2 justify-center mt-6 flex-wrap">
            <Link to={`/learn/module/${a.module.id}`} className="btn-ghost">Back to module</Link>
            {!passed && <button onClick={() => { setPhase('intro'); setPIdx(0); setPScores([]); }} className="btn-primary">Try again</button>}
            {passed && nextModule && <Link to={`/learn/module/${nextModule.id}`} className="btn-primary">Next module: {nextModule.title} →</Link>}
            {passed && !nextModule && <Link to="/achievements" className="btn-primary">See your achievements 👑</Link>}
          </div>
        </div>
      )}
    </div>
  );
}
