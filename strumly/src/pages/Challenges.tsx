import { Link } from 'react-router-dom';
import { GAMES, dailyChallenge } from '../data/challenges';
import { useStore } from '../lib/store';
import { todayISO } from '../lib/gamification';
import { PageHeader } from '../components/ui';

export function Challenges() {
  const challenges = useStore((s) => s.challenges);
  const dailyDone = useStore((s) => s.dailyChallengeDone) === todayISO();
  const daily = dailyChallenge(todayISO());
  const totalPlays = Object.values(challenges).reduce((a, b) => a + b.plays, 0);

  return (
    <div>
      <PageHeader title="Challenges" subtitle="Mini-games that sharpen your recognition, timing and ear. Beat your best scores." right={<div className="card px-4 py-3 text-center"><div className="label">Rounds played</div><div className="text-xl font-black">{totalPlays}</div></div>} />

      <Link to={`/challenges/play/${daily.game.id}?daily=1`} className="block rounded-3xl p-6 text-white relative overflow-hidden mb-6" style={{ background: 'linear-gradient(135deg,#7138C8,#FF783F)' }}>
        <div className="absolute -right-4 -bottom-6 text-[140px] opacity-15">{daily.game.icon}</div>
        <div className="flex items-center gap-2"><span className="label text-white/80">☀️ Daily challenge · {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' })}</span>{dailyDone && <span className="chip bg-white/20">Completed ✓</span>}</div>
        <div className="text-3xl font-black mt-1">{daily.game.title}</div>
        <p className="font-semibold text-white/90 max-w-md">Score {daily.target}+ {daily.game.unit} to earn a +{daily.bonusXp} XP bonus. Resets at midnight.</p>
        <span className="inline-block mt-4 bg-white text-brand-purple rounded-xl px-4 py-2 font-bold">{dailyDone ? 'Play again' : 'Accept challenge'} →</span>
      </Link>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {GAMES.map((g) => {
          const c = challenges[g.id];
          return (
            <Link key={g.id} to={`/challenges/play/${g.id}`} className="card p-5 flex flex-col hover:-translate-y-0.5 transition hover:border-brand-orange/50">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl text-white" style={{ background: g.color }}>{g.icon}</div>
              <div className="h3 mt-3">{g.title}</div>
              <p className="text-sm text-muted font-semibold flex-1">{g.description}</p>
              <div className="flex items-center justify-between mt-4 text-sm font-bold">
                <span className="chip bg-surface2">🏆 Best: {c?.best ?? 0} {g.unit}</span>
                <span className="text-muted">{c?.plays ?? 0} plays</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
