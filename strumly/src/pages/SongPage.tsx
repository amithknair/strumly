import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { findSong, type Song } from '../data/songs';
import { CHORDS } from '../data/chords';
import { useStore, songMastery } from '../lib/store';
import { chordTransitions, parseSheet, sheetChords, shapeIdFor, transposeChord, type SheetLine } from '../lib/chordsheet';
import { Metronome, strumChord } from '../lib/audio';
import { parseStrum } from '../lib/music';
import { createChordCapture, matchChord } from '../lib/listen';
import type { Exercise } from '../lib/types';
import { ChordSheet } from '../components/ChordSheet';
import { ScoreSheet, LEVEL_LABEL, LEVEL_HINT, levelPattern, type StrumLevel } from '../components/ScoreSheet';
import { ChordDiagram } from '../components/ChordDiagram';
import { StrumPattern } from '../components/StrumPattern';
import { ExerciseRunner } from '../components/exercises/ExerciseRunner';
import { Heard, MicChip, MicHint, MicProvider, useMicFrames } from '../components/exercises/Mic';
import { Group, Modal, PageHeader, ProgressBar, Ring, Row, Segmented } from '../components/ui';
import { IconBack, IconClose, IconPlay, IconStop, IconCheck, IconPin, IconList } from '../components/Icons';
import { ArtTile, Glyph } from '../components/Art';

type Mode = 'sheet' | 'practice' | 'play';
const DIFF = ['', 'Easy', 'Medium', 'Harder'];

export function SongPage() {
  const { id, mode = 'sheet' } = useParams();
  const custom = useStore((s) => s.songs);
  const openSong = useStore((s) => s.openSong);
  const song = (id && (custom[id] ?? findSong(id))) || null;
  useEffect(() => { if (song) openSong(song.id); }, [song, openSong]);
  if (!song) return <Navigate to="/songs" replace />;
  if (mode === 'play') return <PlayAlong song={song} />;
  return <SongDetail song={song} mode={mode as Mode} />;
}

function useSheet(song: Song) {
  return useMemo(() => {
    const parsed = parseSheet(song.sheet);
    const chords = sheetChords(parsed.lines);
    return { lines: parsed.lines, chords, shapes: Object.fromEntries(chords.map((c) => [c, shapeIdFor(c)])) as Record<string, string | null> };
  }, [song]);
}

function MetaChips({ song, transpose = 0 }: { song: Song; transpose?: number }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <span className="chip bg-tint/10 text-tint">Key {transposeChord(song.key, transpose)}</span>
      <span className="chip">{song.bpm} BPM</span>
      <span className="chip">{song.timeSig}</span>
      {song.capo ? <span className="chip">Capo {song.capo}</span> : null}
      <span className="chip">{DIFF[song.difficulty]}</span>
    </div>
  );
}

/* ---------------- Sheet + Practice ---------------- */

