import { useState } from 'react';
import { Logo } from '../components/Logo';
import { GuitarArt } from '../components/Art';
import { useStore } from '../lib/store';
import type { Experience, Goal, GuitarType, Minutes } from '../lib/types';
import { PLACEMENT_QUESTIONS } from '../data/curriculum';
import { ProgressBar, Row } from '../components/ui';
import { IconBack, IconCheck } from '../components/Icons';

const EXPERIENCE: { v: Experience; label: string; sub: string }[] = [
  { v: 'beginner', label: 'Complete beginner', sub: 'I have never played' },
  { v: 'basics', label: 'Know a few basics', sub: 'I can hold it and pluck a little' },
  { v: 'chords', label: 'Can play basic chords', sub: 'A few open chords and strums' },
  { v: 'intermediate', label: 'Intermediate', sub: 'Barre chords, some scales' },
  { v: 'advanced', label: 'Advanced', sub: 'Lead, theory, improvisation' },
];
const GUITARS: { v: GuitarType; label: string }[] = [{ v: 'acoustic', label: 'Acoustic guitar' }, { v: 'electric', label: 'Electric guitar' }, { v: 'classical', label: 'Classical guitar' }, { v: 'none', label: "I don't have one yet" }];
const GOALS: { v: Goal; label: string }[] = [
  { v: 'songs', label: 'Play my favourite songs' }, { v: 'scratch', label: 'Learn guitar from scratch' }, { v: 'fingers', label: 'Improve my finger technique' }, { v: 'chords', label: 'Learn chords and strumming' }, { v: 'lead', label: 'Lead guitar and solos' }, { v: 'advanced', label: 'Become an advanced guitarist' },
];
const MINUTES: Minutes[] = [5, 10, 15, 20, 30];
const Tick = () => <IconCheck className="text-tint" size={18} />;

