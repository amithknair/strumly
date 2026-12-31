import { useEffect, useMemo, useRef, useState } from 'react';
import type { Exercise } from '../../lib/types';
import { TabBlock, parseTab } from '../TabBlock';
import { Metronome, blip } from '../../lib/audio';
import { midiToName, noteAt } from '../../lib/music';
import { cosine, createChordCapture, createNoteDetector } from '../../lib/listen';
import { useStore } from '../../lib/store';
import { Heard, MicHint, useMicFrames } from './Mic';

const MIN_SECONDS = 20;

export function TabPlay({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  const [secs, setSecs] = useState(0);
  const [metroOn, setMetroOn] = useState(false);
  const [bpm, setBpm] = useState(exercise.bpm ?? 80);
  const [beat, setBeat] = useState(-1);
  const metro = useRef<Metronome | null>(null);
  const soundOn = useStore((s) => s.soundOn);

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

  // ---- follow mode: the mic walks through the tab one event at a time ----
  const events = useMemo(() => {
    if (!exercise.tab) return [];
    return parseTab(exercise.tab)
      .map((col, ci) => ({ ci, notes: col.map((n) => noteAt(n.string, n.fret)) }))
      .filter((e) => e.notes.length && exercise.tab![0][e.ci] !== '|');
  }, [exercise.tab]);
  const [idx, setIdx] = useState(0);
  const [hits, setHits] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [heard, setHeard] = useState<{ text: string; ok: boolean } | null>(null);
  const detect = useMemo(() => createNoteDetector({ holdFrames: 2 }), []);
  const capture = useMemo(() => createChordCapture(250), []);
  const finished = events.length > 0 && idx >= events.length;
  const accuracy = hits + wrong ? hits / (hits + wrong) : 1;

  const advance = (ok: boolean, text: string) => {
    setHeard({ text, ok });
    if (soundOn && !ok) blip('bad');
    if (ok) { setHits((h) => h + 1); setIdx((k) => k + 1); } else setWrong((w) => w + 1);
  };
  const listening = useMicFrames((f) => {
    if (finished) return;
    const e = events[idx];
    if (e.notes.length === 1) {
      const m = detect(f);
      if (m === null) return;
      const want = e.notes[0];
      const ok = m === want || Math.abs(m - want) === 12; // octave slips in pitch detection are forgiven
      advance(ok, ok ? `${midiToName(want)} ✓` : `Heard ${midiToName(m)}, expected ${midiToName(want)}`);
    } else {
      const ch = capture(f);
      if (!ch) return;
      const t = new Float32Array(12);
      e.notes.forEach((n) => { t[n % 12] = 1; });
      const ok = cosine(ch, t) >= 0.6;
      advance(ok, ok ? 'Chord ✓' : 'That did not sound like the written chord');
    }
  });
  useEffect(() => { if (finished && soundOn) blip('ok'); }, [finished, soundOn]);
  const restart = () => { setIdx(0); setHits(0); setWrong(0); setHeard(null); };

  const ready = secs >= MIN_SECONDS;

  return (
    <div>
      <MicHint text="Play the tab from the start. The highlighted note is the one the mic is waiting for." />
      {exercise.tab && <TabBlock tab={exercise.tab} label={exercise.title} bpm={bpm} highlight={listening && !finished ? events[idx]?.ci : undefined} />}
      <div className="card p-4 mt-3 flex flex-wrap items-center gap-3">
        <button onClick={() => setMetroOn(!metroOn)} className={`btn ${metroOn ? 'bg-tint text-white' : 'bg-fill'}`}>{metroOn ? '■ Stop' : '▶ Metronome'}</button>
        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <button onClick={() => setBpm((b) => Math.max(40, b - 5))} className="w-9 h-9 rounded-lg bg-fill font-bold">−</button>
          <div className="font-bold tabular-nums w-20 text-center">{bpm} <span className="text-xs text-muted">BPM</span></div>
          <button onClick={() => setBpm((b) => Math.min(200, b + 5))} className="w-9 h-9 rounded-lg bg-fill font-bold">+</button>
        </div>
        <div className="flex gap-1">{[0, 1, 2, 3].map((b) => <div key={b} className={`w-3 h-3 rounded-full transition ${metroOn && beat === b ? 'bg-tint scale-125' : 'bg-line'}`} />)}</div>
      </div>

      {listening || finished ? (
        <div className="mt-4 card p-4">
          <div className="flex items-center justify-between">
            <div className="font-semibold">{finished ? 'Played through' : 'Listening'}</div>
            <div className="text-footnote font-semibold text-muted tabular-nums">{Math.min(idx, events.length)} / {events.length} notes</div>
          </div>
          <div className="mt-3 h-1 rounded-full bg-fill overflow-hidden"><div className="h-1 bg-tint rounded-full transition-all" style={{ width: `${(Math.min(idx, events.length) / Math.max(1, events.length)) * 100}%` }} /></div>
          <Heard text={heard?.text ?? null} ok={heard?.ok} />
          {finished && (
            <div className="text-center mt-4 animate-pop">
              <div className="text-4xl font-bold" style={{ color: accuracy >= 0.8 ? 'rgb(var(--green))' : accuracy >= 0.5 ? 'rgb(var(--yellow))' : 'rgb(var(--red))' }}>{Math.round(accuracy * 100)}%</div>
              <div className="text-footnote font-semibold text-muted mt-1">{hits} right · {wrong} wrong note{wrong === 1 ? '' : 's'} along the way</div>
              <div className="flex gap-2 mt-4">
                <button onClick={restart} className="btn-ghost flex-1">Again</button>
                <button onClick={() => onComplete(Math.max(0.3, accuracy))} className="btn-primary flex-1">Continue</button>
              </div>
            </div>
          )}
          {!finished && <button onClick={restart} className="btn-ghost w-full mt-3">Start over</button>}
        </div>
      ) : (
        <div className="mt-4 card p-4">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Practise it on your guitar</div>
            <div className="text-footnote font-semibold text-muted tabular-nums">⏱ {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</div>
          </div>
          <p className="text-sm text-muted font-semibold mt-1">Play along with the tab above. When you are ready, rate how it went honestly – this drives your recommendations. Turn the mic on to have it checked for you.</p>
          {!ready && <div className="mt-3 h-2 rounded-full bg-line overflow-hidden"><div className="h-2 bg-tint rounded-full transition-all" style={{ width: `${(secs / MIN_SECONDS) * 100}%` }} /></div>}
          <div className="grid grid-cols-3 gap-2 mt-4">
            <button disabled={!ready} onClick={() => onComplete(0.45)} className="btn bg-sys-red/15 text-sys-red disabled:opacity-40">😅<br /><span className="text-xs">Needs work</span></button>
            <button disabled={!ready} onClick={() => onComplete(0.75)} className="btn bg-sys-yellow/25 text-ink disabled:opacity-40">🙂<br /><span className="text-xs">Mostly clean</span></button>
            <button disabled={!ready} onClick={() => onComplete(1)} className="btn bg-sys-green/15 text-sys-green disabled:opacity-40">🤘<br /><span className="text-xs">Nailed it</span></button>
          </div>
          {!ready && <p className="text-center text-caption text-muted mt-2">Practise for at least {MIN_SECONDS} seconds before rating.</p>}
        </div>
      )}
    </div>
  );
}
