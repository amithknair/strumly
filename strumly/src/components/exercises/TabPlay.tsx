import { useEffect, useRef, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { TabBlock } from '../TabBlock';
import { Metronome } from '../../lib/audio';

const MIN_SECONDS = 20;

export function TabPlay({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const [secs, setSecs] = useState(0);
  const [metroOn, setMetroOn] = useState(false);
  const [bpm, setBpm] = useState(exercise.bpm ?? 80);
  const [beat, setBeat] = useState(-1);
  const metro = useRef<Metronome | null>(null);

  useEffect(() => {
    const t = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, []);
  useEffect(() => {
    metro.current?.stop();
    if (metroOn) {
      const m = new Metronome();
      m.bpm = bpm;
      m.onBeat = (b) => setBeat(b);
      m.start();
      metro.current = m;
    }
    return () => metro.current?.stop();
  }, [metroOn, bpm]);

  const ready = secs >= MIN_SECONDS;

  return (
    <div>
      {exercise.tab && <TabBlock tab={exercise.tab} label={exercise.title} bpm={bpm} />}
      <div className="card p-4 mt-3 flex flex-wrap items-center gap-3">
        <button onClick={() => setMetroOn(!metroOn)} className={`btn ${metroOn ? 'bg-brand-purple text-white' : 'bg-surface2'}`}>{metroOn ? '■ Stop' : '▶ Metronome'}</button>
        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <button onClick={() => setBpm((b) => Math.max(40, b - 5))} className="w-9 h-9 rounded-lg bg-surface2 font-black">−</button>
          <div className="font-black tabular-nums w-20 text-center">{bpm} <span className="text-xs text-muted">BPM</span></div>
          <button onClick={() => setBpm((b) => Math.min(200, b + 5))} className="w-9 h-9 rounded-lg bg-surface2 font-black">+</button>
        </div>
        <div className="flex gap-1">{[0, 1, 2, 3].map((b) => <div key={b} className={`w-3 h-3 rounded-full transition ${metroOn && beat === b ? 'bg-brand-orange scale-125' : 'bg-line'}`} />)}</div>
      </div>
      <div className="mt-4 card p-4">
        <div className="flex items-center justify-between">
          <div className="font-extrabold">Practise it on your guitar</div>
          <div className="text-sm font-bold text-muted tabular-nums">⏱ {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</div>
        </div>
        <p className="text-sm text-muted font-semibold mt-1">Play along with the tab above. When you are ready, rate how it went honestly – this drives your recommendations.</p>
        {!ready && <div className="mt-3 h-2 rounded-full bg-line overflow-hidden"><div className="h-2 bg-brand-purple rounded-full transition-all" style={{ width: `${(secs / MIN_SECONDS) * 100}%` }} /></div>}
        <div className="grid grid-cols-3 gap-2 mt-4">
          <button disabled={!ready} onClick={() => onComplete(0.45)} className="btn bg-brand-red/15 text-brand-red disabled:opacity-40">😅<br /><span className="text-xs">Needs work</span></button>
          <button disabled={!ready} onClick={() => onComplete(0.75)} className="btn bg-brand-yellow/25 text-brand-navy dark:text-brand-yellow disabled:opacity-40">🙂<br /><span className="text-xs">Mostly clean</span></button>
          <button disabled={!ready} onClick={() => onComplete(1)} className="btn bg-brand-green/15 text-brand-green disabled:opacity-40">🤘<br /><span className="text-xs">Nailed it</span></button>
        </div>
        {!ready && <p className="text-center text-xs text-muted font-semibold mt-2">Practise for at least {MIN_SECONDS} seconds before rating.</p>}
      </div>
    </div>
  );
}