function SongDetail({ song, mode }: { song: Song; mode: Mode }) {
  const nav = useNavigate();
  const { lines, chords, shapes } = useSheet(song);
  const progress = useStore((s) => s.songProgress[song.id]);
  const removeSong = useStore((s) => s.removeSong);
  const soundOn = useStore((s) => s.soundOn);
  const [transpose, setTranspose] = useState(0);
  const [size, setSize] = useState(13);
  const [scroll, setScroll] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [view, setView] = useState<'score' | 'lyrics'>('score');
  const [level, setLevel] = useState<StrumLevel>('intermediate');
  const [bpc, setBpc] = useState(1);
  const [listsOpen, setListsOpen] = useState(false);
  const pinned = useStore((s) => s.pinnedSongs.includes(song.id));
  const togglePin = useStore((s) => s.togglePin);
  const songLists = useStore((s) => s.songLists);
  const inLists = Object.keys(songLists).filter((k) => songLists[k].includes(song.id));
  const mastery = songMastery(progress);

  // gentle auto-scroll for hands-free reading
  useEffect(() => {
    if (!scroll) return;
    const t = window.setInterval(() => { window.scrollBy(0, 1); if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) setScroll(false); }, 60);
    return () => window.clearInterval(t);
  }, [scroll]);

  const hear = (chord: string) => { const sid = shapeIdFor(chord); if (sid && soundOn) strumChord(CHORDS[sid]); };

  return (
    <div>
      <PageHeader back={{ to: '/songs', label: 'Songs' }} title={song.title} subtitle={`${song.artist}${song.year ? ` · ${song.year}` : ''}`} right={<Ring value={mastery} size={48} stroke={4} color={mastery >= 1 ? 'rgb(var(--green))' : 'rgb(var(--tint))'}><span className="text-caption font-semibold tabular-nums">{Math.round(mastery * 100)}%</span></Ring>} />
      <div className="flex items-start justify-between gap-3">
        <MetaChips song={song} transpose={transpose} />
        <div className="flex gap-1.5 shrink-0">
          <button onClick={() => togglePin(song.id)} aria-pressed={pinned} className={`w-9 h-9 rounded-full flex items-center justify-center transition ${pinned ? 'bg-tint text-white' : 'bg-fill text-muted'}`} aria-label={pinned ? 'Unpin song' : 'Pin song'}><IconPin /></button>
          <button onClick={() => setListsOpen(true)} className={`w-9 h-9 rounded-full flex items-center justify-center transition ${inLists.length ? 'bg-ink text-bg' : 'bg-fill text-muted'}`} aria-label="Add to a list"><IconList /></button>
        </div>
      </div>
      {inLists.length > 0 && <div className="flex flex-wrap gap-1.5 mt-2">{inLists.map((l) => <span key={l} className="chip bg-ink text-bg">{l}</span>)}</div>}
      {song.origin && <p className="text-subhead text-muted mt-3">{song.origin}</p>}
      <ListsSheet open={listsOpen} onClose={() => setListsOpen(false)} songId={song.id} />

      {/* chords used */}
      <div className="mt-4 -mx-4 px-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none]">
        {chords.map((c) => {
          const name = transposeChord(c, transpose);
          const sid = shapeIdFor(name);
          return sid ? (
            <button key={c} onClick={() => hear(name)} className="card p-2 shrink-0 text-ink active:opacity-70" aria-label={`Hear ${name}`}><ChordDiagram chord={sid} size={84} playable={false} /></button>
          ) : (
            <div key={c} className="card px-3 shrink-0 flex items-center text-subhead font-semibold text-tint">{name}</div>
          );
        })}
      </div>
      <p className="text-caption text-muted mt-1">Tap a chord to hear it.</p>

      <div className="mt-4"><Segmented value={mode} onChange={(m) => nav(m === 'sheet' ? `/songs/${song.id}` : `/songs/${song.id}/${m}`, { replace: true })} options={[{ value: 'sheet', label: 'Sheet' }, { value: 'practice', label: 'Practice' }, { value: 'play', label: 'Play along' }]} /></div>

      {mode === 'sheet' && (
        <>
          <div className="mt-4 flex gap-2">
            <div className="flex-1"><Segmented value={view} onChange={setView} options={[{ value: 'score', label: 'Score' }, { value: 'lyrics', label: 'Lyrics' }]} /></div>
          </div>
          {view === 'score' && (
            <div className="card mt-3 p-3">
              <div className="flex items-center justify-between gap-3 mb-2"><span className="label">Strumming</span><span className="text-caption text-muted tabular-nums">{levelPattern(level, song.strum, song.timeSig).replace(/>/g, '')}</span></div>
              <Segmented value={level} onChange={setLevel} options={(['beginner', 'intermediate', 'expert'] as StrumLevel[]).map((l) => ({ value: l, label: LEVEL_LABEL[l] }))} />
              <p className="text-footnote text-muted mt-2">{LEVEL_HINT[level]}</p>
            </div>
          )}
          <div className="card mt-3 p-2 flex items-center justify-between gap-2 text-subhead">
            <div className="flex items-center gap-1">
              <button onClick={() => setTranspose((t) => t - 1)} className="w-9 h-9 rounded-[10px] bg-fill font-semibold" aria-label="Transpose down">−</button>
              <span className="w-[4.5rem] text-center text-footnote text-muted tabular-nums">{transpose === 0 ? 'Original' : `${transpose > 0 ? '+' : ''}${transpose} · ${transposeChord(song.key, transpose)}`}</span>
              <button onClick={() => setTranspose((t) => t + 1)} className="w-9 h-9 rounded-[10px] bg-fill font-semibold" aria-label="Transpose up">+</button>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setSize((v) => Math.max(10, v - 1))} className="w-9 h-9 rounded-[10px] bg-fill text-footnote font-semibold" aria-label="Smaller text">A</button>
              <button onClick={() => setSize((v) => Math.min(20, v + 1))} className="w-9 h-9 rounded-[10px] bg-fill text-body font-semibold" aria-label="Larger text">A</button>
            </div>
            <button onClick={() => setScroll((v) => !v)} className={`btn-sm whitespace-nowrap ${scroll ? 'bg-tint text-white' : 'bg-fill text-ink'}`}>{scroll ? 'Scrolling' : 'Auto-scroll'}</button>
          </div>
          <div className="card mt-3 p-4 text-ink">
            {view === 'score' ? (
              <>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-footnote text-muted">{song.timeSig} · {song.bpm} BPM · one chord per {bpc === 1 ? 'bar' : `${bpc} bars`}</div>
                  <button onClick={() => setBpc((b) => (b === 1 ? 2 : 1))} className="btn-sm bg-fill text-ink">{bpc === 1 ? '1 bar' : '2 bars'} per chord</button>
                </div>
                <ScoreSheet lines={lines} strum={song.strum} timeSig={song.timeSig} level={level} transpose={transpose} barsPerChord={bpc} lyricSize={Math.max(9, size - 2)} />
              </>
            ) : <ChordSheet lines={lines} transpose={transpose} size={size} onChord={hear} />}
          </div>
          {song.tips.length > 0 && (
            <Group title="How to play it">
              {song.tips.map((t, i) => <div key={i} className="row text-subhead"><span className="w-6 h-6 rounded-full bg-fill text-caption font-semibold flex items-center justify-center shrink-0 text-muted">{i + 1}</span><span>{t}</span></div>)}
            </Group>
          )}
          {song.custom && (
            <div className="mt-6 text-center"><button onClick={() => setConfirmDelete(true)} className="text-footnote text-sys-red">Remove this song</button></div>
          )}
          <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)} title="Remove song?">
            <p className="text-subhead text-muted">The chord sheet and your progress on it are deleted from this device.</p>
            <div className="flex flex-col gap-2 mt-5"><button onClick={() => { removeSong(song.id); nav('/songs', { replace: true }); }} className="btn bg-sys-red text-white w-full">Remove</button><button onClick={() => setConfirmDelete(false)} className="btn-ghost w-full">Cancel</button></div>
          </Modal>
        </>
      )}

      {mode === 'practice' && <SongPractice song={song} lines={lines} chords={chords} shapes={shapes} />}
      {mode === 'play' && null}
    </div>
  );
}

