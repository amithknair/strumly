import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { GAMES, dailyChallenge } from '../../data/challenges';
import { useStore } from '../../lib/store';
import { todayISO } from '../../lib/gamification';
import { CHORDS, CHORD_LIST } from '../../data/chords';
import { ChordDiagram } from '../../components/ChordDiagram';
import { Fretboard } from '../../components/Fretboard';
import { noteNameAt, NOTE_NAMES, INTERVALS, parseStrum } from '../../lib/music';
import { blip, playMidi, strumChord, Metronome, now } from '../../lib/audio';
import { shuffle } from '../../components/exercises/common';
import { StrumPattern } from '../../components/StrumPattern';
import { Confetti } from '../../components/ui';

export function GamePlay() {
  const { id } = useParams();
  const [sp] = useSearchParams();
  const isDaily = sp.get('daily') === '1';
  const game = GAMES.find((g) => g.id === id);
  const record = useStore((s) => s.recordChallenge);
  const best = useStore((s) => s.challenges[id ?? '']?.best ?? 0);
  const [result, setResult] = useState<number | null>(null);
  const [key, setKey] = useState(0);
  if (!game) return <Navigate to="/challenges" replace />;
  const daily = dailyChallenge(todayISO());
  const dailyTarget = isDaily && daily.game.id === game.id ? daily.target : null;

  const finish = (score: number) => {
    const hitDaily = dailyTarget !== null && score >= dailyTarget;
    const xp = Math.min(150, Math.round(score * game.xpPerPoint)) + (hitDaily ? daily.bonusXp : 0);
    record(game.id, score, xp, hitDaily);
    setResult(score);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-4">
        <Link to="/challenges" className="w-9 h-9 rounded-full bg-surface2 flex items-center justify-center font-black" aria-label="Back">✕</Link>
        <div className="flex items-center gap-2"><span className="w-9 h-9 rounded-xl flex items-center justify-center text-xl text-white" style={{ background: game.color }}>{game.icon}</span><div><div className="font-black leading-tight">{game.title}</div><div className="text-xs font-bold text-muted">Best {best} {game.unit}{dailyTarget !== null && ` · daily target ${dailyTarget}`}</div></div></div>
      </div>
      {result === null ? (
        <div key={key}>
          {game.id === 'chord-flash' && <ChordFlash onDone={finish} />}
          {game.id === 'fret-finder' && <FretFinder onDone={finish} />}
          {game.id === 'rhythm-hero' && <RhythmHero onDone={finish} />}
          {game.id === 'ear-master' && <EarMaster onDone={finish} />}
          {game.id === 'chord-builder' && <ChordBuilderGame onDone={finish} />}
        </div>
      ) : (
        <div className="text-center animate-pop card p-8">
          {result > best && result > 0 && <Confetti />}
          <div className="text-6xl">{result >= best && result > 0 ? '🏆' : '🎮'}</div>
          <div className="label mt-2">{result > best ? 'New personal best!' : 'Round complete'}</div>
          <div className="text-6xl font-black" style={{ color: game.color }}>{result}</div>
          <div className="font-bold text-muted">{game.unit}</div>
          {dailyTarget !== null && <div className={`chip mt-3 ${result >= dailyTarget ? 'bg-brand-green/15 text-brand-green' : 'bg-brand-red/15 text-brand-red'}`}>{result >= dailyTarget ? `Daily challenge complete! +${daily.bonusXp} XP bonus` : `Daily target ${dailyTarget} not reached`}</div>}
          <div className="flex gap-2 justify-center mt-6">
            <Link to="/challenges" className="btn-ghost">All challenges</Link>
            <button onClick={() => { setResult(null); setKey((k) => k + 1); }} className="btn-primary">Play again</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Timer({ left, total }: { left: number; total: number }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="text-2xl font-black tabular-nums w-14">{left}s</div>
      <div className="flex-1 h-2 rounded-full bg-line overflow-hidden"><div className={`h-2 rounded-full transition-all ${left < 10 ? 'bg-brand-red' : 'bg-brand-orange'}`} style={{ width: `${(left / total) * 100}%` }} /></div>
    </div>
  );
}
function useCountdown(total: number, onEnd: () => void, running = true) {
  const [left, setLeft] = useState(total);
  const ended = useRef(false);
  useEffect(() => {
    if (!running) return;
    const t0 = Date.now();
    const t = window.setInterval(() => {
      const l = total - Math.floor((Date.now() - t0) / 1000);
      setLeft(Math.max(0, l));
      if (l <= 0 && !ended.current) { ended.current = true; window.clearInterval(t); onEnd(); }
    }, 200);
    return () => window.clearInterval(t);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps
  return left;
}

/* ---------------- Chord Flash ---------------- */
function ChordFlash({ onDone }: { onDone: (s: number) => void }) {
  const learned = useStore((s) => s.chordsLearned);
  const pool = useMemo(() => {
    const base = learned.length >= 4 ? learned : ['Em', 'E', 'Am', 'A', 'D', 'C', 'G', 'Dm'];
    return base.filter((c) => CHORDS[c]);
  }, [learned]);
  const soundOn = useStore((s) => s.soundOn);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [target, setTarget] = useState(() => pool[Math.floor(Math.random() * pool.length)]);
  const [picked, setPicked] = useState<number | null>(null);
  const scoreRef = useRef(0);
  const left = useCountdown(45, () => onDone(scoreRef.current));
  const options = useMemo(() => {
    const d = shuffle(CHORD_LIST.map((c) => c.id).filter((c) => c !== target)).slice(0, 3);
    return shuffle([target, ...d]);
  }, [target]);
  const answer = options.indexOf(target);
  const pick = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    const ok = k === answer;
    const pts = ok ? 10 + Math.min(streak, 5) * 2 : 0;
    scoreRef.current += pts;
    setScore(scoreRef.current);
    setStreak(ok ? streak + 1 : 0);
    if (soundOn) blip(ok ? 'ok' : 'bad');
    window.setTimeout(() => { setPicked(null); setTarget(pool[Math.floor(Math.random() * pool.length)]); }, ok ? 350 : 800);
  };
  return (
    <div className="card p-5">
      <Timer left={left} total={45} />
      <div className="flex justify-between text-sm font-bold mb-2"><span>Score <span className="text-brand-orange text-lg">{score}</span></span><span className="text-muted">🔥 streak {streak}</span></div>
      <div className="flex justify-center text-ink my-2"><ChordDiagram chord={target} size={160} showName={false} hideFingers playable={false} /></div>
      <div className="grid grid-cols-2 gap-2">
        {options.map((o, i) => {
          let cls = 'bg-surface2 hover:bg-line/60';
          if (picked !== null) cls = i === answer ? 'bg-brand-green text-white' : i === picked ? 'bg-brand-red text-white' : 'bg-surface2 text-muted';
          return <button key={o + i} onClick={() => pick(i)} className={`rounded-xl py-3 font-bold transition ${cls}`}>{o.replace('sharp', '#').replace('barre', ' (barre)')}</button>;
        })}
      </div>
    </div>
  );
}

/* ---------------- Fret Finder ---------------- */
function FretFinder({ onDone }: { onDone: (s: number) => void }) {
  const soundOn = useStore((s) => s.soundOn);
  const scoreRef = useRef(0);
  const [score, setScore] = useState(0);
  const [prompt, setPrompt] = useState(() => newPrompt());
  const [fb, setFb] = useState<{ s: number; f: number; ok: boolean } | null>(null);
  const left = useCountdown(60, () => onDone(scoreRef.current));
  function newPrompt() {
    const string = 1 + Math.floor(Math.random() * 6);
    const fret = Math.floor(Math.random() * 13);
    return { string, note: noteNameAt(string, fret) };
  }
  const tap = (s: number, f: number) => {
    if (fb) return;
    const ok = s === prompt.string && noteNameAt(s, f) === prompt.note;
    setFb({ s, f, ok });
    if (ok) { scoreRef.current += 1; setScore(scoreRef.current); }
    if (soundOn) blip(ok ? 'ok' : 'bad');
    window.setTimeout(() => { setFb(null); setPrompt(newPrompt()); }, ok ? 400 : 900);
  };
  const names = ['e', 'B', 'G', 'D', 'A', 'E'];
  return (
    <div className="card p-4">
      <Timer left={left} total={60} />
      <div className="flex justify-between items-center mb-2"><div className="h3">Find <span className="text-brand-orange text-2xl">{prompt.note}</span> on the <span className="text-brand-purple dark:text-brand-yellow">{names[prompt.string - 1]}</span> string</div><div className="text-2xl font-black text-brand-orange">{score}</div></div>
      <Fretboard from={0} to={12} compact onTap={tap} playable={false} highlights={fb ? [{ string: fb.s, fret: fb.f, color: fb.ok ? '#35B779' : '#E75C62' }] : []} />
    </div>
  );
}

/* ---------------- Rhythm Hero ---------------- */
function RhythmHero({ onDone }: { onDone: (s: number) => void }) {
  const patterns = ['D - D U - U D U', 'D U D U D U D U', 'D - D U - U - U', 'D D U - U D U -'];
  const soundOn = useStore((s) => s.soundOn);
  const [stage, setStage] = useState(0); // 0..3 patterns, bpm rises
  const [phase, setPhase] = useState<'ready' | 'play'>('ready');
  const [score, setScore] = useState(0);
  const [slot, setSlot] = useState(-1);
  const [hits, setHits] = useState<('perfect' | 'good' | 'miss' | null)[]>([]);
  const scoreRef = useRef(0);
  const metro = useRef<Metronome | null>(null);
  const times = useRef<number[]>([]);
  const hitRef = useRef<('perfect' | 'good' | 'miss' | null)[]>([]);
  const timers = useRef<number[]>([]);
  const pattern = patterns[stage % patterns.length];
  const slots = parseStrum(pattern);
  const bpm = 80 + stage * 15;
  const bars = 2;

  const start = () => {
    const m = new Metronome(); m.bpm = bpm; m.subdivision = 2; metro.current = m;
    const dur = 60 / bpm / 2;
    const t0 = now() + 0.1;
    times.current = Array.from({ length: 8 * bars }, (_, i) => t0 + (8 + i) * dur);
    hitRef.current = Array(8 * bars).fill(null); setHits(hitRef.current);
    m.start(); setPhase('play');
    for (let i = 0; i < 8 + 8 * bars; i++) timers.current.push(window.setTimeout(() => setSlot(i - 8), Math.max(0, (t0 + i * dur - now()) * 1000)));
    timers.current.push(window.setTimeout(() => {
      m.stop();
      const h = hitRef.current.map((x, i) => (slots[i % 8] !== '-' ? x ?? 'miss' : null));
      const pts = h.reduce((a, x) => a + (x === 'perfect' ? 10 : x === 'good' ? 5 : 0), 0);
      scoreRef.current += pts; setScore(scoreRef.current);
      if (stage + 1 >= 4) onDone(scoreRef.current); else { setStage(stage + 1); setPhase('ready'); setSlot(-1); }
    }, (times.current[times.current.length - 1] + dur * 0.6 - now()) * 1000));
  };
  const tap = () => {
    if (phase !== 'play') return;
    const t = now();
    let best = -1, bd = Infinity;
    times.current.forEach((st, i) => { const d = Math.abs(st - t); if (d < bd) { bd = d; best = i; } });
    if (best < 0 || slots[best % 8] === '-' || hitRef.current[best]) { if (soundOn) blip('bad'); return; }
    const dur = 60 / bpm / 2;
    const g = bd < dur * 0.18 ? 'perfect' : bd < dur * 0.4 ? 'good' : 'miss';
    hitRef.current[best] = g; setHits([...hitRef.current]);
    if (soundOn) blip(g === 'miss' ? 'bad' : 'tap');
  };
  useEffect(() => () => { metro.current?.stop(); timers.current.forEach(clearTimeout); }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.code === 'Space') { e.preventDefault(); tap(); } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); });
  const barStart = Math.max(0, Math.floor(slot / 8)) * 8;
  return (
    <div className="card p-5">
      <div className="flex justify-between text-sm font-bold mb-3"><span>Stage {stage + 1}/4 · {bpm} BPM</span><span className="text-brand-orange text-lg">{score}</span></div>
      <StrumPattern pattern={pattern} active={phase === 'play' && slot >= 0 ? slot % 8 : -1} hits={phase === 'play' ? hits.slice(barStart, barStart + 8) : undefined} />
      <div className="mt-5">
        {phase === 'ready' ? <button onClick={start} className="btn-primary w-full h-14 text-lg">▶ Stage {stage + 1} (1 bar count-in)</button> : (
          <button onPointerDown={(e) => { e.preventDefault(); tap(); }} className="w-full h-40 rounded-3xl bg-gradient-to-br from-brand-green to-brand-purple text-white text-3xl font-black shadow-glow active:scale-[0.97] transition select-none touch-none">{slot < 0 ? 'Ready…' : 'TAP'}</button>
        )}
      </div>
    </div>
  );
}

/* ---------------- Ear Master ---------------- */
function EarMaster({ onDone }: { onDone: (s: number) => void }) {
  const soundOn = useStore((s) => s.soundOn);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [q, setQ] = useState(() => makeQ(0));
  const [picked, setPicked] = useState<number | null>(null);
  const [played, setPlayed] = useState(false);
  function makeQ(n: number) {
    const kind = n % 3 === 2 ? 'chord' : 'interval';
    if (kind === 'chord') {
      const quality = ['major', 'minor', 'dominant7'][Math.floor(Math.random() * (n > 6 ? 3 : 2))];
      return { kind, root: 48 + Math.floor(Math.random() * 12), quality, options: ['Major', 'Minor', 'Dominant 7th'].slice(0, n > 6 ? 3 : 2), answer: ['major', 'minor', 'dominant7'].indexOf(quality) };
    }
    const ids = n < 4 ? ['M2', 'M3', 'P4', 'P5', 'P8'] : Object.keys(INTERVALS);
    const id = ids[Math.floor(Math.random() * ids.length)];
    const opts = shuffle([id, ...shuffle(ids.filter((x) => x !== id)).slice(0, 3)]);
    return { kind, root: 52 + Math.floor(Math.random() * 12), id, options: opts.map((o) => INTERVALS[o].name), answer: opts.indexOf(id) };
  }
  const play = () => {
    if (q.kind === 'chord') {
      const iv = q.quality === 'major' ? [0, 4, 7, 12] : q.quality === 'minor' ? [0, 3, 7, 12] : [0, 4, 7, 10];
      iv.forEach((x, k) => playMidi(q.root + x, k * 0.05, 1.8));
    } else { playMidi(q.root, 0, 1); playMidi(q.root + INTERVALS[q.id!].semitones, 0.8, 1.2); }
    setPlayed(true);
  };
  const pick = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    const ok = k === q.answer;
    if (soundOn) window.setTimeout(() => blip(ok ? 'ok' : 'bad'), 50);
    const ns = ok ? score + 1 : score;
    const nl = ok ? lives : lives - 1;
    setScore(ns); setLives(nl);
    window.setTimeout(() => { if (nl <= 0) onDone(ns); else { setQ(makeQ(ns)); setPicked(null); setPlayed(false); } }, 900);
  };
  return (
    <div className="card p-5">
      <div className="flex justify-between text-sm font-bold mb-3"><span>{'❤️'.repeat(lives)}{'🖤'.repeat(3 - lives)}</span><span className="text-brand-orange text-lg">{score} correct</span></div>
      <div className="text-center my-4">
        <button onClick={play} className="w-28 h-28 rounded-full bg-gradient-to-br from-brand-yellow to-brand-orange text-white text-4xl shadow-glow active:scale-95 transition">🔊</button>
        <div className="text-sm font-bold text-muted mt-2">{q.kind === 'chord' ? 'What quality is this chord?' : 'What interval is this?'}</div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {q.options.map((o, i) => {
          let cls = 'bg-surface2 hover:bg-line/60';
          if (picked !== null) cls = i === q.answer ? 'bg-brand-green text-white' : i === picked ? 'bg-brand-red text-white' : 'bg-surface2 text-muted';
          return <button key={o} disabled={!played} onClick={() => pick(i)} className={`rounded-xl py-3 font-bold transition disabled:opacity-50 ${cls}`}>{o}</button>;
        })}
      </div>
    </div>
  );
}

