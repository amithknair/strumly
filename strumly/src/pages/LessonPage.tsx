import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { findLesson, isLessonUnlocked, lessonChords } from '../data/curriculum';
import { useStore } from '../lib/store';
import { ContentBlocks } from '../components/ContentBlocks';
import { ExerciseRunner } from '../components/exercises/ExerciseRunner';
import { ProgressBar } from '../components/ui';
import { IconClose } from '../components/Icons';

export function LessonPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const lesson = findLesson(id!);
  const lessons = useStore((s) => s.lessons);
  const assessments = useStore((s) => s.assessments);
  const startLevel = useStore((s) => s.startLevel);
  const completeLesson = useStore((s) => s.completeLesson);
  const learnChords = useStore((s) => s.learnChords);

  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const started = useRef(Date.now());
  const saved = useRef(false);
  const steps = useMemo(() => (lesson ? 1 + lesson.exercises.length : 0), [lesson]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [step]);

  if (!lesson) return <Navigate to="/learn" replace />;
  if (!isLessonUnlocked(lesson.id, { lessons, assessments }, startLevel)) return <Navigate to={`/learn/module/${lesson.module.id}`} replace />;

  const isSummary = step === steps;
  const exerciseIdx = step - 1;
  const score = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 1;

  const onExerciseDone = (s: number) => {
    const ns = [...scores];
    ns[exerciseIdx] = s;
    setScores(ns);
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

  const i = lesson.module.lessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = lesson.module.lessons[i + 1];

  return (
    <div>
      <div className="sticky top-0 z-20 bg-bg/90 backdrop-blur-xl -mx-4 px-4 py-3 flex items-center gap-3">
        <Link to={`/learn/module/${lesson.module.id}`} className="w-8 h-8 rounded-full bg-fill flex items-center justify-center text-muted" aria-label="Close"><IconClose /></Link>
        <ProgressBar value={step / steps} className="flex-1" height="h-1" />
        <span className="text-footnote text-muted tabular-nums">{Math.min(step + 1, steps)}/{steps}</span>
      </div>

      {step === 0 && (
        <div className="animate-slideUp">
          <div className="text-footnote text-muted mt-2">{lesson.module.title}</div>
          <h1 className="text-title1 font-bold tracking-tight">{lesson.title}</h1>
          <p className="text-subhead text-muted mt-1 mb-5">{lesson.summary}</p>
          <ContentBlocks blocks={lesson.blocks} />
          <div className="mt-8">
            <button onClick={() => setStep(1)} className="btn-primary w-full">Continue</button>
            <p className="text-footnote text-muted text-center mt-2">{lesson.exercises.length} exercise{lesson.exercises.length === 1 ? '' : 's'}</p>
          </div>
        </div>
      )}

      {step > 0 && !isSummary && <div className="mt-2"><ExerciseRunner exercise={lesson.exercises[exerciseIdx]} onComplete={onExerciseDone} /></div>}

      {isSummary && (
        <div className="text-center animate-pop pt-10">
          <div className="mx-auto w-16 h-16 rounded-full bg-sys-green/15 text-sys-green flex items-center justify-center">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </div>
          <h1 className="text-title1 font-bold mt-4">Lesson complete</h1>
          <p className="text-subhead text-muted mt-1">{Math.round(score * 100)}% on the exercises</p>
          <div className="card p-4 mt-6 text-left">
            <div className="label">You can now</div>
            <div className="text-body mt-1">{lesson.skill}</div>
          </div>
          <div className="mt-6 space-y-2">
            {nextLesson ? (
              <button onClick={() => { nav(`/learn/lesson/${nextLesson.id}`); setStep(0); setScores([]); saved.current = false; started.current = Date.now(); }} className="btn-primary w-full">Next lesson</button>
            ) : (
              <Link to={`/learn/assessment/${lesson.module.assessment.id}`} className="btn-primary w-full">Take the assessment</Link>
            )}
            <Link to={`/learn/module/${lesson.module.id}`} className="btn-outline w-full">Done</Link>
          </div>
        </div>
      )}
    </div>
  );
}