/* ---------------- Practice drills built from the song ---------------- */

function SongPractice({ song, lines, chords, shapes }: { song: Song; lines: SheetLine[]; chords: string[]; shapes: Record<string, string | null> }) {
  const progress = useStore((s) => s.songProgress[song.id]);
  const recordSong = useStore((s) => s.recordSong);
  const [running, setRunning] = useState<Exercise | null>(null);
  const [last, setLast] = useState<number | null>(null);
  const known = chords.filter((c) => shapes[c]);
  const trans = chordTransitions(lines).filter((t) => shapes[t.from] && shapes[t.to]).slice(0, 4);
  const bpm = Math.round(song.bpm * (song.timeSig === '6/8' ? 0.5 : 1));

  const drills: Exercise[] = [
    ...trans.map((t) => ({ id: `${song.id}-chg-${t.from}-${t.to}`, kind: 'chord-change' as const, title: `${t.from} → ${t.to}`, instructions: `This change happens ${t.n} time${t.n === 1 ? '' : 's'} in the song. One minute of clean switches.`, xp: 12, chords: [shapes[t.from]!, shapes[t.to]!], bpm: Math.min(90, bpm), targetChanges: 16 })),
    { id: `${song.id}-strum`, kind: 'strum-tap', title: 'The strum', instructions: `Tap the song's strumming pattern at ${bpm} BPM.`, xp: 12, pattern: song.strum, bpm, bars: 4 },
    ...known.map((c) => ({ id: `${song.id}-build-${c}`, kind: 'chord-build' as const, title: `Build ${c}`, instructions: 'Place every finger from memory.', xp: 6, chords: [shapes[c]!] })),
  ];

  if (running) {
    return (
      <div className="mt-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-footnote text-muted">{song.title} · practice</div>
          <button onClick={() => setRunning(null)} className="w-8 h-8 rounded-full bg-fill flex items-center justify-center text-muted" aria-label="Stop"><IconClose /></button>
        </div>
        <ExerciseRunner key={running.id} exercise={running} onComplete={(score) => { recordSong(song.id, 'drill', score, 2, Math.round(running.xp * Math.max(0.3, score)), `${song.title} · ${running.title}`); setLast(score); setRunning(null); }} />
      </div>
    );
  }

  return (
    <>
      {last !== null && <div className="card p-4 mt-4 flex items-center gap-3 animate-pop"><IconCheck className="text-sys-green" size={20} /><div className="text-subhead">Drill done · {Math.round(last * 100)}%. {last >= 0.8 ? 'That change is yours.' : 'Run it again until it is automatic.'}</div></div>}
      <div className="card p-4 mt-4 grid grid-cols-3 gap-3 text-center">
        <div><div className="text-title2 font-bold tabular-nums">{progress?.plays ?? 0}</div><div className="text-caption text-muted">play-alongs</div></div>
        <div><div className="text-title2 font-bold tabular-nums">{Math.round((progress?.playBest ?? 0) * 100)}%</div><div className="text-caption text-muted">best accuracy</div></div>
        <div><div className="text-title2 font-bold tabular-nums">{Math.round((progress?.drillBest ?? 0) * 100)}%</div><div className="text-caption text-muted">best drill</div></div>
      </div>
      <Group title="Chord changes in this song" footer="Built from the actual changes in the sheet, most frequent first.">
        {trans.length === 0 && <div className="p-4 text-subhead text-muted">No changes between library chords were found.</div>}
        {drills.filter((d) => d.kind === 'chord-change').map((d) => <Row key={d.id} onClick={() => setRunning(d)} leading={<ArtTile name="repeat" />} title={d.title} subtitle={d.instructions} chevron />)}
      </Group>
      <Group title="Rhythm">
        <div className="p-4"><StrumPattern pattern={song.strum} /></div>
        <Row onClick={() => setRunning(drills.find((d) => d.kind === 'strum-tap')!)} leading={<ArtTile name="strum" />} title="Tap the strum" subtitle={`${song.strum} at ${bpm} BPM`} chevron />
      </Group>
      {known.length > 0 && (
        <Group title="Chord shapes">
          {drills.filter((d) => d.kind === 'chord-build').map((d) => <Row key={d.id} onClick={() => setRunning(d)} leading={<ArtTile name="chord" />} title={d.title} subtitle={CHORDS[d.chords![0]].name} chevron />)}
        </Group>
      )}
    </>
  );
}

