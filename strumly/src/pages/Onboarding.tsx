import { useState } from 'react';
import { Logo, PickMark } from '../components/Logo';
import { useStore } from '../lib/store';
import type { Experience, Goal, GuitarType, Minutes } from '../lib/types';
import { PLACEMENT_QUESTIONS } from '../data/curriculum';
import { ProgressBar } from '../components/ui';
import { blip } from '../lib/audio';

const EXPERIENCE: { v: Experience; label: string; sub: string; icon: string }[] = [
  { v: 'beginner', label: 'Complete beginner', sub: 'I have never played', icon: '🌱' },
  { v: 'basics', label: 'Know a few basics', sub: 'I can hold it and pluck a bit', icon: '🙂' },
  { v: 'chords', label: 'Can play basic chords', sub: 'A few open chords and strums', icon: '🖐️' },
  { v: 'intermediate', label: 'Intermediate player', sub: 'Barre chords, some scales', icon: '🎸' },
  { v: 'advanced', label: 'Advanced player', sub: 'Lead, theory, improvisation', icon: '🔥' },
];
const GUITARS: { v: GuitarType; label: string; icon: string }[] = [
  { v: 'acoustic', label: 'Acoustic guitar', icon: '🪕' },
  { v: 'electric', label: 'Electric guitar', icon: '🎸' },
  { v: 'classical', label: 'Classical guitar', icon: '🎻' },
  { v: 'none', label: "I don't have one yet", icon: '🛒' },
];
const GOALS: { v: Goal; label: string; icon: string }[] = [
  { v: 'songs', label: 'Play my favourite songs', icon: '🎤' },
  { v: 'scratch', label: 'Learn guitar from scratch', icon: '🌱' },
  { v: 'fingers', label: 'Improve my finger technique', icon: '🤌' },
  { v: 'chords', label: 'Learn chords and strumming', icon: '🎶' },
  { v: 'lead', label: 'Lead guitar and solos', icon: '⚡' },
  { v: 'advanced', label: 'Become an advanced guitarist', icon: '👑' },
];
const MINUTES: Minutes[] = [5, 10, 15, 20, 30];

