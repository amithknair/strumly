import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { useStore } from '../lib/store';
import { badgeById } from '../lib/gamification';
import { blip } from '../lib/audio';
import { IconLearn, IconPractice, IconProfile, IconToday, IconTools } from './Icons';

const NAV = [
  { to: '/', label: 'Today', Icon: IconToday },
  { to: '/learn', label: 'Learn', Icon: IconLearn },
  { to: '/practice', label: 'Practice', Icon: IconPractice },
  { to: '/tools', label: 'Tools', Icon: IconTools },
  { to: '/profile', label: 'Profile', Icon: IconProfile },
];

export function useTheme() {
  const theme = useStore((s) => s.theme);
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      root.classList.toggle('dark', dark);
      // native shell: keep the status-bar text readable against the in-app theme (the system setting alone would be wrong when the user forces Light/Dark)
      if (Capacitor.isNativePlatform()) StatusBar.setStyle({ style: dark ? Style.Dark : Style.Light }).catch(() => {});
    };
    apply();
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
}

export function Layout() {
  useTheme();
  const loc = useLocation();
  // focused screens hide the tab bar
  const immersive = /^\/learn\/(lesson|assessment)\//.test(loc.pathname) || /^\/practice\/play\//.test(loc.pathname) || /^\/practice\/session/.test(loc.pathname);
  // a new screen starts at the top (the web view keeps the scroll offset across routes otherwise)
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);

  return (
    <div className="min-h-full flex flex-col max-w-[640px] mx-auto pt-safe">
      {/* frosted status-bar backdrop so scrolled content does not collide with the clock (native only; 0 height on the web) */}
      <div aria-hidden className="fixed top-0 inset-x-0 z-40 h-[env(safe-area-inset-top)] bg-bg/80 backdrop-blur-xl pointer-events-none" />
      <main className={`flex-1 px-4 ${immersive ? 'pb-[calc(1.5rem+env(safe-area-inset-bottom))]' : 'pb-[calc(6rem+env(safe-area-inset-bottom))]'}`}>
        <Outlet />
      </main>
      {!immersive && (
        <nav className="fixed bottom-0 inset-x-0 z-30 border-t border-line bg-bg/80 backdrop-blur-xl pb-safe">
          <div className="max-w-[640px] mx-auto flex justify-around h-[49px]">
            {NAV.map(({ to, label, Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex flex-col items-center justify-center gap-0.5 flex-1 text-caption2 font-medium ${isActive ? 'text-tint' : 'text-muted'}`}>
                <Icon />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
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
    const t = window.setTimeout(pop, 3500);
    return () => window.clearTimeout(t);
  }, [newBadges, pop, soundOn]);
  if (!newBadges.length) return null;
  const b = badgeById(newBadges[0]);
  return (
    <div className="fixed top-3 inset-x-0 z-[60] pt-safe flex justify-center px-4 pointer-events-none">
      <div className="bg-surface rounded-full shadow-[0_6px_24px_rgba(0,0,0,0.15)] px-4 py-2.5 flex items-center gap-3 animate-slideUp">
        <span className="text-xl leading-none">{b.icon}</span>
        <div className="leading-tight"><div className="text-footnote text-muted">Achievement</div><div className="text-subhead font-semibold">{b.title}</div></div>
      </div>
    </div>
  );
}

