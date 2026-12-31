import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store';
import { DRILLS, DRILL_CATEGORIES, buildRoutine, type Drill } from '../data/drills';
import { ExerciseRunner } from '../components/exercises/ExerciseRunner';
import { PageHeader, ProgressBar, Segmented, Group, Row } from '../components/ui';
import { todayISO } from '../lib/gamification';
import { LEVELS, levelProgress } from '../data/curriculum';
import { GAMES, dailyChallenge } from '../data/challenges';
import { IconClose, IconCheck } from '../components/Icons';
import { ArtTile, categoryGlyph, gameGlyph } from '../components/Art';

type Tab = 'routine' | 'drills' | 'games';

export function Practice({ embedded = false }: { embedded?: boolean }) {
  const s = useStore();
  const nav = useNavigate();
  const loc = useLocation();
  const goal = s.profile?.dailyMinutes ?? 10;
  const prog = { lessons: s.lessons, assessments: s.assessments };
  const level = useMemo(() => {
    let lv = s.startLevel;
    LEVELS.forEach((l) => { const lp = levelProgress(l, prog); if (lp.pct > 0 && l.number > lv) lv = l.number; if (lp.complete) lv = Math.max(lv, l.number + 1); });
    return Math.min(5, lv);
  }, [s.lessons, s.assessments, s.startLevel]); // eslint-disable-line react-hooks/exhaustive-deps
  const routine = useMemo(() => buildRoutine(goal, level, parseInt(todayISO().replace(/-/g, ''), 10)), [goal, level]);
  const [tab, setTab] = useState<Tab>('routine');
  const [running, setRunning] = useState<{ list: Drill[]; idx: number } | null>(loc.pathname === '/practice/session' && routine.length ? { list: routine, idx: 0 } : null);
  const [finished, setFinished] = useState(false);
  const custom = s.customRoutine.map((id) => DRILLS.find((d) => d.id === id)!).filter(Boolean);
  const daily = dailyChallenge(todayISO());
  const dailyDone = s.dailyChallengeDone === todayISO();

  const start = (list: Drill[]) => { if (list.length) { setFinished(false); setRunning({ list, idx: 0 }); nav('/practice/session', { replace: true }); } };
  const stop = () => { setRunning(null); nav('/learn/practice', { replace: true }); };
  const onDone = (score: number) => {
    if (!running) return;
    const d = running.list[running.idx];
    s.logSession({ minutes: d.minutes, xp: Math.round(d.xp * Math.max(0.3, score)), kind: 'practice', label: d.title });
    if (running.idx + 1 >= running.list.length) { setFinished(true); setRunning(null); nav('/learn/practice', { replace: true }); }
    else setRunning({ ...running, idx: running.idx + 1 });
  };

  if (running) {
    const d = running.list[running.idx];
    return (
      <div>
        <div className="sticky-top z-20 bg-bg/90 backdrop-blur-xl -mx-4 px-4 py-3 flex items-center gap-3">
          <button onClick={stop} className="w-8 h-8 rounded-full bg-fill flex items-center justify-center text-muted" aria-label="Stop"><IconClose /></button>
          <ProgressBar value={running.idx / running.list.length} className="flex-1" />
          <span className="text-footnote text-muted tabular-nums">{running.idx + 1}/{running.list.length}</span>
        </div>
        <div className="mt-2"><ExerciseRunner key={d.id + running.idx} exercise={d} onComplete={onDone} /></div>
        <button onClick={() => onDone(0.5)} className="btn-outline w-full mt-2">Skip</button>
      </div>
    );
  }

  return (
    <div>
      {!embedded && <PageHeader title="Practice" />}
      {finished && <div className="card p-4 mb-4 flex items-center gap-3 animate-pop"><IconCheck className="text-sys-green" size={20} /><div className="text-body">Session complete. Nice work.</div></div>}
      <Segmented value={tab} onChange={setTab} options={[{ value: 'routine', label: 'Routine' }, { value: 'drills', label: 'Drills' }, { value: 'games', label: 'Games' }]} />

      {tab === 'routine' && (
        <>
          <Group title={`Today · ${routine.reduce((a, d) => a + d.minutes, 0)} min`} footer="Built from your daily goal and level. Changes every day.">
            {routine.map((d) => <Row key={d.id} onClick={() => start([d])} leading={<ArtTile name={categoryGlyph(d.category)} />} title={d.title} subtitle={DRILL_CATEGORIES[d.category].label} trailing={`${d.minutes} min`} />)}
          </Group>
          <button onClick={() => start(routine)} className="btn-primary w-full mt-4">Start routine</button>
          {custom.length > 0 && (
            <>
              <Group title={`My routine · ${custom.reduce((a, d) => a + d.minutes, 0)} min`}>
                {custom.map((d) => <Row key={d.id} onClick={() => start([d])} leading={<ArtTile name={categoryGlyph(d.category)} />} title={d.title} trailing={`${d.minutes} min`} />)}
              </Group>
              <button onClick={() => start(custom)} className="btn-secondary w-full mt-4">Start my routine</button>
            </>
          )}
        </>
      )}

      {tab === 'drills' && (
        <>
          {(Object.keys(DRILL_CATEGORIES) as Drill['category'][]).map((c) => {
            const list = DRILLS.filter((d) => d.category === c);
            return (
              <Group key={c} title={DRILL_CATEGORIES[c].label}>
                {list.map((d) => {
                  const locked = d.minLevel > level;
                  const inR = s.customRoutine.includes(d.id);
                  return (
                    <div key={d.id} className="row">
                      <button disabled={locked} onClick={() => start([d])} className="flex-1 min-w-0 text-left disabled:opacity-50">
                        <div className="truncate">{d.title}</div>
                        <div className="text-footnote text-muted truncate">{locked ? `Unlocks at level ${d.minLevel}` : `${d.minutes} min · ${d.instructions}`}</div>
                      </button>
                      {!locked && <button onClick={() => s.setCustomRoutine(inR ? s.customRoutine.filter((x) => x !== d.id) : [...s.customRoutine, d.id])} className={`btn-sm ${inR ? 'bg-fill text-tint' : 'text-tint'}`}>{inR ? 'Added' : 'Add'}</button>}
                    </div>
                  );
                })}
              </Group>
            );
          })}
          <p className="text-footnote text-muted px-4 mt-3">"Add" builds a personal routine that appears on the Routine tab.</p>
        </>
      )}

      {tab === 'games' && (
        <>
          <Group title="Daily challenge" footer={`Score ${daily.target}+ ${daily.game.unit} for a bonus.`}>
            <Row to={`/practice/play/${daily.game.id}?daily=1`} leading={<ArtTile name={gameGlyph(daily.game.id)} tone="ink" />} title={daily.game.title} subtitle={daily.game.description} trailing={dailyDone ? <IconCheck className="text-sys-green" /> : undefined} chevron />
          </Group>
          <Group title="Games">
            {GAMES.map((g) => <Row key={g.id} to={`/practice/play/${g.id}`} leading={<ArtTile name={gameGlyph(g.id)} />} title={g.title} subtitle={g.description} trailing={s.challenges[g.id] ? `Best ${s.challenges[g.id].best}` : undefined} chevron />)}
          </Group>
        </>
      )}
    </div>
  );
}
