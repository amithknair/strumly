import { useState } from 'react';
import { useStore } from '../lib/store';
import type { Goal, GuitarType, Minutes, Theme, Handedness } from '../lib/types';
import { PageHeader, Group, Row, Toggle, Modal, Segmented } from '../components/ui';
import { levelForXp } from '../lib/gamification';
import { LEVELS } from '../data/curriculum';

const GOALS: { v: Goal; label: string }[] = [
  { v: 'songs', label: 'Play favourite songs' }, { v: 'scratch', label: 'Learn from scratch' }, { v: 'fingers', label: 'Finger technique' }, { v: 'chords', label: 'Chords and strumming' }, { v: 'lead', label: 'Lead and solos' }, { v: 'advanced', label: 'Advanced playing' },
];
const GUITARS: { v: GuitarType; label: string }[] = [{ v: 'acoustic', label: 'Acoustic' }, { v: 'electric', label: 'Electric' }, { v: 'classical', label: 'Classical' }, { v: 'none', label: 'None yet' }];

export function Profile() {
  const s = useStore();
  const p = s.profile!;
  const lvl = levelForXp(s.xp);
  const [confirm, setConfirm] = useState<'progress' | 'all' | null>(null);
  const [sheet, setSheet] = useState<'goals' | 'guitar' | 'minutes' | 'level' | null>(null);
  const update = (patch: Partial<typeof p>) => s.setProfile({ ...p, ...patch });

  return (
    <div>
      <PageHeader title="Profile" />
      <div className="card p-4 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-tint text-white text-title2 font-semibold flex items-center justify-center">{p.name[0]?.toUpperCase()}</div>
        <div className="flex-1 min-w-0">
          <input value={p.name} onChange={(e) => update({ name: e.target.value })} className="bg-transparent text-headline font-semibold outline-none w-full" maxLength={24} aria-label="Name" />
          <div className="text-footnote text-muted">Level {lvl.level} · {lvl.title} · {s.xp} XP</div>
        </div>
      </div>

      <Group>
        <Row to="/profile/achievements" title="Progress and achievements" subtitle={`${s.streak}-day streak · ${Object.keys(s.badges).length} achievements`} chevron />
      </Group>

      <Group title="Learning">
        <Row onClick={() => setSheet('minutes')} title="Daily goal" trailing={`${p.dailyMinutes} min`} chevron />
        <Row onClick={() => setSheet('goals')} title="Goals" trailing={`${p.goals.length}`} chevron />
        <Row onClick={() => setSheet('guitar')} title="Guitar" trailing={GUITARS.find((g) => g.v === p.guitar)?.label} chevron />
        <Row onClick={() => setSheet('level')} title="Start level" trailing={`Level ${s.startLevel}`} chevron />
        <div className="row"><span className="flex-1">Left-handed</span><Toggle on={p.handedness === 'left'} onChange={(v) => update({ handedness: (v ? 'left' : 'right') as Handedness })} /></div>
      </Group>

      <Group title="Appearance">
        <div className="p-3"><Segmented value={s.theme} onChange={(v: Theme) => s.setTheme(v)} options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'Automatic' }]} /></div>
        <div className="row"><span className="flex-1">Sounds</span><Toggle on={s.soundOn} onChange={s.setSound} /></div>
      </Group>

      <Group title="Microphone" footer="Exercises listen to your guitar and grade what you play: pitch, chords and timing. You can also switch it on or off inside any exercise. Audio is analysed on this device and never recorded or sent anywhere.">
        <div className="row"><span className="flex-1">Microphone feedback</span><Toggle on={s.micOn} onChange={s.setMic} /></div>
      </Group>

      <Group title="Data" footer="Everything is stored on this device. Nothing is sent anywhere.">
        <Row onClick={() => { const blob = new Blob([JSON.stringify(useStore.getState(), null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'strumly-progress.json'; a.click(); }} title={<span className="text-tint">Export progress</span>} />
        <Row onClick={() => setConfirm('progress')} title={<span className="text-sys-red">Reset progress</span>} />
        <Row onClick={() => setConfirm('all')} title={<span className="text-sys-red">Reset everything</span>} />
      </Group>

      <Modal open={sheet === 'minutes'} onClose={() => setSheet(null)} title="Daily goal">
        <div className="card overflow-hidden -m-1">{([5, 10, 15, 20, 30] as Minutes[]).map((m) => <Row key={m} onClick={() => { update({ dailyMinutes: m }); setSheet(null); }} title={`${m} minutes`} trailing={p.dailyMinutes === m ? <span className="text-tint">✓</span> : undefined} />)}</div>
      </Modal>
      <Modal open={sheet === 'goals'} onClose={() => setSheet(null)} title="Goals">
        <div className="card overflow-hidden -m-1">{GOALS.map((g) => { const on = p.goals.includes(g.v); return <Row key={g.v} onClick={() => update({ goals: on ? p.goals.filter((x) => x !== g.v) : [...p.goals, g.v] })} title={g.label} trailing={on ? <span className="text-tint">✓</span> : undefined} />; })}</div>
      </Modal>
      <Modal open={sheet === 'guitar'} onClose={() => setSheet(null)} title="Guitar">
        <div className="card overflow-hidden -m-1">{GUITARS.map((g) => <Row key={g.v} onClick={() => { update({ guitar: g.v }); setSheet(null); }} title={g.label} trailing={p.guitar === g.v ? <span className="text-tint">✓</span> : undefined} />)}</div>
      </Modal>
      <Modal open={sheet === 'level'} onClose={() => setSheet(null)} title="Start level">
        <p className="text-footnote text-muted mb-3">Levels below the start level stay open for review.</p>
        <div className="card overflow-hidden -m-1">{LEVELS.map((l) => <Row key={l.id} onClick={() => { useStore.setState({ startLevel: l.number }); setSheet(null); }} title={`Level ${l.number} · ${l.title}`} trailing={s.startLevel === l.number ? <span className="text-tint">✓</span> : undefined} />)}</div>
      </Modal>
      <Modal open={!!confirm} onClose={() => setConfirm(null)} title={confirm === 'all' ? 'Reset everything?' : 'Reset progress?'}>
        <p className="text-subhead text-muted">{confirm === 'all' ? 'Removes your profile, progress, XP, achievements and streak, and returns to setup.' : 'Clears lessons, XP, achievements, streak and history. Keeps your profile and preferences.'} This cannot be undone.</p>
        <div className="flex flex-col gap-2 mt-5"><button onClick={() => { if (confirm === 'all') s.resetAll(); else s.resetProgress(); setConfirm(null); }} className="btn bg-sys-red text-white w-full">Reset</button><button onClick={() => setConfirm(null)} className="btn-ghost w-full">Cancel</button></div>
      </Modal>
    </div>
  );
}
