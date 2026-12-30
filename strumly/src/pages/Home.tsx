import { Link } from 'react-router-dom';
import { useStore, todayMinutes, minutesByDay } from '../lib/store';
import { levelForXp, badgeById, todayISO } from '../lib/gamification';
import { nextUp, LEVELS, levelProgress, ALL_LESSONS } from '../data/curriculum';
import { dailyChallenge, GAMES } from '../data/challenges';
import { ProgressBar, Ring, Stat } from '../components/ui';
import { buildRoutine } from '../data/drills';

export function Home() {
  const s = useStore();
  const lvl = levelForXp(s.xp);
  const prog = { lessons: s.lessons, assessments: s.assessments };
  const next = nextUp(prog, s.startLevel);
  const mins = todayMinutes(s.sessions);
  const goal = s.profile?.dailyMinutes ?? 10;
  const week = minutesByDay(s.sessions, 7);
  const daily = dailyChallenge(todayISO());
  const dailyDone = s.dailyChallengeDone === todayISO();
  const recentBadges = Object.entries(s.badges).sort((a, b) => b[1].localeCompare(a[1])).slice(0, 4);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const lessonsDone = Object.keys(s.lessons).length;
  const curLevel = LEVELS.find((l) => l.modules.some((m) => m.id === next?.module.id)) ?? LEVELS[Math.min(s.startLevel - 1, 4)];
  const lp = levelProgress(curLevel, prog);
  const routine = buildRoutine(goal, curLevel.number, parseInt(todayISO().replace(/-/g, ''), 10));

  // smart recommendation: weakest recent lesson
  const weakest = Object.entries(s.lessons).filter(([, p]) => p.score < 0.7).sort((a, b) => a[1].score - b[1].score)[0];
  const weakLesson = weakest ? ALL_LESSONS.find((l) => l.id === weakest[0]) : null;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="label">{greeting}</div>
          <h1 className="h1">{s.profile?.name ?? 'Learner'} 👋</h1>
          <p className="text-muted font-semibold mt-1">{s.streak > 0 ? `You're on a ${s.streak}-day streak. Keep it alive!` : 'Ready to make some noise today?'}</p>
        </div>
        <Ring value={Math.min(1, mins / goal)} size={84} color="#35B779">
          <div className="text-center leading-none"><div className="font-black text-lg">{mins}</div><div className="text-[10px] font-bold text-muted">/ {goal} min</div></div>
        </Ring>
      </div>

      {/* Continue card */}
      {next ? (
        <Link to={next.kind === 'lesson' ? `/learn/lesson/${next.lesson.id}` : `/learn/assessment/${next.assessment.id}`} className="block rounded-3xl p-6 text-white shadow-glow relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#FF783F 0%,#7138C8 100%)' }}>
          <div className="absolute -right-6 -top-6 text-[120px] opacity-15 rotate-12">{next.module.icon}</div>
          <div className="label text-white/80">Continue learning · {next.module.title}</div>
          <div className="text-2xl font-black mt-1">{next.kind === 'lesson' ? next.lesson.title : next.assessment.title}</div>
          <div className="text-white/85 font-semibold mt-1 max-w-md">{next.kind === 'lesson' ? next.lesson.summary : `Pass this to complete the module. ${Math.round(next.assessment.passMark * 100)}% to pass.`}</div>
          <div className="flex items-center gap-3 mt-4 text-sm font-bold">
            <span className="chip bg-white/20">⏱ {next.kind === 'lesson' ? `${next.lesson.minutes} min` : '5 min'}</span>
            <span className="chip bg-white/20">⭐ +{next.kind === 'lesson' ? next.lesson.xp : next.assessment.xp} XP</span>
            <span className="ml-auto bg-white text-brand-purple rounded-xl px-4 py-2">Start →</span>
          </div>
        </Link>
      ) : (
        <div className="rounded-3xl p-6 text-white bg-gradient-to-br from-brand-green to-brand-purple">
          <div className="text-2xl font-black">🏆 Curriculum complete!</div>
          <p className="font-semibold text-white/90">You have finished every module. Keep your skills sharp in Practice and Challenges.</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat icon="⭐" label="Total XP" value={s.xp} sub={`Lv ${lvl.level} ${lvl.title} · ${lvl.toNext} to next`} />
        <Stat icon="🔥" label="Streak" value={`${s.streak} day${s.streak === 1 ? '' : 's'}`} sub={`Best: ${s.bestStreak}`} />
        <Stat icon="📚" label="Lessons" value={lessonsDone} sub={`${s.chordsLearned.length} chords learned`} />
        <Stat icon="🏅" label="Badges" value={Object.keys(s.badges).length} sub={`of ${Object.keys(s.badges).length + (30 - Object.keys(s.badges).length)}`} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Level progress */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div><div className="label">Current level</div><div className="h3">Level {curLevel.number} · {curLevel.title}</div></div>
            <Link to="/learn" className="btn-ghost !py-1.5 text-sm">View path</Link>
          </div>
          <ProgressBar value={lp.pct} color="bg-brand-purple" />
          <div className="text-xs font-bold text-muted mt-1.5">{lp.modulesComplete} of {curLevel.modules.length} modules complete</div>
          <div className="mt-4">
            <div className="label mb-2">This week</div>
            <div className="flex items-end gap-1.5 h-20">
              {week.map((d) => {
                const h = Math.min(100, (d.minutes / Math.max(goal, 1)) * 100);
                const isToday = d.date === todayISO();
                return (
                  <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full rounded-t-md bg-line/60 relative flex-1 flex items-end overflow-hidden">
                      <div className={`w-full rounded-t-md ${d.minutes >= goal ? 'bg-brand-green' : 'bg-brand-orange'} transition-all`} style={{ height: `${h}%` }} />
                    </div>
                    <div className={`text-[10px] font-bold ${isToday ? 'text-brand-orange' : 'text-muted'}`}>{['S', 'M', 'T', 'W', 'T', 'F', 'S'][new Date(d.date + 'T00:00:00').getDay()]}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Daily challenge */}
        <Link to={`/challenges/play/${daily.game.id}?daily=1`} className={`card p-5 block hover:border-brand-orange/50 transition ${dailyDone ? 'opacity-75' : ''}`}>
          <div className="flex items-center justify-between"><div className="label">Daily challenge</div>{dailyDone && <span className="chip bg-brand-green/15 text-brand-green">Done ✓</span>}</div>
          <div className="text-4xl mt-2">{daily.game.icon}</div>
          <div className="h3 mt-1">{daily.game.title}</div>
          <p className="text-sm text-muted font-semibold">Score {daily.target}+ {daily.game.unit} for a +{daily.bonusXp} XP bonus.</p>
          <div className="mt-3 text-brand-orange font-bold text-sm">{dailyDone ? 'Play again →' : 'Play now →'}</div>
        </Link>
      </div>

      {/* Recommendations */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="label mb-2">Today's practice plan · {goal} min</div>
          <ul className="space-y-2">
            {routine.slice(0, 4).map((d) => (
              <li key={d.id} className="flex items-center gap-3 text-sm font-bold"><span className="w-8 h-8 rounded-lg bg-surface2 flex items-center justify-center">{d.kind === 'chord-change' ? '🔁' : d.kind === 'tab-play' ? '🎸' : d.kind.startsWith('ear') ? '👂' : d.kind === 'fret-find' ? '🎯' : '🥁'}</span><span className="flex-1">{d.title}</span><span className="text-muted">{d.minutes} min</span></li>
            ))}
          </ul>
          <Link to="/practice" className="btn-secondary w-full mt-4">Start practice session</Link>
        </div>
        <div className="card p-5">
          <div className="label mb-2">Recommended for you</div>
          {weakLesson ? (
            <Link to={`/learn/lesson/${weakLesson.id}`} className="block rounded-xl bg-surface2 p-3 hover:bg-line/50 transition">
              <div className="text-xs font-bold text-brand-red">Needs a revisit · scored {Math.round(weakest![1].score * 100)}%</div>
              <div className="font-extrabold">{weakLesson.title}</div>
              <div className="text-sm text-muted font-semibold">{weakLesson.summary}</div>
            </Link>
          ) : (
            <div className="rounded-xl bg-surface2 p-3"><div className="font-extrabold">You're on track 🎉</div><div className="text-sm text-muted font-semibold">No weak spots detected. Try a harder challenge to stretch yourself.</div></div>
          )}
          <div className="mt-3 grid grid-cols-2 gap-2">
            {GAMES.filter((g) => g.minLevel <= curLevel.number).slice(0, 2).map((g) => (
              <Link key={g.id} to={`/challenges/play/${g.id}`} className="rounded-xl p-3 text-white text-sm font-bold" style={{ background: g.color }}>{g.icon} {g.title}<div className="text-[11px] opacity-80 font-semibold">Best: {s.challenges[g.id]?.best ?? 0}</div></Link>
            ))}
          </div>
          {recentBadges.length > 0 && (
            <div className="mt-4">
              <div className="label mb-1">Recent badges</div>
              <div className="flex gap-2">{recentBadges.map(([id]) => <span key={id} title={badgeById(id).title} className="w-10 h-10 rounded-xl bg-surface2 flex items-center justify-center text-xl">{badgeById(id).icon}</span>)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
