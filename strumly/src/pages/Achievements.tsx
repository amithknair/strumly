import { useStore, minutesByDay } from '../lib/store';
import { BADGES, LEVEL_TITLES, levelForXp } from '../lib/gamification';
import { PageHeader, ProgressBar, Group, Row } from '../components/ui';
import { LEVELS, levelProgress } from '../data/curriculum';

export function Achievements() {
  const s = useStore();
  const lvl = levelForXp(s.xp);
  const totalMinutes = s.sessions.reduce((a, b) => a + b.minutes, 0);
  const month = minutesByDay(s.sessions, 28);
  const goal = s.profile?.dailyMinutes ?? 10;
  const prog = { lessons: s.lessons, assessments: s.assessments };
  const earned = BADGES.filter((b) => s.badges[b.id]);
  const locked = BADGES.filter((b) => !s.badges[b.id]);

  return (
    <div>
      <PageHeader back={{ to: '/profile', label: 'Profile' }} title="Progress" />
      <div className="card p-4">
        <div className="flex items-baseline justify-between"><div className="text-headline font-semibold">Level {lvl.level} · {lvl.title}</div><div className="text-footnote text-muted">{s.xp} XP</div></div>
        <ProgressBar value={lvl.pct} className="mt-3" />
        <div className="text-footnote text-muted mt-1.5">{lvl.toNext > 0 ? `${lvl.toNext} XP to ${LEVEL_TITLES[Math.min(lvl.level, LEVEL_TITLES.length - 1)]}` : 'Highest level reached'}</div>
      </div>

      <Group title="Summary">
        <div className="row"><span className="flex-1">Current streak</span><span className="text-muted">{s.streak} day{s.streak === 1 ? '' : 's'}</span></div>
        <div className="row"><span className="flex-1">Longest streak</span><span className="text-muted">{s.bestStreak} day{s.bestStreak === 1 ? '' : 's'}</span></div>
        <div className="row"><span className="flex-1">Practice time</span><span className="text-muted">{Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m</span></div>
        <div className="row"><span className="flex-1">Lessons completed</span><span className="text-muted">{Object.keys(s.lessons).length}</span></div>
        <div className="row"><span className="flex-1">Chords learned</span><span className="text-muted">{s.chordsLearned.length}</span></div>
      </Group>

      <Group title="Last 4 weeks">
        <div className="p-4 grid grid-cols-7 gap-1.5">
          {month.map((d) => {
            const r = d.minutes / goal;
            const col = d.minutes === 0 ? 'bg-fill' : r < 0.5 ? 'bg-tint/35' : r < 1 ? 'bg-tint/70' : 'bg-sys-green';
            return <div key={d.date} title={`${d.date}: ${d.minutes} min`} className={`aspect-square rounded-[4px] ${col}`} />;
          })}
        </div>
      </Group>

      <Group title="Curriculum">
        {LEVELS.map((l) => { const lp = levelProgress(l, prog); return <div key={l.id} className="row"><span className="flex-1">Level {l.number} · {l.title}</span><span className="text-muted">{Math.round(lp.pct * 100)}%</span></div>; })}
      </Group>

      <Group title={`Achievements · ${earned.length} of ${BADGES.length}`}>
        {earned.map((b) => <Row key={b.id} leading={b.icon} title={b.title} subtitle={b.description} trailing={new Date(s.badges[b.id]).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })} />)}
        {locked.map((b) => <Row key={b.id} leading={<span className="grayscale opacity-50">{b.icon}</span>} title={<span className="text-muted">{b.title}</span>} subtitle={b.description} />)}
      </Group>
    </div>
  );
}
