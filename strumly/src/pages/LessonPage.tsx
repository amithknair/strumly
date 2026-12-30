import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { findLesson, isLessonUnlocked, lessonChords } from '../data/curriculum';
import { useStore } from '../lib/store';
import { ContentBlocks } from '../components/ContentBlocks';
import { ExerciseRunner } from '../components/exercises/ExerciseRunner';
import { Confetti, ProgressBar } from '../components/ui';
import { blip } from '../lib/audio';

export function LessonPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const lesson = findLesson(id!);
  const lessons = useStore((s) => s.lessons);
  const assessments = useStore((s) => s.assessments);
  const startLevel = useStore((s) => s.startLevel);
  const completeLesson = useStore((s) => s.completeLesson);
  const learnChords = useStore((s) => s.learnChords);
  const soundOn = useStore((s) => s.soundOn);

  const [step, setStep] = useState(0); // 0 = content, 1..n = exercises, n+1 = summary
  const [scores, setScores] = useState<number[]>([]);
  const started = useRef(Date.now());
  const saved = useRef(false);

  const steps = useMemo(() => (lesson ? 1 + lesson.exercises.length : 0), [lesson]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [step]);

  if (!lesson) return <Navigate to="/learn" replace />;
  if (!isLessonUnlocked(lesson.id, { lessons, assessments }, startLevel)) return <Navigate to={`/learn/module/${lesson.module.id}`} replace />;

  const isSummary = step === steps;
  const exerciseIdx = step - 1;
  const score = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 1;
  const earned = lesson.xp + lesson.exercises.reduce((a, e, i) => a + Math.round(e.xp * (scores[i] ?? 0)), 0);

  const onExerciseDone = (s: number) => {
    const ns = [...scores];
    ns[exerciseIdx] = s;
    setScores(ns);
    if (soundOn) blip('ok');
    const nextStep = step + 1;
    if (nextStep === steps && !saved.current) {
      saved.current = true;
      const total = ns.reduce((a, b) => a + b, 0) / ns.length;
      const xp = lesson.xp + lesson.exercises.reduce((a, e, i) => a + Math.round(e.xp * (ns[i] ?? 0)), 0);
      const minutes = Math.max(1, Math.round((Date.now() - started.current) / 60000));
      completeLesson(lesson.id, total, xp, Math.min(minutes, lesson.minutes * 2), lesson.title);
      learnChords(lessonChords(lesson));
    }
    setStep(nextStep);
  };

  const nextLesson = (() => {
    const i = lesson.module.lessons.findIndex((l) => l.id === lesson.id);
    return lesson.module.lessons[i + 1];
  })();

  return (
    <div className="max-w-3xl mx-auto">
      {/* top bar */}
      <div className="flex items-center gap-3 mb-5">
        <Link to={`/learn/module/${lesson.module.id}`} className="w-9 h-9 rounded-full bg-surface2 flex items-center justify-center font-black shrink-0" aria-label="Back">✕</Link>
        <div className="flex-1">
          <ProgressBar value={(step + (isSummary ? 0 : 0)) / steps} color="bg-brand-green" />
        </div>
        <span className="text-xs font-bold text-muted shrink-0">{Math.min(step + 1, steps)}/{steps}</span>
      </div>

      {step === 0 && (
        <div className="animate-slideUp">
          <div className="label">{lesson.module.title} · Lesson</div>
          <h1 className="h1 mb-1">{lesson.title}</h1>
          <p className="text-muted font-semibold mb-5">{lesson.summary}</p>
          <div className="rounded-2xl bg-brand-green/10 border border-brand-green/30 p-3 text-sm font-bold text-brand-green mb-6">🎯 By the end: {lesson.skill}</div>
          <ContentBlocks blocks={lesson.blocks} />
          <div className="card p-4 mt-8 flex items-center justify-between gap-3">
            <div>
              <div className="font-extrabold">Ready to practise?</div>
              <div className="text-sm text-muted font-semibold">{lesson.exercises.length} exercise{lesson.exercises.length === 1 ? '' : 's'} · up to +{lesson.xp + lesson.exercises.reduce((a, e) => a + e.xp, 0)} XP</div>
            </div>
            <button onClick={() => setStep(1)} className="btn-primary">Start exercises →</button>
          </div>
        </div>
      )}

      {step > 0 && !isSummary && <ExerciseRunner exercise={lesson.exercises[exerciseIdx]} onComplete={onExerciseDone} />}

      {isSummary && (
        <div className="text-center animate-pop">
          <Confetti />
          <div className="text-7xl mb-3">{score >= 0.8 ? '🎉' : score >= 0.5 ? '👏' : '💪'}</div>
          <h1 className="h1">Lesson complete!</h1>
          <p className="text-muted font-semibold mt-1">{score >= 0.8 ? 'Excellent work. That skill is yours now.' : score >= 0.5 ? 'Good progress. A quick replay later will lock it in.' : 'You got through it – repetition will make this feel easy.'}</p>
          <div className="grid grid-cols-3 gap-3 mt-6 max-w-md mx-auto">
            <div className="card p-4"><div className="text-2xl font-black text-brand-orange">+{earned}</div><div className="label">XP</div></div>
            <div className="card p-4"><div className="text-2xl font-black text-brand-green">{Math.round(score * 100)}%</div><div className="label">Score</div></div>
            <div className="card p-4"><div className="text-2xl font-black text-brand-purple dark:text-brand-yellow">{lesson.exercises.length}</div><div className="label">Exercises</div></div>
          </div>
          <div className="card p-4 mt-4 max-w-md mx-auto text-left">
            <div className="label mb-1">New skill unlocked</div>
            <div className="font-extrabold">🎯 {lesson.skill}</div>
          </div>
          <div className="flex gap-2 justify-center mt-6">
            <Link to={`/learn/module/${lesson.module.id}`} className="btn-ghost">Back to module</Link>
            {nextLesson ? <button onClick={() => { nav(`/learn/lesson/${nextLesson.id}`); setStep(0); setScores([]); saved.current = false; started.current = Date.now(); }} className="btn-primary">Next lesson →</button> : <Link to={`/learn/assessment/${lesson.module.assessment.id}`} className="btn-primary">Take the assessment →</Link>}
          </div>
        </div>
      )}
    </div>
  );
}
