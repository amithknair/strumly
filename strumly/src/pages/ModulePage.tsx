import { Link, useParams, Navigate } from 'react-router-dom';
import { findModule, isLessonUnlocked, isModuleUnlocked, moduleProgress } from '../data/curriculum';
import { useStore } from '../lib/store';
import { ProgressBar } from '../components/ui';
import { KIND_LABEL } from '../components/exercises/ExerciseRunner';

export function ModulePage() {
  const { id } = useParams();
  const m = findModule(id!);
  const lessons = useStore((s) => s.lessons);
  const assessments = useStore((s) => s.assessments);
  const startLevel = useStore((s) => s.startLevel);
  if (!m) return <Navigate to="/learn" replace />;
  const prog = { lessons, assessments };
  if (!isModuleUnlocked(m.id, prog, startLevel)) return <Navigate to="/learn" replace />;
  const mp = moduleProgress(m, prog);
  const allLessonsDone = mp.done === m.lessons.length;
  const a = assessments[m.assessment.id];

  return (
    <div className="max-w-3xl">
      <Link to="/learn" className="text-sm font-bold text-muted hover:text-ink">← Learn</Link>
      <div className="flex items-center gap-4 mt-3 mb-5">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl" style={{ background: `${m.level.color}22` }}>{m.icon}</div>
        <div className="flex-1">
          <div className="label">Level {m.level.number} · {m.level.title}</div>
          <h1 className="h1">{m.title}</h1>
          <p className="text-muted font-semibold">{m.description}</p>
        </div>
      </div>
      <ProgressBar value={mp.pct} color={mp.complete ? 'bg-brand-green' : 'bg-brand-orange'} />
      <div className="text-xs font-bold text-muted mt-1 mb-6">{mp.done} of {m.lessons.length} lessons · {mp.passed ? 'assessment passed' : 'assessment pending'}</div>

      <ol className="relative border-l-2 border-line ml-5 space-y-3">
        {m.lessons.map((l, i) => {
          const done = !!lessons[l.id];
          const unlocked = isLessonUnlocked(l.id, prog, startLevel);
          const kinds = [...new Set(l.exercises.map((e) => e.kind))];
          const inner = (
            <div className={`card p-4 ml-6 transition ${unlocked ? 'hover:border-brand-orange/60' : 'opacity-60'} ${done ? 'border-brand-green/40' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-muted">Lesson {i + 1} · {l.minutes} min · +{l.xp} XP</div>
                  <div className="font-extrabold text-lg leading-tight">{l.title}</div>
                  <div className="text-sm text-muted font-semibold mt-0.5">{l.summary}</div>
                </div>
                {done ? <span className="chip bg-brand-green/15 text-brand-green shrink-0">✓ {Math.round(lessons[l.id].score * 100)}%</span> : !unlocked ? <span className="chip bg-surface2 text-muted shrink-0">🔒</span> : <span className="chip bg-brand-orange/15 text-brand-orange shrink-0">Start</span>}
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {kinds.map((k) => <span key={k} className="chip bg-surface2 text-muted">{KIND_LABEL[k].icon} {KIND_LABEL[k].label}</span>)}
              </div>
              <div className="mt-2 text-xs font-semibold text-brand-purple dark:text-brand-yellow">🎯 You'll be able to: {l.skill}</div>
            </div>
          );
          return (
            <li key={l.id} className="relative">
              <span className={`absolute -left-[13px] top-5 w-6 h-6 rounded-full border-4 border-bg flex items-center justify-center text-[10px] font-black ${done ? 'bg-brand-green text-white' : unlocked ? 'bg-brand-orange text-white' : 'bg-line text-muted'}`}>{done ? '✓' : i + 1}</span>
              {unlocked ? <Link to={`/learn/lesson/${l.id}`}>{inner}</Link> : inner}
            </li>
          );
        })}
        <li className="relative">
          <span className={`absolute -left-[13px] top-5 w-6 h-6 rounded-full border-4 border-bg flex items-center justify-center text-[10px] ${mp.passed ? 'bg-brand-green text-white' : allLessonsDone ? 'bg-brand-purple text-white' : 'bg-line text-muted'}`}>🏁</span>
          {allLessonsDone ? (
            <Link to={`/learn/assessment/${m.assessment.id}`} className={`card p-4 ml-6 block border-brand-purple/40 bg-brand-purple/5 hover:border-brand-purple transition`}>
              <div className="text-xs font-bold text-brand-purple dark:text-brand-yellow">Module assessment · +{m.assessment.xp} XP · pass mark {Math.round(m.assessment.passMark * 100)}%</div>
              <div className="font-extrabold text-lg">{m.assessment.title}</div>
              <div className="text-sm text-muted font-semibold">{m.assessment.questions.length} questions + {m.assessment.practical.length} practical task{m.assessment.practical.length === 1 ? '' : 's'}.{a ? ` Best: ${Math.round(a.bestScore * 100)}% in ${a.attempts} attempt${a.attempts === 1 ? '' : 's'}.` : ''}</div>
            </Link>
          ) : (
            <div className="card p-4 ml-6 opacity-60">
              <div className="text-xs font-bold text-muted">Module assessment</div>
              <div className="font-extrabold text-lg">{m.assessment.title}</div>
              <div className="text-sm text-muted font-semibold">Complete all lessons to unlock.</div>
            </div>
          )}
        </li>
      </ol>
    </div>
  );
}
