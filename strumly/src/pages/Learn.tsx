import { Link } from 'react-router-dom';
import { LEVELS, levelProgress, moduleProgress, isModuleUnlocked } from '../data/curriculum';
import { useStore } from '../lib/store';
import { PageHeader, ProgressBar, Ring } from '../components/ui';

export function Learn() {
  const lessons = useStore((s) => s.lessons);
  const assessments = useStore((s) => s.assessments);
  const startLevel = useStore((s) => s.startLevel);
  const prog = { lessons, assessments };

  return (
    <div>
      <PageHeader title="Learn" subtitle="Your structured path from first strum to mastery. Complete each module's lessons and pass its assessment to unlock the next." />
      <div className="space-y-8">
        {LEVELS.map((lvl) => {
          const lp = levelProgress(lvl, prog);
          const anyUnlocked = lvl.modules.some((m) => isModuleUnlocked(m.id, prog, startLevel));
          return (
            <section key={lvl.id} className={anyUnlocked ? '' : 'opacity-60'}>
              <div className="flex items-center gap-4 mb-4">
                <Ring value={lp.pct} size={64} stroke={7} color={lvl.color}>
                  <span className="font-black text-lg" style={{ color: lvl.color }}>{lvl.number}</span>
                </Ring>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="h2">Level {lvl.number} · {lvl.title}</h2>
                    {lp.complete && <span className="chip bg-brand-green/15 text-brand-green">Complete ✓</span>}
                    {!anyUnlocked && <span className="chip bg-surface2 text-muted">🔒 Locked</span>}
                    {lvl.number < startLevel && !lp.complete && <span className="chip bg-brand-yellow/30 text-brand-navy dark:text-brand-yellow">Review · placed above</span>}
                  </div>
                  <p className="text-muted font-semibold">{lvl.subtitle}</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {lvl.modules.map((m, i) => {
                  const mp = moduleProgress(m, prog);
                  const unlocked = isModuleUnlocked(m.id, prog, startLevel);
                  const inner = (
                    <div className={`card p-4 h-full flex flex-col transition ${unlocked ? 'hover:border-brand-orange/60 hover:-translate-y-0.5' : 'opacity-60'} ${mp.complete ? 'border-brand-green/50' : ''}`}>
                      <div className="flex items-start justify-between">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl" style={{ background: `${lvl.color}22` }}>{m.icon}</div>
                        <span className="text-xs font-bold text-muted">Module {(lvl.number - 1) * 5 + i + 1}</span>
                      </div>
                      <div className="font-extrabold mt-3 leading-tight">{m.title}</div>
                      <div className="text-sm text-muted font-semibold mt-1 flex-1">{m.description}</div>
                      <div className="mt-3">
                        <ProgressBar value={mp.pct} color={mp.complete ? 'bg-brand-green' : 'bg-brand-orange'} height="h-2" />
                        <div className="flex justify-between text-[11px] font-bold text-muted mt-1">
                          <span>{mp.done}/{m.lessons.length} lessons</span>
                          <span>{mp.passed ? 'Assessment passed' : unlocked ? 'Assessment pending' : '🔒 Locked'}</span>
                        </div>
                      </div>
                    </div>
                  );
                  return unlocked ? <Link key={m.id} to={`/learn/module/${m.id}`}>{inner}</Link> : <div key={m.id}>{inner}</div>;
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
