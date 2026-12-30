import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Logo, PickMark } from './Logo';
import { useStore } from '../lib/store';
import { levelForXp, badgeById } from '../lib/gamification';
import { blip } from '../lib/audio';

const NAV = [
  { to: '/', label: 'Home', icon: '🏠', mobile: true },
  { to: '/learn', label: 'Learn', icon: '📚', mobile: true },
  { to: '/practice', label: 'Practice', icon: '🎯', mobile: true },
  { to: '/challenges', label: 'Challenges', icon: '🕹️', mobile: true },
  { to: '/achievements', label: 'Achievements', icon: '🏆', mobile: false },
  { to: '/tools', label: 'Guitar Tools', icon: '🧰', mobile: true },
  { to: '/profile', label: 'Profile', icon: '👤', mobile: false },
];

export function useTheme() {
  const theme = useStore((s) => s.theme);
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      root.classList.toggle('dark', dark);
    };
    apply();
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
}

export function Layout() {
  useTheme();
  const xp = useStore((s) => s.xp);
  const streak = useStore((s) => s.streak);
  const name = useStore((s) => s.profile?.name);
  const lvl = levelForXp(xp);
  const loc = useLocation();
  const immersive = /^\/learn\/(lesson|assessment)\//.test(loc.pathname) || /^\/challenges\/play\//.test(loc.pathname);

  return (
    <div className="min-h-full flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 border-r border-line bg-surface sticky top-0 h-screen">
        <div className="p-5">
          <NavLink to="/"><Logo size={40} showTagline /></NavLink>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold transition ${isActive ? 'bg-brand-orange text-white shadow-glow' : 'text-ink/80 hover:bg-surface2'}`}>
              <span className="text-lg w-6 text-center">{n.icon}</span>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-navy text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-black">{(name ?? 'S')[0].toUpperCase()}</div>
            <div className="min-w-0">
              <div className="font-extrabold truncate">{name ?? 'Learner'}</div>
              <div className="text-xs text-white/80 font-semibold">Lv {lvl.level} · {lvl.title}</div>
            </div>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/20 overflow-hidden"><div className="h-2 bg-brand-yellow rounded-full" style={{ width: `${lvl.pct * 100}%` }} /></div>
          <div className="flex justify-between text-[11px] mt-1.5 font-bold text-white/80"><span>{xp} XP</span><span>🔥 {streak} day{streak === 1 ? '' : 's'}</span></div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile top bar */}
        {!immersive && (
          <header className="md:hidden sticky top-0 z-30 bg-bg/90 backdrop-blur border-b border-line px-4 py-3 flex items-center justify-between">
            <NavLink to="/"><Logo size={30} /></NavLink>
            <div className="flex items-center gap-2 text-sm font-extrabold">
              <span className="chip bg-brand-yellow/30 text-brand-navy dark:text-brand-yellow">⭐ {xp}</span>
              <span className="chip bg-brand-orange/15 text-brand-orange">🔥 {streak}</span>
              <NavLink to="/profile" className="w-8 h-8 rounded-full bg-brand-purple text-white flex items-center justify-center">{(name ?? 'S')[0].toUpperCase()}</NavLink>
            </div>
          </header>
        )}
        <main className={`flex-1 ${immersive ? 'pb-4' : 'pb-24 md:pb-8'} px-4 sm:px-6 lg:px-10 pt-4 md:pt-8 max-w-6xl w-full mx-auto`}>
          <Outlet />
        </main>
        {/* Bottom nav */}
        {!immersive && (
          <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface/95 backdrop-blur border-t border-line flex justify-around px-1 pb-[env(safe-area-inset-bottom)]">
            {NAV.filter((n) => n.mobile).map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `flex flex-col items-center gap-0.5 py-2 px-2 text-[10px] font-bold flex-1 ${isActive ? 'text-brand-orange' : 'text-muted'}`}>
                {({ isActive }) => (<><span className={`text-xl leading-none ${isActive ? 'scale-110' : ''} transition`}>{n.icon}</span>{n.label === 'Guitar Tools' ? 'Tools' : n.label}</>)}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
      <BadgeToasts />
    </div>
  );
}

function BadgeToasts() {
  const newBadges = useStore((s) => s.newBadges);
  const pop = useStore((s) => s.popBadges);
  const soundOn = useStore((s) => s.soundOn);
  useEffect(() => {
    if (!newBadges.length) return;
    if (soundOn) blip('ok');
    const t = window.setTimeout(pop, 4500);
    return () => window.clearTimeout(t);
  }, [newBadges, pop, soundOn]);
  if (!newBadges.length) return null;
  return (
    <div className="fixed top-4 right-4 z-[60] space-y-2 max-w-xs">
      {newBadges.map((id) => {
        const b = badgeById(id);
        return (
          <div key={id} className="card p-3 flex items-center gap-3 animate-pop border-brand-yellow bg-surface">
            <div className="text-3xl">{b.icon}</div>
            <div>
              <div className="label text-brand-orange">Badge unlocked</div>
              <div className="font-black">{b.title}</div>
              <div className="text-xs text-muted font-semibold">{b.description}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Brandmark() {
  return <PickMark size={24} />;
}