/* ---------------- Play along ---------------- */

interface Beat { line: number; token: number; chord: string | null }

function buildBeats(lines: SheetLine[]): Beat[] {
  const out: Beat[] = [];
  let prev: string | null = null;
  lines.forEach((l, li) => {
    if (l.kind !== 'line') return;
    const withChord = l.tokens.map((t, ti) => ({ t, ti })).filter((x) => x.t.chord);
    if (!withChord.length) { out.push({ line: li, token: -1, chord: prev }); return; }
    for (const { t, ti } of withChord) { out.push({ line: li, token: ti, chord: t.chord }); prev = t.chord; }
  });
  return out;
}

function PlayAlong({ song }: { song: Song }) {
  return <MicProvider supported><PlayAlongInner song={song} /></MicProvider>;
}

function PlayAlongInner({ song }: { song: Song }) {
  const nav = useNavigate();
  const { lines, chords, shapes } = useSheet(song);
  const recordSong = useStore((s) => s.recordSong);
  const soundOn = useStore((s) => s.soundOn);
  const beats = useMemo(() => buildBeats(lines), [lines]);
  const slots = useMemo(() => parseStrum(song.strum), [song.strum]);
  const beatsPerBar = song.timeSig === '4/4' ? 4 : song.timeSig === '3/4' ? 3 : 6;
  const subdivision = song.timeSig === '6/8' ? 1 : 2;

  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [tempo, setTempo] = useState(100);
  const [bpc, setBpc] = useState<1 | 2>(1);
  const [backing, setBacking] = useState(true);
  const [bar, setBar] = useState(-1); // -1 = count-in
  const [slot, setSlot] = useState(-1);
  const [heard, setHeard] = useState<{ text: string; ok: boolean | null } | null>(null);
  const [result, setResult] = useState<{ accuracy: number; xp: number; listened: boolean } | null>(null);
  const metro = useRef<Metronome | null>(null);
  const barRef = useRef(-1);
  const hits = useRef({ ok: 0, n: 0 });
  const capture = useMemo(() => createChordCapture(300), []);
  const backingRef = useRef(backing); backingRef.current = backing;

  const total = beats.length * bpc;
  const idx = Math.max(0, Math.floor(bar / bpc));
  const cur = beats[Math.min(idx, beats.length - 1)];
  const nxt = beats[Math.min(idx + 1, beats.length - 1)];
  const curShape = cur?.chord ? shapes[cur.chord] : null;
  const nxtShape = nxt?.chord ? shapes[nxt.chord] : null;
  const bpm = Math.round(song.bpm * tempo / 100);
  const barSeconds = (60 / bpm) * beatsPerBar;

  const stop = () => { metro.current?.stop(); metro.current = null; };
  useEffect(() => () => stop(), []);

  const finish = () => {
    stop();
    const listened = hits.current.n >= 4;
    const accuracy = listened ? hits.current.ok / hits.current.n : 1;
    const minutes = Math.max(1, Math.round(((total + 1) * barSeconds) / 60));
    const xp = 15 + Math.round(20 * accuracy);
    recordSong(song.id, 'play', accuracy, minutes, xp, `${song.title} · play along`);
    setResult({ accuracy, xp, listened });
    setPhase('done');
  };

  const start = () => {
    hits.current = { ok: 0, n: 0 };
    barRef.current = -1; setBar(-1); setSlot(-1); setHeard(null); setResult(null);
    const m = new Metronome();
    m.bpm = bpm; m.beatsPerBar = beatsPerBar; m.subdivision = subdivision;
    m.onBeat = (beat, sub) => {
      const s = beat * subdivision + sub;
      if (beat === 0 && sub === 0) {
        barRef.current += 1;
        if (barRef.current >= total) { finish(); return; }
        setBar(barRef.current);
      }
      setSlot(s);
      // synthesized backing strum on the song's pattern
      if (barRef.current >= 0 && backingRef.current && soundOn) {
        const b = beats[Math.floor(barRef.current / bpc)];
        const sid = b?.chord ? shapes[b.chord] : null;
        const dir = slots[s % slots.length];
        if (sid && (dir === 'D' || dir === 'U')) strumChord(CHORDS[sid], dir, 0, 0.5);
      }
    };
    m.start();
    metro.current = m;
    setPhase('running');
  };

  // microphone: each strum is compared with the chord you should be on
  const candidates = useMemo(() => chords.map((c) => shapes[c]).filter(Boolean).map((sid) => CHORDS[sid!]), [chords, shapes]);
  const listening = useMicFrames((f) => {
    const ch = capture(f);
    if (!ch || bar < 0 || !curShape) return;
    const m = matchChord(ch, candidates);
    if (!m || m.score < 0.55) return;
    hits.current.n += 1;
    if (m.shape.id === curShape) { hits.current.ok += 1; setHeard({ text: `${m.shape.name} ✓`, ok: true }); }
    else setHeard({ text: `Heard ${m.shape.name}, expected ${CHORDS[curShape].name}`, ok: false });
  }, phase === 'running');

  const line = cur ? lines[cur.line] : null;
  const nextLineIdx = cur ? lines.findIndex((l, i) => i > cur.line && l.kind === 'line') : -1;

  return (
    <div>
      <div className="sticky-top z-20 bg-bg/90 backdrop-blur-xl -mx-4 px-4 py-3 flex items-center gap-3">
        <button onClick={() => { stop(); nav(`/songs/${song.id}`, { replace: true }); }} className="w-8 h-8 rounded-full bg-fill flex items-center justify-center text-muted" aria-label="Close"><IconClose /></button>
        <ProgressBar value={phase === 'done' ? 1 : Math.max(0, bar) / total} className="flex-1" />
        <span className="text-footnote text-muted tabular-nums">{phase === 'running' ? (bar < 0 ? 'Count-in' : `Bar ${bar + 1}/${total}`) : `${total} bars`}</span>
        <MicChip />
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <div className="min-w-0"><div className="text-footnote text-muted truncate">{song.artist}</div><h1 className="text-title2 font-bold tracking-tight truncate">{song.title}</h1></div>
        <MetaChips song={song} />
      </div>
      <MicHint text="Strum along. The mic checks each strum against the chord on screen." />

      {phase === 'done' && result ? (
        <div className="card p-6 mt-6 text-center animate-pop">
          <Glyph name="trophy" size={40} className="mx-auto text-tint" />
          <div className="h2 mt-3">Song complete</div>
          <p className="text-subhead text-muted mt-1">{result.listened ? `${Math.round(result.accuracy * 100)}% of your strums matched the chord.` : 'Turn the mic on next time and Strumly grades every strum.'} +{result.xp} XP</p>
          <div className="flex flex-col gap-2 mt-5">
            <button onClick={start} className="btn-primary w-full">Play again</button>
            <Link to={`/songs/${song.id}/practice`} className="btn-secondary w-full">Practise the hard changes</Link>
            <Link to={`/songs/${song.id}`} className="btn-ghost w-full">Back to the song</Link>
          </div>
        </div>
      ) : (
        <>
          {/* chord now / next */}
          <div className="card mt-4 p-4">
            <div className="flex items-start justify-center gap-6 text-ink">
              <div className="text-center">
                <div className="label mb-1">{bar < 0 && phase === 'running' ? 'Get ready' : 'Now'}</div>
                {curShape ? <ChordDiagram chord={curShape} size={150} playable={false} /> : <div className="h-[150px] w-[120px] flex items-center justify-center text-title1 font-bold text-tint">{cur?.chord ?? '—'}</div>}
              </div>
              <div className="text-center opacity-70">
                <div className="label mb-1">Next</div>
                {nxtShape ? <ChordDiagram chord={nxtShape} size={96} playable={false} /> : <div className="h-[96px] w-[80px] flex items-center justify-center text-title3 font-bold text-tint">{nxt?.chord ?? '—'}</div>}
              </div>
            </div>
            <div className="mt-3"><StrumPattern pattern={song.strum} active={phase === 'running' ? slot : -1} /></div>
            <Heard text={heard?.text ?? null} ok={heard?.ok} />
          </div>

          {/* lyric now / next */}
          <div className="card mt-3 p-4 min-h-[120px]">
            {line && line.kind === 'line' ? (
              <>
                <ChordSheet lines={[line]} size={17} activeLine={0} activeToken={cur.token} />
                {nextLineIdx >= 0 && <div className="mt-2"><ChordSheet lines={[lines[nextLineIdx]]} size={14} dim /></div>}
              </>
            ) : <div className="text-subhead text-muted">Press start. One bar of count-in, then the first line.</div>}
          </div>

          {/* controls */}
          <div className="card mt-3 p-4 space-y-4">
            <label className="block">
              <div className="flex justify-between text-footnote text-muted mb-1"><span>Tempo</span><span className="tabular-nums">{tempo}% · {bpm} BPM</span></div>
              <input type="range" min={50} max={110} step={5} value={tempo} disabled={phase === 'running'} onChange={(e) => setTempo(Number(e.target.value))} className="w-full accent-[rgb(var(--tint))]" />
            </label>
            <div className="flex items-center gap-3">
              <div className="flex-1"><div className="text-footnote text-muted mb-1">Bars per chord</div><Segmented value={String(bpc)} onChange={(v) => setBpc(Number(v) as 1 | 2)} options={[{ value: '1', label: '1' }, { value: '2', label: '2' }]} /></div>
              <button onClick={() => setBacking((b) => !b)} className={`btn-sm mt-5 ${backing ? 'bg-tint/10 text-tint' : 'bg-fill text-muted'}`}>{backing ? 'Backing on' : 'Backing off'}</button>
            </div>
            {phase === 'running' ? (
              <button onClick={() => { stop(); setPhase('idle'); setBar(-1); setSlot(-1); }} className="btn-ghost w-full"><IconStop /> Stop</button>
            ) : (
              <button onClick={start} className="btn-primary w-full"><IconPlay /> Start play-along</button>
            )}
            {!listening && phase !== 'running' && <p className="text-caption text-muted text-center">Each chord lasts {bpc} bar{bpc === 1 ? '' : 's'} of {song.timeSig}. Lower the tempo until every change is clean, then bring it back up.</p>}
          </div>
        </>
      )}
      <div className="mt-6 text-center"><Link to="/songs" className="inline-flex items-center gap-0.5 text-tint text-subhead"><IconBack size={14} /> All songs</Link></div>
    </div>
  );
}