export function Onboarding() {
  const setProfile = useStore((s) => s.setProfile);
  const finish = useStore((s) => s.finishOnboarding);
  const soundOn = useStore((s) => s.soundOn);
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [exp, setExp] = useState<Experience | null>(null);
  const [guitar, setGuitar] = useState<GuitarType | null>(null);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [mins, setMins] = useState<Minutes | null>(null);
  // placement
  const [pi, setPi] = useState(0);
  const [pScore, setPScore] = useState<Record<number, number>>({});
  const [pPicked, setPPicked] = useState<number | null>(null);

  const needsPlacement = exp !== null && exp !== 'beginner';
  const totalSteps = needsPlacement ? 7 : 6;

  const next = () => { if (soundOn) blip('tap'); setStep((s) => s + 1); };

  const computeStart = () => {
    if (!needsPlacement) return 1;
    // per-level accuracy; start at the first level where accuracy < 70%
    const byLevel: Record<number, { ok: number; n: number }> = {};
    PLACEMENT_QUESTIONS.forEach((q, i) => {
      byLevel[q.level] ??= { ok: 0, n: 0 };
      byLevel[q.level].n++;
      if (pScore[i]) byLevel[q.level].ok++;
    });
    let start = 1;
    for (const lvl of [1, 2, 3, 4, 5]) {
      const r = byLevel[lvl];
      if (r && r.ok / r.n >= 0.7) start = lvl + 1; else break;
    }
    // cap by self-reported experience so nobody skips too far
    const cap: Record<Experience, number> = { beginner: 1, basics: 1, chords: 2, intermediate: 3, advanced: 5 };
    return Math.min(start, cap[exp!], 5);
  };

  const complete = () => {
    const start = computeStart();
    setProfile({ name: name.trim() || 'Learner', experience: exp!, guitar: guitar!, goals, dailyMinutes: mins!, handedness: 'right', createdAt: new Date().toISOString() });
    finish(start, needsPlacement);
  };


  if (step === 0)
    return (
      <div className="min-h-full flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-brand-cream to-white dark:from-brand-navy dark:to-[#0f1524]">
        <div className="animate-pop"><PickMark size={120} /></div>
        <h1 className="h1 mt-6">Your guitar journey<br /><span className="text-brand-orange">starts here!</span></h1>
        <p className="text-muted font-semibold mt-3 max-w-sm">Strumly is your personal guitar tutor. Learn step by step, practise with interactive exercises and play real songs.</p>
        <div className="mt-8 w-full max-w-sm space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="What should we call you?" className="input text-center text-lg font-bold" maxLength={24} />
          <button onClick={next} className="btn-primary w-full h-12 text-lg">Let's go 🎸</button>
        </div>
        <div className="mt-6 text-xs font-bold text-muted">Learn. Practice. Play.</div>
      </div>
    );

  if (step === 1)
    return (
      <StepShell step={step} totalSteps={totalSteps} onBack={() => setStep((x) => x - 1)} canNext={!!exp} onNext={next}>
        <h2 className="h1">How much guitar<br />have you played?</h2>
        <p className="text-muted font-semibold mt-2 mb-5">We will build your learning path around this.</p>
        <div className="space-y-2">
          {EXPERIENCE.map((o) => (
            <button key={o.v} onClick={() => setExp(o.v)} className={`w-full card p-4 flex items-center gap-4 text-left transition ${exp === o.v ? 'border-brand-orange ring-2 ring-brand-orange/40' : 'hover:border-brand-orange/40'}`}>
              <span className="text-3xl">{o.icon}</span>
              <span><span className="font-extrabold block">{o.label}</span><span className="text-sm text-muted font-semibold">{o.sub}</span></span>
            </button>
          ))}
        </div>
      </StepShell>
    );

  if (step === 2)
    return (
      <StepShell step={step} totalSteps={totalSteps} onBack={() => setStep((x) => x - 1)} canNext={!!guitar} onNext={next}>
        <h2 className="h1">What guitar do you have?</h2>
        <p className="text-muted font-semibold mt-2 mb-5">Everything in Strumly works on any six-string guitar.</p>
        <div className="grid grid-cols-2 gap-3">
          {GUITARS.map((o) => (
            <button key={o.v} onClick={() => setGuitar(o.v)} className={`card p-5 flex flex-col items-center gap-2 transition ${guitar === o.v ? 'border-brand-orange ring-2 ring-brand-orange/40' : 'hover:border-brand-orange/40'}`}>
              <span className="text-4xl">{o.icon}</span>
              <span className="font-extrabold text-center text-sm">{o.label}</span>
            </button>
          ))}
        </div>
        {guitar === 'none' && <p className="mt-4 text-sm font-semibold text-muted card p-3">No problem – you can learn the theory, chords and rhythm exercises now, and the tuner and chord library will be ready when your guitar arrives. A beginner acoustic or electric with light strings is a great first choice.</p>}
      </StepShell>
    );

  if (step === 3)
    return (
      <StepShell step={step} totalSteps={totalSteps} onBack={() => setStep((x) => x - 1)} canNext={goals.length > 0} onNext={next}>
        <h2 className="h1">What are your goals?</h2>
        <p className="text-muted font-semibold mt-2 mb-5">Pick as many as you like.</p>
        <div className="grid grid-cols-2 gap-3">
          {GOALS.map((o) => {
            const on = goals.includes(o.v);
            return (
              <button key={o.v} onClick={() => setGoals((g) => (on ? g.filter((x) => x !== o.v) : [...g, o.v]))} className={`card p-4 flex flex-col items-start gap-2 text-left transition ${on ? 'border-brand-purple ring-2 ring-brand-purple/40 bg-brand-purple/5' : 'hover:border-brand-purple/40'}`}>
                <span className="text-3xl">{o.icon}</span>
                <span className="font-extrabold text-sm">{o.label}</span>
              </button>
            );
          })}
        </div>
      </StepShell>
    );

  if (step === 4)
    return (
      <StepShell step={step} totalSteps={totalSteps} onBack={() => setStep((x) => x - 1)} canNext={!!mins} onNext={next}>
        <h2 className="h1">How much time each day?</h2>
        <p className="text-muted font-semibold mt-2 mb-5">Short daily sessions beat long weekly ones. You can change this later.</p>
        <div className="grid grid-cols-5 gap-2">
          {MINUTES.map((m) => (
            <button key={m} onClick={() => setMins(m)} className={`card py-5 flex flex-col items-center transition ${mins === m ? 'border-brand-orange ring-2 ring-brand-orange/40 bg-brand-orange text-white' : 'hover:border-brand-orange/40'}`}>
              <span className="text-2xl font-black">{m}</span>
              <span className={`text-[10px] font-bold ${mins === m ? 'text-white/80' : 'text-muted'}`}>min</span>
            </button>
          ))}
        </div>
        {mins && <p className="mt-5 card p-4 text-sm font-semibold text-muted">{mins} minutes a day is {mins >= 20 ? 'a serious commitment – expect fast progress.' : mins >= 10 ? 'the sweet spot for steady progress.' : 'enough for one lesson or a focused drill a day. Consistency is what matters.'}</p>}
      </StepShell>
    );

  if (step === 5 && needsPlacement) {
    const q = PLACEMENT_QUESTIONS[pi];
    const done = pi >= PLACEMENT_QUESTIONS.length;
    return (
      <StepShell step={step} totalSteps={totalSteps} onBack={() => setStep((x) => x - 1)} canNext={done} onNext={next} nextLabel="See my learning path">
        <h2 className="h1">Quick placement check</h2>
        <p className="text-muted font-semibold mt-2 mb-5">A few questions so we start you in the right place – we never skip foundations without checking.</p>
        {!done ? (
          <div className="card p-5" key={pi}>
            <div className="text-xs font-bold text-muted mb-2">Question {pi + 1} of {PLACEMENT_QUESTIONS.length}</div>
            <div className="h3 mb-4">{q.q}</div>
            <div className="grid gap-2">
              {q.options.map((o, k) => {
                let cls = 'bg-surface2 hover:bg-line/60';
                if (pPicked !== null) cls = k === q.answer ? 'bg-brand-green text-white' : k === pPicked ? 'bg-brand-red text-white' : 'bg-surface2 text-muted';
                return (
                  <button key={k} disabled={pPicked !== null} onClick={() => { setPPicked(k); setPScore((s) => ({ ...s, [pi]: k === q.answer ? 1 : 0 })); if (soundOn) blip(k === q.answer ? 'ok' : 'bad'); }} className={`rounded-xl px-4 py-3 font-bold text-left transition ${cls}`}>{o}</button>
                );
              })}
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => { setPi(PLACEMENT_QUESTIONS.length); }} className="btn-ghost text-sm">I don't know – skip the rest</button>
              {pPicked !== null && <button onClick={() => { setPi(pi + 1); setPPicked(null); }} className="btn-primary flex-1">Next</button>}
            </div>
          </div>
        ) : (
          <div className="card p-6 text-center animate-pop">
            <div className="text-5xl mb-2">✅</div>
            <div className="h3">Placement complete</div>
            <p className="text-muted font-semibold">You answered {Object.values(pScore).filter(Boolean).length} of {PLACEMENT_QUESTIONS.length} correctly.</p>
          </div>
        )}
      </StepShell>
    );
  }

  // final step
  const start = computeStart();
  const levelNames = ['Foundations', 'Elementary', 'Intermediate', 'Advanced', 'Expert'];
  return (
    <StepShell step={step} totalSteps={totalSteps} onBack={() => setStep((x) => x - 1)} canNext onNext={complete} nextLabel="Start learning 🎸">
      <div className="text-center">
        <div className="animate-pop inline-block"><PickMark size={88} /></div>
        <h2 className="h1 mt-4">Your path is ready, {name.trim() || 'friend'}!</h2>
        <p className="text-muted font-semibold mt-2">Here is your personalised plan.</p>
      </div>
      <div className="card p-5 mt-6 space-y-4">
        <Row icon="🚀" label="Starting level" value={`Level ${start} · ${levelNames[start - 1]}`} sub={start === 1 ? 'We start from the absolute basics – nothing is assumed.' : `Levels below ${start} stay unlocked so you can review any time.`} />
        <Row icon="⏱️" label="Daily goal" value={`${mins} minutes`} sub="Lessons and drills are sized to fit." />
        <Row icon="🎯" label="Focus" value={goals.map((g) => GOALS.find((x) => x.v === g)!.label).join(' · ')} sub="Practice recommendations are tuned to these." />
        <Row icon={GUITARS.find((g) => g.v === guitar)?.icon ?? '🎸'} label="Guitar" value={GUITARS.find((g) => g.v === guitar)?.label ?? ''} />
      </div>
    </StepShell>
  );
}

