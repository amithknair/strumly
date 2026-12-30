import { useMemo, useState } from 'react';
import { useStore, todayMinutes } from '../lib/store';
import { DRILLS, DRILL_CATEGORIES, buildRoutine, type Drill } from '../data/drills';
import { ExerciseRunner, KIND_LABEL } from '../components/exercises/ExerciseRunner';
import { PageHeader, ProgressBar, Segmented, Confetti, Modal } from '../components/ui';
import { todayISO } from '../lib/gamification';
import { LEVELS, levelProgress } from '../data/curriculum';

type Tab = 'daily' | 'drills' | 'custom';

export function Practice() {
  const s = useStore();
  const goal = s.profile?.dailyMinutes ?? 10;
  const mins = todayMinutes(s.sessions);
  const prog = { lessons: s.lessons, assessments: s.assessments };
  // learner's effective level = highest level with any progress, at least startLevel
  const level = useMemo(() => {
    let lv = s.startLevel;
    LEVELS.forEach((l) => { if (levelProgress(l, prog).pct > 0 && l.number > lv) lv = l.number; if (levelProgress(l, prog).complete) lv = Math.max(lv, l.number + 1); });
    return Math.min(5, lv);
  }, [s.lessons, s.assessments, s.startLevel]); // eslint-disable-line react-hooks/exhaustive-deps
  const routine = useMemo(() => buildRoutine(goal, level, parseInt(todayISO().replace(/-/g, ''), 10)), [goal, level]);
  const [tab, setTab] = useState<Tab>('daily');
  const [running, setRunning] = useState<{ list: Drill[]; idx: number; label: string } | null>(null);
  const [done, setDone] = useState<{ xp: number; minutes: number } | null>(null);
  const [cat, setCat] = useState<Drill['category'] | 'all'>('all');
  const customIds = s.customRoutine;
  const customDrills = customIds.map((id) => DRILLS.find((d) => d.id === id)!).filter(Boolean);

  const startList = (list: Drill[], label: string) => { if (list.length) setRunning({ list, idx: 0, label }); };

  const onDrillDone = (score: number) => {
    if (!running) return;
    const d = running.list[running.idx];
    const xp = Math.round(d.xp * Math.max(0.3, score));
    s.logSession({ minutes: d.minutes, xp, kind: 'practice', label: d.title });
    if (running.idx + 1 >= running.list.length) {
      const totalXp = running.list.reduce((a, x) => a + x.xp, 0);
      setDone({ xp: Math.round(totalXp * 0.8), minutes: running.list.reduce((a, x) => a + x.minutes, 0) });
      setRunning(null);
    } else setRunning({ ...running, idx: running.idx + 1 });
  };

  if (running) {
    const d = running.list[running.idx];
    return (
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => setRunning(null)} className="w-9 h-9 rounded-full bg-surface2 font-black" aria-label="Stop">✕</button>
          <div className="flex-1"><div className="text-xs font-bold text-muted mb-1">{running.label} · drill {running.idx + 1} of {running.list.length}</div><ProgressBar value={running.idx / running.list.length} color="bg-brand-purple" height="h-2" /></div>
        </div>
        <ExerciseRunner key={d.id + running.idx} exercise={d} onComplete={onDrillDone} />
        <button onClick={() => onDrillDone(0.5)} className="btn-ghost w-full mt-3 text-sm">Skip this drill</button>
      </div>
    );
  }

  return (
    <div>
      {done && (
        <Modal open onClose={() => setDone(null)}>
          <Confetti />
          <div className="text-center">
            <div className="text-6xl mb-2">🎸</div>
            <div className="h2">Practice complete!</div>
            <p className="text-muted font-semibold mt-1">You logged about {done.minutes} minutes of focused practice.</p>
            <div className="mt-4 text-3xl font-black text-brand-orange">+XP earned</div>
            <button onClick={() => setDone(null)} className="btn-primary w-full mt-5">Nice</button>
          </div>
        </Modal>
      )}
      <PageHeader title="Practice" subtitle="Daily routines and technique drills matched to your level." right={
        <div className="card px-4 py-3 text-center min-w-[120px]"><div className="label">Today</div><div className="text-xl font-black">{mins}<span className="text-sm text-muted"> / {goal} min</span></div><ProgressBar value={mins / goal} color="bg-brand-green" height="h-1.5" className="mt-1" /></div>
      } />
      <Segmented value={tab} onChange={setTab} options={[{ value: 'daily', label: '☀️ Daily routine' }, { value: 'drills', label: '⚡ Drills' }, { value: 'custom', label: '🛠️ My routine' }]} />

      {tab === 'daily' && (
        <div className="mt-5 grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 card p-5">
            <div className="flex items-center justify-between mb-3">
              <div><div className="label">Built for your {goal}-minute goal · Level {level}</div><div className="h3">Today's routine</div></div>
              <button onClick={() => startList(routine, "Today's routine")} className="btn-primary">▶ Start</button>
            </div>
            <ul className="divide-y divide-line">
              {routine.map((d, i) => (
                <li key={d.id} className="py-3 flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-brand-orange/15 text-brand-orange text-xs font-black flex items-center justify-center">{i + 1}</span>
                  <span className="text-xl">{DRILL_CATEGORIES[d.category].icon}</span>
                  <div className="flex-1 min-w-0"><div className="font-extrabold">{d.title}</div><div className="text-xs text-muted font-semibold truncate">{d.instructions}</div></div>
                  <span className="text-xs font-bold text-muted">{d.minutes} min</span>
                  <button onClick={() => startList([d], d.title)} className="btn-ghost !px-3 !py-1.5 text-xs">Do</button>
                </li>
              ))}
            </ul>
            <div className="text-xs text-muted font-semibold mt-2">Total ≈ {routine.reduce((a, d) => a + d.minutes, 0)} min · ≈ {routine.reduce((a, d) => a + d.xp, 0)} XP. The routine changes every day and grows with your level.</div>
          </div>
          <div className="space-y-4">
            <div className="card p-5">
              <div className="label mb-2">Why daily practice?</div>
              <ul className="text-sm font-semibold text-ink/90 space-y-2">
                <li>🧠 Muscle memory forms through frequent short repetitions, not marathon sessions.</li>
                <li>🔥 Every day you practise extends your streak and earns badges.</li>
                <li>📈 Drills unlock as you complete curriculum levels.</li>
              </ul>
            </div>
            <div className="card p-5">
              <div className="label mb-2">Practice tips</div>
              <ul className="text-sm font-semibold text-ink/90 space-y-2">
                <li>Always tune first (Guitar Tools → Tuner).</li>
                <li>Use the metronome; start slow, increase by 5 BPM when clean.</li>
                <li>Stop if your hands hurt. Short and often beats long and sore.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {tab === 'drills' && (
        <div className="mt-5">
          <div className="flex gap-2 flex-wrap mb-4">
            <button onClick={() => setCat('all')} className={`chip ${cat === 'all' ? 'bg-brand-orange text-white' : 'bg-surface2'}`}>All</button>
            {(Object.keys(DRILL_CATEGORIES) as Drill['category'][]).map((c) => <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? 'bg-brand-orange text-white' : 'bg-surface2'}`}>{DRILL_CATEGORIES[c].icon} {DRILL_CATEGORIES[c].label}</button>)}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DRILLS.filter((d) => cat === 'all' || d.category === cat).map((d) => {
              const locked = d.minLevel > level;
              const inRoutine = customIds.includes(d.id);
              return (
                <div key={d.id} className={`card p-4 flex flex-col ${locked ? 'opacity-60' : ''}`}>
                  <div className="flex items-start justify-between"><span className="text-2xl">{DRILL_CATEGORIES[d.category].icon}</span><span className="chip bg-surface2 text-muted">{KIND_LABEL[d.kind].icon} {KIND_LABEL[d.kind].label}</span></div>
                  <div className="font-extrabold mt-2">{d.title}</div>
                  <div className="text-sm text-muted font-semibold flex-1">{d.instructions}</div>
                  <div className="flex items-center justify-between mt-3 text-xs font-bold text-muted"><span>{d.minutes} min · +{d.xp} XP</span>{locked && <span>🔒 Level {d.minLevel}</span>}</div>
                  {!locked && (
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => startList([d], d.title)} className="btn-primary flex-1 !py-2 text-sm">Start</button>
                      <button onClick={() => s.setCustomRoutine(inRoutine ? customIds.filter((x) => x !== d.id) : [...customIds, d.id])} className={`btn !py-2 text-sm ${inRoutine ? 'bg-brand-purple text-white' : 'bg-surface2'}`}>{inRoutine ? '✓ In routine' : '+ Routine'}</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'custom' && (
        <div className="mt-5 card p-5 max-w-2xl">
          <div className="flex items-center justify-between mb-3">
            <div><div className="label">Your custom routine</div><div className="h3">{customDrills.length} drill{customDrills.length === 1 ? '' : 's'} · {customDrills.reduce((a, d) => a + d.minutes, 0)} min</div></div>
            <button disabled={!customDrills.length} onClick={() => startList(customDrills, 'My routine')} className="btn-primary">▶ Start</button>
          </div>
          {customDrills.length === 0 ? (
            <p className="text-muted font-semibold">Add drills from the Drills tab to build a routine that targets exactly what you want to improve.</p>
          ) : (
            <ul className="divide-y divide-line">
              {customDrills.map((d, i) => (
                <li key={d.id} className="py-3 flex items-center gap-3">
                  <span className="text-xl">{DRILL_CATEGORIES[d.category].icon}</span>
                  <div className="flex-1"><div className="font-extrabold">{d.title}</div><div className="text-xs text-muted font-semibold">{d.minutes} min · +{d.xp} XP</div></div>
                  <button disabled={i === 0} onClick={() => { const a = [...customIds]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; s.setCustomRoutine(a); }} className="w-8 h-8 rounded-lg bg-surface2 font-bold disabled:opacity-30">↑</button>
                  <button disabled={i === customDrills.length - 1} onClick={() => { const a = [...customIds]; [a[i + 1], a[i]] = [a[i], a[i + 1]]; s.setCustomRoutine(a); }} className="w-8 h-8 rounded-lg bg-surface2 font-bold disabled:opacity-30">↓</button>
                  <button onClick={() => s.setCustomRoutine(customIds.filter((x) => x !== d.id))} className="w-8 h-8 rounded-lg bg-brand-red/15 text-brand-red font-bold">✕</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
