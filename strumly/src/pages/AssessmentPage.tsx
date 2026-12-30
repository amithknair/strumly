import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { findAssessment, moduleProgress, LEVELS, levelProgress } from '../data/curriculum';
import { useStore, awardLevelBadge } from '../lib/store';
import { ExerciseRunner } from '../components/exercises/ExerciseRunner';
import { QuizExercise } from '../components/exercises/QuizExercise';
import { ProgressBar } from '../components/ui';
import { IconClose } from '../components/Icons';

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
    if (pIdx + 1 >= a.practical.length) finish(ns); else setPIdx(pIdx + 1);
  };
  const all = LEVELS.flatMap((l) => l.modules);
  const nextModule = all[all.findIndex((m) => m.id === a.module.id) + 1];
  const progress = phase === 'intro' ? 0 : phase === 'quiz' ? 0.2 : phase === 'practical' ? 0.5 + (pIdx / Math.max(1, a.practical.length)) * 0.5 : 1;

  return (
    <div>
      <div className="sticky top-0 z-20 bg-bg/90 backdrop-blur-xl -mx-4 px-4 py-3 flex items-center gap-3">
        <Link to={`/learn/module/${a.module.id}`} className="w-8 h-8 rounded-full bg-fill flex items-center justify-center text-muted" aria-label="Close"><IconClose /></Link>
        <ProgressBar value={progress} className="flex-1" />
      </div>

      {phase === 'intro' && (
        <div className="pt-6 animate-slideUp">
          <div className="text-footnote text-muted">Assessment</div>
          <h1 className="text-title1 font-bold tracking-tight">{a.title}</h1>
          <p className="text-subhead text-muted mt-2">{a.questions.length} questions and {a.practical.length} practical task{a.practical.length === 1 ? '' : 's'}. Knowledge counts 60%, practical 40%. You need {Math.round(a.passMark * 100)}% to pass and can retake it any time.</p>
          {assessments[a.id] && <p className="text-footnote text-muted mt-2">Previous best {Math.round(assessments[a.id].bestScore * 100)}%</p>}
          <button onClick={() => setPhase('quiz')} className="btn-primary w-full mt-6">Begin</button>
        </div>
      )}

      {phase === 'quiz' && (
        <div className="card p-4 mt-2 animate-slideUp">
          <div className="label mb-2">Part 1 · Knowledge</div>
          <QuizExercise questions={a.questions} onComplete={(s) => { setQuizScore(s); if (a.practical.length) setPhase('practical'); else finish([]); }} />
        </div>
      )}

      {phase === 'practical' && (
        <div className="mt-2 animate-slideUp">
          <div className="label mb-2 px-1">Part 2 · Practical {pIdx + 1} of {a.practical.length}</div>
          <ExerciseRunner exercise={a.practical[pIdx]} onComplete={onPractical} />
        </div>
      )}

      {phase === 'result' && (
        <div className="text-center animate-pop pt-10">
          <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${passed ? 'bg-sys-green/15 text-sys-green' : 'bg-fill text-muted'}`}>
            <span className="text-title2 font-bold">{Math.round(total.current * 100)}%</span>
          </div>
          <h1 className="text-title1 font-bold mt-4">{passed ? 'Passed' : 'Not yet'}</h1>
          <p className="text-subhead text-muted mt-1">{passed ? `${a.module.title} is complete.` : `You need ${Math.round(a.passMark * 100)}%. Review the lessons and try again.`}</p>
          <div className="card mt-6 text-left">
            <div className="row"><span className="flex-1">Knowledge</span><span className="text-muted">{Math.round(quizScore * 100)}%</span></div>
            {pScores.length > 0 && <div className="row"><span className="flex-1">Practical</span><span className="text-muted">{Math.round((pScores.reduce((x, y) => x + y, 0) / pScores.length) * 100)}%</span></div>}
          </div>
          <div className="mt-6 space-y-2">
            {!passed && <button onClick={() => { setPhase('intro'); setPIdx(0); setPScores([]); }} className="btn-primary w-full">Try again</button>}
            {passed && nextModule && <Link to={`/learn/module/${nextModule.id}`} className="btn-primary w-full">Next: {nextModule.title}</Link>}
            <Link to={`/learn/module/${a.module.id}`} className="btn-outline w-full">Done</Link>
          </div>
        </div>
      )}
    </div>
  );
}