function StepShell({ children, canNext, onNext, nextLabel = 'Continue', step, totalSteps, onBack }: { children: React.ReactNode; canNext: boolean; onNext: () => void; nextLabel?: string; step: number; totalSteps: number; onBack: () => void }) {
  return (
    <div className="min-h-full flex flex-col bg-bg">
      <div className="px-5 pt-5 flex items-center justify-between max-w-xl mx-auto w-full">
        <Logo size={32} />
        <span className="text-xs font-bold text-muted">Step {Math.min(step + 1, totalSteps)} of {totalSteps}</span>
      </div>
      <div className="px-5 max-w-xl mx-auto w-full mt-3"><ProgressBar value={(step + 1) / totalSteps} /></div>
      <div className="flex-1 px-5 py-6 max-w-xl mx-auto w-full animate-slideUp" key={step}>{children}</div>
      <div className="px-5 pb-8 max-w-xl mx-auto w-full flex gap-2">
        {step > 0 && <button onClick={onBack} className="btn-ghost">Back</button>}
        <button disabled={!canNext} onClick={onNext} className="btn-primary flex-1 h-12">{nextLabel}</button>
      </div>
    </div>
  );
}

function Row({ icon, label, value, sub }: { icon: string; label: string; value: string; sub?: string }) {
  return (
    <div className="flex gap-3">
      <div className="text-2xl w-10 h-10 rounded-xl bg-surface2 flex items-center justify-center shrink-0">{icon}</div>
      <div>
        <div className="label">{label}</div>
        <div className="font-extrabold">{value}</div>
        {sub && <div className="text-xs text-muted font-semibold">{sub}</div>}
      </div>
    </div>
  );
}
