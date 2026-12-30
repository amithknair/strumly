import { useEffect, useRef, useState } from 'react';
import { Metronome } from '../../lib/audio';
import { useStore } from '../../lib/store';

const PRESETS = [{ l: 'Largo', b: 50 }, { l: 'Adagio', b: 70 }, { l: 'Andante', b: 90 }, { l: 'Moderato', b: 110 }, { l: 'Allegro', b: 130 }, { l: 'Presto', b: 170 }];

export function MetronomeTool() {
  const [bpm, setBpm] = useState(80);
  const [beats, setBeats] = useState(4);
  const [sub, setSub] = useState(1);
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(-1);
  const [subBeat, setSubBeat] = useState(0);
  const [tapTimes, setTapTimes] = useState<number[]>([]);
  const [trainer, setTrainer] = useState(false);
  const [trainerStep, setTrainerStep] = useState(5);
  const [trainerBars, setTrainerBars] = useState(4);
  const metro = useRef<Metronome | null>(null);
  const barCount = useRef(0);
  const markToolUsed = useStore((s) => s.markToolUsed);
  const logSession = useStore((s) => s.logSession);
  const startedAt = useRef<number | null>(null);

  useEffect(() => {
    metro.current?.stop();
    if (!running) { setBeat(-1); return; }
    const m = new Metronome();
    m.bpm = bpm; m.beatsPerBar = beats; m.subdivision = sub;
    m.onBeat = (b, s) => {
      setBeat(b); setSubBeat(s);
      if (b === 0 && s === 0) {
        barCount.current++;
        if (trainer && barCount.current > 1 && (barCount.current - 1) % trainerBars === 0) setBpm((x) => Math.min(240, x + trainerStep));
      }
    };
    m.start();
    metro.current = m;
    return () => m.stop();
  }, [running, bpm, beats, sub, trainer, trainerStep, trainerBars]);

  const toggle = () => {
    if (!running) { markToolUsed('metronome'); startedAt.current = Date.now(); barCount.current = 0; }
    else if (startedAt.current) {
      const mins = Math.round((Date.now() - startedAt.current) / 60000);
      if (mins >= 1) logSession({ minutes: mins, xp: Math.min(20, mins * 2), kind: 'tool', label: 'Metronome practice' });
    }
    setRunning(!running);
  };
  const tapTempo = () => {
    const t = Date.now();
    const times = [...tapTimes.filter((x) => t - x < 3000), t];
    setTapTimes(times);
    if (times.length >= 2) {
      const iv = times.slice(1).map((x, i) => x - times[i]);
      const avg = iv.reduce((a, b) => a + b, 0) / iv.length;
      setBpm(Math.max(30, Math.min(240, Math.round(60000 / avg))));
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="card p-6">
        <div className="text-center">
          <div className="label">Tempo</div>
          <div className="text-7xl font-black tabular-nums">{bpm}</div>
          <div className="text-sm font-bold text-muted">BPM · {PRESETS.slice().reverse().find((p) => bpm >= p.b)?.l ?? 'Grave'}</div>
        </div>
        <div className="flex items-center gap-3 mt-5">
          <button onClick={() => setBpm((b) => Math.max(30, b - 1))} className="w-12 h-12 rounded-xl bg-surface2 font-black text-xl">−</button>
          <input type="range" min={30} max={240} value={bpm} onChange={(e) => setBpm(+e.target.value)} className="flex-1 accent-brand-orange" />
          <button onClick={() => setBpm((b) => Math.min(240, b + 1))} className="w-12 h-12 rounded-xl bg-surface2 font-black text-xl">+</button>
        </div>
        <div className="flex gap-1.5 flex-wrap mt-3 justify-center">{PRESETS.map((p) => <button key={p.b} onClick={() => setBpm(p.b)} className="chip bg-surface2 hover:bg-line/60">{p.l} {p.b}</button>)}</div>
        {/* beat lights */}
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: beats }).map((_, i) => (
            <div key={i} className={`rounded-full transition-all duration-75 ${i === 0 ? 'w-12 h-12' : 'w-10 h-10'} ${running && beat === i ? (i === 0 ? 'bg-brand-orange scale-110 shadow-glow' : 'bg-brand-purple scale-110') : 'bg-line'}`} />
          ))}
        </div>
        {sub > 1 && <div className="flex justify-center gap-1 mt-2">{Array.from({ length: sub }).map((_, i) => <div key={i} className={`w-2 h-2 rounded-full ${running && subBeat === i ? 'bg-brand-yellow' : 'bg-line'}`} />)}</div>}
        <div className="flex gap-2 mt-6">
          <button onClick={toggle} className={`${running ? 'btn-ghost' : 'btn-primary'} flex-1 h-14 text-lg`}>{running ? '■ Stop' : '▶ Start'}</button>
          <button onClick={tapTempo} className="btn-secondary h-14 px-5">Tap tempo</button>
        </div>
      </div>
      <div className="space-y-4">
        <div className="card p-5">
          <div className="label mb-2">Time signature</div>
          <div className="flex gap-2">{[2, 3, 4, 5, 6, 7].map((b) => <button key={b} onClick={() => setBeats(b)} className={`flex-1 py-2 rounded-xl font-black ${beats === b ? 'bg-brand-orange text-white' : 'bg-surface2'}`}>{b}/4</button>)}</div>
          <div className="label mb-2 mt-4">Subdivision</div>
          <div className="flex gap-2">{[{ v: 1, l: '♩ Quarter' }, { v: 2, l: '♫ Eighth' }, { v: 3, l: 'Triplet' }, { v: 4, l: '16th' }].map((o) => <button key={o.v} onClick={() => setSub(o.v)} className={`flex-1 py-2 rounded-xl font-bold text-sm ${sub === o.v ? 'bg-brand-purple text-white' : 'bg-surface2'}`}>{o.l}</button>)}</div>
        </div>
        <div className="card p-5">
          <label className="flex items-center justify-between cursor-pointer"><div><div className="font-extrabold">Speed trainer</div><div className="text-xs text-muted font-semibold">Automatically increases tempo as you play.</div></div><input type="checkbox" checked={trainer} onChange={(e) => setTrainer(e.target.checked)} className="w-5 h-5 accent-brand-orange" /></label>
          {trainer && (
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div><div className="label mb-1">Every</div><div className="flex gap-1">{[2, 4, 8].map((n) => <button key={n} onClick={() => setTrainerBars(n)} className={`flex-1 py-1.5 rounded-lg text-sm font-bold ${trainerBars === n ? 'bg-brand-orange text-white' : 'bg-surface2'}`}>{n} bars</button>)}</div></div>
              <div><div className="label mb-1">Add</div><div className="flex gap-1">{[2, 5, 10].map((n) => <button key={n} onClick={() => setTrainerStep(n)} className={`flex-1 py-1.5 rounded-lg text-sm font-bold ${trainerStep === n ? 'bg-brand-orange text-white' : 'bg-surface2'}`}>+{n}</button>)}</div></div>
            </div>
          )}
        </div>
        <div className="card p-5 text-sm font-semibold text-ink/90 space-y-1.5">
          <div className="font-extrabold">Using the metronome well</div>
          <p>• Start slower than feels necessary. If you can't play it slowly, you can't play it fast.</p>
          <p>• Increase by 5 BPM only after four clean repetitions.</p>
          <p>• Try putting the click on beats 2 and 4 only (set 2/4 at half tempo) to build an internal pulse.</p>
        </div>
      </div>
    </div>
  );
}