export function Onboarding() {
  const setProfile = useStore((s) => s.setProfile);
  const finish = useStore((s) => s.finishOnboarding);
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [exp, setExp] = useState<Experience | null>(null);
  const [guitar, setGuitar] = useState<GuitarType | null>(null);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [mins, setMins] = useState<Minutes | null>(null);
  const [pi, setPi] = useState(0);
  const [pScore, setPScore] = useState<Record<number, number>>({});
  const [pPicked, setPPicked] = useState<number | null>(null);

  const needsPlacement = exp !== null && exp !== 'beginner';
  const totalSteps = needsPlacement ? 7 : 6;

  const computeStart = () => {
    if (!needsPlacement) return 1;
    const byLevel: Record<number, { ok: number; n: number }> = {};
    PLACEMENT_QUESTIONS.forEach((q, i) => { byLevel[q.level] ??= { ok: 0, n: 0 }; byLevel[q.level].n++; if (pScore[i]) byLevel[q.level].ok++; });
    let start = 1;
    for (const lvl of [1, 2, 3, 4, 5]) { const r = byLevel[lvl]; if (r && r.ok / r.n >= 0.7) start = lvl + 1; else break; }
    const cap: Record<Experience, number> = { beginner: 1, basics: 1, chords: 2, intermediate: 3, advanced: 5 };
    return Math.min(start, cap[exp!], 5);
  };
  const complete = () => {
    setProfile({ name: name.trim() || 'Learner', experience: exp!, guitar: guitar!, goals, dailyMinutes: mins!, handedness: 'right', createdAt: new Date().toISOString() });
    finish(computeStart(), needsPlacement);
  };

  if (step === 0)
    return (
      <div className="min-h-full flex flex-col items-center justify-center text-center px-6 max-w-sm mx-auto pt-safe pb-safe">
        <Logo size={26} />
        <GuitarArt className="w-full max-w-[320px] mt-10 text-ink" />
        <h1 className="h1 mt-8">Your guitar journey starts here</h1>
        <p className="text-subhead text-muted mt-2">Learn step by step, practise with interactive exercises and play real songs.</p>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="input text-center mt-8" maxLength={24} />
        <button onClick={() => setStep(1)} className="btn-primary w-full mt-3">Get started</button>
      </div>
    );

  const q = PLACEMENT_QUESTIONS[pi];
  const placementDone = pi >= PLACEMENT_QUESTIONS.length;
  const start = computeStart();
  const levelNames = ['Foundations', 'Elementary', 'Intermediate', 'Advanced', 'Expert'];

  const content: Record<number, { title: string; sub?: string; body: React.ReactNode; canNext: boolean; next?: string }> = {
    1: { title: 'How much have you played?', sub: 'Your path is built around this.', canNext: !!exp,
      body: <div className="card overflow-hidden">{EXPERIENCE.map((o) => <Row key={o.v} onClick={() => setExp(o.v)} title={o.label} subtitle={o.sub} trailing={exp === o.v ? <Tick /> : undefined} />)}</div> },
    2: { title: 'Which guitar do you have?', sub: 'Everything works on any six-string guitar.', canNext: !!guitar,
      body: <><div className="card overflow-hidden">{GUITARS.map((o) => <Row key={o.v} onClick={() => setGuitar(o.v)} title={o.label} trailing={guitar === o.v ? <Tick /> : undefined} />)}</div>{guitar === 'none' && <p className="text-footnote text-muted px-4 mt-2">You can learn theory, chords and rhythm now. The tuner and chord library will be ready when your guitar arrives.</p>}</> },
    3: { title: 'What are your goals?', sub: 'Choose as many as you like.', canNext: goals.length > 0,
      body: <div className="card overflow-hidden">{GOALS.map((o) => { const on = goals.includes(o.v); return <Row key={o.v} onClick={() => setGoals((g) => (on ? g.filter((x) => x !== o.v) : [...g, o.v]))} title={o.label} trailing={on ? <Tick /> : undefined} />; })}</div> },
    4: { title: 'How much time each day?', sub: 'Short daily sessions beat long weekly ones.', canNext: !!mins,
      body: <div className="card overflow-hidden">{MINUTES.map((m) => <Row key={m} onClick={() => setMins(m)} title={`${m} minutes`} trailing={mins === m ? <Tick /> : undefined} />)}</div> },
    5: needsPlacement ? { title: 'Quick placement check', sub: 'A few questions so we start you in the right place. Foundations are never skipped without checking.', canNext: placementDone, next: 'See my path',
      body: !placementDone ? (
        <div className="card p-4" key={pi}>
          <div className="text-footnote text-muted mb-1">Question {pi + 1} of {PLACEMENT_QUESTIONS.length}</div>
          <div className="h3 mb-3">{q.q}</div>
          <div className="grid gap-2">
            {q.options.map((o, k) => {
              let cls = 'bg-fill';
              if (pPicked !== null) cls = k === q.answer ? 'bg-sys-green text-white' : k === pPicked ? 'bg-sys-red text-white' : 'bg-fill text-muted';
              return <button key={k} disabled={pPicked !== null} onClick={() => { setPPicked(k); setPScore((s) => ({ ...s, [pi]: k === q.answer ? 1 : 0 })); }} className={`rounded-[10px] px-4 py-3 text-left text-body transition ${cls}`}>{o}</button>;
            })}
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => setPi(PLACEMENT_QUESTIONS.length)} className="btn-outline flex-1 !h-[44px]">Skip the rest</button>
            {pPicked !== null && <button onClick={() => { setPi(pi + 1); setPPicked(null); }} className="btn-primary flex-1 !h-[44px]">Next</button>}
          </div>
        </div>
      ) : <div className="card p-4 text-center"><div className="h3">Placement complete</div><p className="text-subhead text-muted">{Object.values(pScore).filter(Boolean).length} of {PLACEMENT_QUESTIONS.length} correct.</p></div> }
      : { title: '', body: null, canNext: true },
  };
  const finalStep = needsPlacement ? 6 : 5;
  const isFinal = step === finalStep;
  const c = isFinal
    ? { title: `Your path is ready${name.trim() ? `, ${name.trim()}` : ''}`, sub: undefined, canNext: true, next: 'Start learning',
        body: (
          <div className="card overflow-hidden">
            <div className="row"><span className="flex-1">Starting level</span><span className="text-muted">Level {start} · {levelNames[start - 1]}</span></div>
            <div className="row"><span className="flex-1">Daily goal</span><span className="text-muted">{mins} minutes</span></div>
            <div className="row"><span className="flex-1">Guitar</span><span className="text-muted">{GUITARS.find((g) => g.v === guitar)?.label}</span></div>
            <div className="row"><span className="flex-1">Goals</span><span className="text-muted text-right">{goals.length} selected</span></div>
          </div>
        ) }
    : content[step];

  return (
    <div className="min-h-full flex flex-col max-w-[640px] mx-auto px-4 pt-safe pb-safe">
      <div className="pt-4 flex items-center gap-3">
        <button onClick={() => setStep((x) => x - 1)} className="text-tint flex items-center -ml-1" aria-label="Back"><IconBack /></button>
        <ProgressBar value={step / totalSteps} className="flex-1" />
        <span className="text-footnote text-muted tabular-nums">{step}/{totalSteps - 1}</span>
      </div>
      <div className="flex-1 pt-6 animate-slideUp" key={step}>
        <h1 className="text-title1 font-bold tracking-tight">{c.title}</h1>
        {c.sub && <p className="text-subhead text-muted mt-1 mb-5">{c.sub}</p>}
        {!c.sub && <div className="mb-5" />}
        {c.body}
        {isFinal && start === 1 && <p className="text-footnote text-muted px-4 mt-2">We start from the absolute basics. Nothing is assumed.</p>}
        {isFinal && start > 1 && <p className="text-footnote text-muted px-4 mt-2">Levels below {start} stay open so you can review any time.</p>}
      </div>
      <div className="py-6">
        <button disabled={!c.canNext} onClick={isFinal ? complete : () => setStep((x) => x + 1)} className="btn-primary w-full">{c.next ?? 'Continue'}</button>
      </div>
    </div>
  );
}
