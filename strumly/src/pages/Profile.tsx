import { useState } from 'react';
import { useStore } from '../lib/store';
import type { Goal, GuitarType, Minutes, Theme, Handedness, Experience } from '../lib/types';
import { PageHeader, Segmented, Modal } from '../components/ui';
import { levelForXp } from '../lib/gamification';
import { LEVELS } from '../data/curriculum';

const GOALS: { v: Goal; label: string }[] = [
  { v: 'songs', label: '🎤 Favourite songs' }, { v: 'scratch', label: '🌱 From scratch' }, { v: 'fingers', label: '🤌 Finger technique' }, { v: 'chords', label: '🎶 Chords & strumming' }, { v: 'lead', label: '⚡ Lead & solos' }, { v: 'advanced', label: '👑 Advanced' },
];

export function Profile() {
  const s = useStore();
  const p = s.profile!;
  const lvl = levelForXp(s.xp);
  const [confirm, setConfirm] = useState<'progress' | 'all' | null>(null);
  const update = (patch: Partial<typeof p>) => s.setProfile({ ...p, ...patch });
  const recent = [...s.sessions].reverse().slice(0, 12);

  return (
    <div>
      <PageHeader title="Profile" subtitle="Your details, learning preferences, history and settings." />
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="space-y-4 lg:col-span-2">
          <div className="card p-5 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-purple text-white text-3xl font-black flex items-center justify-center">{p.name[0]?.toUpperCase()}</div>
            <div className="flex-1">
              <input value={p.name} onChange={(e) => update({ name: e.target.value })} className="input font-black text-lg" maxLength={24} />
              <div className="text-sm text-muted font-semibold mt-1">Level {lvl.level} · {lvl.title} · {s.xp} XP · member since {new Date(p.createdAt).toLocaleDateString()}</div>
            </div>
          </div>

          <div className="card p-5 space-y-5">
            <div className="h3">Learning preferences</div>
            <Field label="Daily goal">
              <div className="flex gap-2">{([5, 10, 15, 20, 30] as Minutes[]).map((m) => <button key={m} onClick={() => update({ dailyMinutes: m })} className={`flex-1 py-2 rounded-xl font-black ${p.dailyMinutes === m ? 'bg-brand-orange text-white' : 'bg-surface2'}`}>{m}<span className="text-[10px] font-bold block opacity-70">min</span></button>)}</div>
            </Field>
            <Field label="Goals">
              <div className="flex gap-2 flex-wrap">{GOALS.map((g) => { const on = p.goals.includes(g.v); return <button key={g.v} onClick={() => update({ goals: on ? p.goals.filter((x) => x !== g.v) : [...p.goals, g.v] })} className={`chip text-sm ${on ? 'bg-brand-purple text-white' : 'bg-surface2'}`}>{g.label}</button>; })}</div>
            </Field>
            <Field label="Guitar">
              <Segmented value={p.guitar} onChange={(v: GuitarType) => update({ guitar: v })} options={[{ value: 'acoustic', label: 'Acoustic' }, { value: 'electric', label: 'Electric' }, { value: 'classical', label: 'Classical' }, { value: 'none', label: 'None yet' }]} />
            </Field>
            <Field label="Experience (self-reported)">
              <select value={p.experience} onChange={(e) => update({ experience: e.target.value as Experience })} className="input w-auto font-bold">
                <option value="beginner">Complete beginner</option><option value="basics">Know a few basics</option><option value="chords">Can play basic chords</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option>
              </select>
            </Field>
            <Field label="Handedness · flips chord diagrams and fretboards">
              <Segmented value={p.handedness} onChange={(v: Handedness) => update({ handedness: v })} options={[{ value: 'right', label: 'Right-handed' }, { value: 'left', label: 'Left-handed' }]} />
            </Field>
            <Field label="Curriculum start level">
              <div className="flex gap-2 flex-wrap">{LEVELS.map((l) => <button key={l.id} onClick={() => useStore.setState({ startLevel: l.number })} className={`chip text-sm ${s.startLevel === l.number ? 'bg-brand-orange text-white' : 'bg-surface2'}`}>L{l.number} {l.title}</button>)}</div>
              <p className="text-xs text-muted font-semibold mt-1">Modules below the start level stay unlocked for review. Raising it unlocks that level's first module immediately.</p>
            </Field>
          </div>

          <div className="card p-5">
            <div className="h3 mb-3">Recent activity</div>
            {recent.length === 0 ? <p className="text-muted font-semibold">No sessions yet – your first lesson is waiting on the Home tab.</p> : (
              <ul className="divide-y divide-line">
                {recent.map((r, i) => (
                  <li key={i} className="py-2.5 flex items-center gap-3 text-sm">
                    <span className="text-lg">{{ lesson: '📚', practice: '🎯', challenge: '🕹️', assessment: '🏁', tool: '🧰' }[r.kind]}</span>
                    <div className="flex-1 min-w-0"><div className="font-extrabold truncate">{r.label}</div><div className="text-xs text-muted font-semibold">{r.date} · {r.minutes} min</div></div>
                    <span className="chip bg-brand-yellow/30 text-brand-navy dark:text-brand-yellow">+{r.xp} XP</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5 space-y-4">
            <div className="h3">Settings</div>
            <Field label="Theme">
              <Segmented value={s.theme} onChange={(v: Theme) => s.setTheme(v)} options={[{ value: 'light', label: '☀️ Light' }, { value: 'dark', label: '🌙 Dark' }, { value: 'system', label: 'Auto' }]} />
            </Field>
            <label className="flex items-center justify-between cursor-pointer"><div><div className="font-extrabold">Sounds</div><div className="text-xs text-muted font-semibold">Chord playback, clicks and feedback blips.</div></div><input type="checkbox" checked={s.soundOn} onChange={(e) => s.setSound(e.target.checked)} className="w-5 h-5 accent-brand-orange" /></label>
          </div>
          <div className="card p-5 space-y-3">
            <div className="h3">Data</div>
            <p className="text-xs text-muted font-semibold">Everything is stored privately in this browser. Nothing is sent to a server.</p>
            <button onClick={() => { const blob = new Blob([JSON.stringify(useStore.getState(), null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'strumly-progress.json'; a.click(); }} className="btn-ghost w-full">⬇ Export progress (JSON)</button>
            <button onClick={() => setConfirm('progress')} className="btn-outline w-full text-brand-red border-brand-red/40">Reset progress</button>
            <button onClick={() => setConfirm('all')} className="btn-outline w-full text-brand-red border-brand-red/40">Reset everything</button>
          </div>
          <div className="card p-5 text-center">
            <div className="text-xs font-bold text-muted">Strumly · Learn. Practice. Play.</div>
            <div className="text-[11px] text-muted font-semibold mt-1">v1.0 · Made for guitarists at every level</div>
          </div>
        </div>
      </div>
      <Modal open={!!confirm} onClose={() => setConfirm(null)} title={confirm === 'all' ? 'Reset everything?' : 'Reset progress?'}>
        <p className="font-semibold text-muted">{confirm === 'all' ? 'This removes your profile, progress, XP, badges and streak, and returns you to onboarding.' : 'This clears lessons, XP, badges, streak and history but keeps your profile and preferences.'} This cannot be undone.</p>
        <div className="flex gap-2 mt-5"><button onClick={() => setConfirm(null)} className="btn-ghost flex-1">Cancel</button><button onClick={() => { if (confirm === 'all') s.resetAll(); else s.resetProgress(); setConfirm(null); }} className="btn bg-brand-red text-white flex-1">Yes, reset</button></div>
      </Modal>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><div className="label mb-2">{label}</div>{children}</div>;
}