/* ---------------- Lists (labels) ---------------- */

function ListsSheet({ open, onClose, songId }: { open: boolean; onClose: () => void; songId: string }) {
  const lists = useStore((s) => s.songLists);
  const setSongInList = useStore((s) => s.setSongInList);
  const deleteList = useStore((s) => s.deleteList);
  const [draft, setDraft] = useState('');
  const names = Object.keys(lists).sort();
  const add = () => { const n = draft.trim(); if (!n) return; setSongInList(n, songId, true); setDraft(''); };
  return (
    <Modal open={open} onClose={onClose} title="Lists">
      <p className="text-footnote text-muted mb-3">Group songs under your own labels, such as Party surprise or Personal. A song can sit in several lists.</p>
      {names.length > 0 && (
        <div className="card overflow-hidden mb-3">
          {names.map((n) => {
            const on = lists[n].includes(songId);
            return (
              <div key={n} className="row">
                <button onClick={() => setSongInList(n, songId, !on)} className="flex-1 min-w-0 text-left flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${on ? 'bg-tint text-white' : 'bg-fill text-transparent'}`}><IconCheck size={13} /></span>
                  <span className="truncate">{n}</span>
                  <span className="text-footnote text-muted ml-auto tabular-nums">{lists[n].length}</span>
                </button>
                {lists[n].length === 0 && <button onClick={() => deleteList(n)} className="text-footnote text-sys-red ml-2">Delete</button>}
              </div>
            );
          })}
        </div>
      )}
      <div className="flex gap-2">
        <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') add(); }} placeholder="New list, e.g. Party surprise" className="input flex-1" maxLength={30} />
        <button onClick={add} disabled={!draft.trim()} className="btn-primary !h-[46px] px-4">Add</button>
      </div>
    </Modal>
  );
}
