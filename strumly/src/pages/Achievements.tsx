import { useStore, minutesByDay } from '../lib/store';
import { BADGES, LEVEL_THRESHOLDS, LEVEL_TITLES, levelForXp } from '../lib/gamification';
import { PageHeader, ProgressBar, Ring, Stat } from '../components/ui';
import { LEVELS, levelProgress } from '../data/curriculum';
import { useState } from 'react';

export function Achievements() {
  const s = useStore();
  const lvl = levelForXp(s.xp);
  const earned = Object.keys(s.badges).length;
  const totalMinutes = s.sessions.reduce((a, b) => a + b.minutes, 0);
  const month = minutesByDay(s.sessions, 28);
  const [filter, setFilter] = useState<'all' | 'earned' | 'locked'>('all');
  const prog = { lessons: s.lessons, assessments: s.assessments };
  const rarityColor = { common: 'bg-surface2 text-muted', rare: 'bg-brand-purple/15 text-brand-purple dark:text-brand-yellow', epic: 'bg-brand-orange/15 text-brand-orange', legendary: 'bg-brand-yellow/40 text-brand-navy dark:text-brand-yellow' };

  return (
    <div>
      <PageHeader title="Achievements" subtitle="Your XP, learner level, streaks, badges and milestones." />

      <div className="card p-6 bg-gradient-to-br from-brand-purple to-brand-navy text-white mb-5">
        <div className="flex items-center gap-5 flex-wrap">
          <Ring value={lvl.pct} size={110} stroke={10} color="#FFC857"><div className="text-center"><div className="text-3xl font-black">{lvl.level}</div><div className="text-[10px] font-bold text-white/70">LEVEL</div></div></Ring>
          <div className="flex-1 min-w-[200px]">
            <div className="label text-white/70">Learner level</div>
            <div className="text-3xl font-black">{lvl.title}</div>
            <div className="font-semibold text-white/85 mt-1">{s.xp} XP total{lvl.toNext > 0 ? ` · ${lvl.toNext} XP to ${LEVEL_TITLES[Math.min(lvl.level, LEVEL_TITLES.length - 1)]}` : ' · max level!'}</div>
            <div className="mt-3 h-2.5 rounded-full bg-white/20 overflow-hidden"><div className="h-2.5 bg-brand-yellow rounded-full transition-all" style={{ width: `${lvl.pct * 100}%` }} /></div>
          </div>
        </div>
        <div className="mt-5 flex gap-1 overflow-x-auto pb-1">
          {LEVEL_THRESHOLDS.map((t, i) => (
            <div key={i} className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${i < lvl.level ? 'bg-brand-yellow text-brand-navy' : 'bg-white/10 text-white/60'}`}>{i + 1} · {LEVEL_TITLES[i]}<div className="opacity-70">{t} XP</div></div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat icon="🔥" label="Current streak" value={`${s.streak} d`} sub={`Best ${s.bestStreak} days`} />
        <Stat icon="🏅" label="Badges" value={`${earned}/${BADGES.length}`} sub={`${Math.round((earned / BADGES.length) * 100)}% collected`} />
        <Stat icon="⏱️" label="Practice time" value={`${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`} sub={`${s.sessions.length} sessions`} />
        <Stat icon="🎼" label="Chords learned" value={s.chordsLearned.length} sub={`${Object.keys(s.lessons).length} lessons done`} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <div className="card p-5 lg:col-span-2">
          <div className="label mb-3">Last 4 weeks</div>
          <div className="grid grid-cols-7 gap-1.5">
            {month.map((d) => {
              const goal = s.profile?.dailyMinutes ?? 10;
              const r = d.minutes / goal;
              const col = d.minutes === 0 ? 'bg-line/50' : r < 0.5 ? 'bg-brand-orange/40' : r < 1 ? 'bg-brand-orange/75' : 'bg-brand-green';
              return <div key={d.date} title={`${d.date}: ${d.minutes} min, ${d.xp} XP`} className={`aspect-square rounded-md ${col}`} />;
            })}
          </div>
          <div className="flex items-center gap-3 text-[11px] font-bold text-muted mt-2"><span>Less</span><span className="w-3 h-3 rounded bg-line/50" /><span className="w-3 h-3 rounded bg-brand-orange/40" /><span className="w-3 h-3 rounded bg-brand-orange/75" /><span className="w-3 h-3 rounded bg-brand-green" /><span>Goal hit</span></div>
        </div>
        <div className="card p-5">
          <div className="label mb-3">Curriculum milestones</div>
          <ul className="space-y-3">
            {LEVELS.map((l) => {
              const lp = levelProgress(l, prog);
              return (
                <li key={l.id}>
                  <div className="flex justify-between text-sm font-bold"><span>{lp.complete ? '✅' : '◻️'} Level {l.number} · {l.title}</span><span className="text-muted">{Math.round(lp.pct * 100)}%</span></div>
                  <ProgressBar value={lp.pct} height="h-1.5" className="mt-1" color={lp.complete ? 'bg-brand-green' : 'bg-brand-purple'} />
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="h2">Badges</h2>
        <div className="inline-flex rounded-xl bg-surface2 p-1 gap-1">
          {(['all', 'earned', 'locked'] as const).map((f) => <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded-lg text-xs font-bold capitalize ${filter === f ? 'bg-surface shadow-soft' : 'text-muted'}`}>{f}</button>)}
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {BADGES.filter((b) => filter === 'all' || (filter === 'earned') === !!s.badges[b.id]).map((b) => {
          const got = s.badges[b.id];
          return (
            <div key={b.id} className={`card p-4 flex flex-col items-center text-center transition ${got ? 'border-brand-yellow/60' : 'opacity-60 grayscale'}`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl ${got ? 'bg-brand-yellow/20' : 'bg-surface2'}`}>{b.icon}</div>
              <div className="font-extrabold mt-2 leading-tight">{b.title}</div>
              <div className="text-xs text-muted font-semibold mt-0.5 flex-1">{b.description}</div>
              <span className={`chip mt-2 capitalize ${rarityColor[b.rarity]}`}>{b.rarity}</span>
              {got && <div className="text-[10px] font-bold text-muted mt-1">Earned {new Date(got).toLocaleDateString()}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