/* ---------------- Chord Builder ---------------- */
function ChordBuilderGame({ onDone }: { onDone: (s: number) => void }) {
  const learned = useStore((s) => s.chordsLearned);
  const soundOn = useStore((s) => s.soundOn);
  const pool = useMemo(() => (learned.length >= 4 ? learned : ['Em', 'E', 'Am', 'A', 'D', 'C', 'G']).filter((c) => CHORDS[c] && !CHORDS[c].barre), [learned]);
  const scoreRef = useRef(0);
  const [score, setScore] = useState(0);
  const [target, setTarget] = useState(() => pool[Math.floor(Math.random() * pool.length)]);
  const [frets, setFrets] = useState<number[]>(Array(6).fill(0));
  const [errs, setErrs] = useState<boolean[] | null>(null);
  const left = useCountdown(90, () => onDone(scoreRef.current));
  const shape = CHORDS[target];
  const check = () => {
    const e = shape.frets.map((f, i) => f !== frets[i]);
    const ok = e.every((x) => !x);
    setErrs(e);
    if (ok) {
      if (soundOn) strumChord(shape);
      scoreRef.current += 1; setScore(scoreRef.current);
      window.setTimeout(() => { setTarget(pool[Math.floor(Math.random() * pool.length)]); setFrets(Array(6).fill(0)); setErrs(null); }, 600);
    } else if (soundOn) blip('bad');
  };
  return (
    <div className="card p-5">
      <Timer left={left} total={90} />
      <div className="flex justify-between items-center mb-2"><div className="h3">Build <span className="text-brand-orange">{shape.name}</span></div><div className="text-2xl font-black text-brand-orange">{score}</div></div>
      <div className="flex justify-center text-ink"><ChordDiagram chord={shape} size={210} showName={false} frets={frets} onTap={(s, f) => { setFrets((p) => { const n = [...p]; n[s] = f; return n; }); setErrs(null); }} highlightErrors={errs ?? undefined} playable={false} /></div>
      <div className="flex gap-2 mt-3">
        <button onClick={check} className="btn-primary flex-1">Check</button>
        <button onClick={() => { setTarget(pool[Math.floor(Math.random() * pool.length)]); setFrets(Array(6).fill(0)); setErrs(null); }} className="btn-ghost">Skip</button>
      </div>
      <p className="text-center text-xs text-muted font-semibold mt-2">Open chords from your learned set. Tap above the nut to toggle open / muted.</p>
    </div>
  );
}

export { NOTE_NAMES };
