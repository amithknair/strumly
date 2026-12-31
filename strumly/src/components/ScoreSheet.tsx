import { useMemo } from 'react';
import { useStore } from '../lib/store';
import { IconChevron } from './Icons';
import type { SheetLine } from '../lib/chordsheet';
import { shapeIdFor, transposeChord } from '../lib/chordsheet';
import { CHORDS } from '../data/chords';

export type StrumLevel = 'beginner' | 'intermediate' | 'expert';
export const LEVEL_LABEL: Record<StrumLevel, string> = { beginner: 'Beginner', intermediate: 'Intermediate', expert: 'Expert' };

/** Strum notation: D down, U up, X muted strum, - no strum; a trailing > accents the stroke. */
export interface Stroke { kind: 'D' | 'U' | 'X' | '-'; accent: boolean }
export function parseStrokes(pattern: string): Stroke[] {
  return pattern.trim().split(/\s+/).map((t) => ({ kind: (t[0] === 'D' || t[0] === 'U' || t[0] === 'X' ? t[0] : '-') as Stroke['kind'], accent: t.includes('>') }));
}

/** Pattern for a level. Intermediate is the song's own pattern; Expert adds accents and a muted strum. */
export function levelPattern(level: StrumLevel, songStrum: string, timeSig: string): string {
  if (level === 'intermediate') return songStrum;
  if (level === 'beginner') return timeSig === '4/4' ? 'D - D - D - D -' : timeSig === '3/4' ? 'D - D - D -' : 'D - - D - -';
  return timeSig === '4/4' ? 'D - D> U X U D> U' : timeSig === '3/4' ? 'D - D> U X U' : 'D> - U D> X U';
}
export const LEVEL_HINT: Record<StrumLevel, string> = {
  beginner: 'Chord chart: one chord per bar, read left to right. Strum down on every beat and change chord at each bar line.',
  intermediate: 'Tab: the chord’s frets are written once where it changes. The notes under the staff give the rhythm of each strum, the arrows its direction.',
  expert: 'Same tab with accents (>) on beats two and four and a muted strum (×) on beat three. Keep the hand moving down and up throughout.',
};

export interface Bar { chord: string | null; lyric: string; section: string | null; first: boolean }

/** One bar per chord (or per chord-less lyric line). Sections start a new line. */
export function buildBars(lines: SheetLine[], barsPerChord = 1): Bar[] {
  const bars: Bar[] = [];
  let prev: string | null = null;
  let section: string | null = null;
  let firstOfSection = false;
  for (const l of lines) {
    if (l.kind === 'section') { section = l.label; firstOfSection = true; continue; }
    if (l.kind !== 'line') continue;
    const chorded = l.tokens.filter((t) => t.chord);
    const push = (chord: string | null, lyric: string) => {
      bars.push({ chord, lyric: lyric.trim(), section: firstOfSection ? section : null, first: firstOfSection });
      firstOfSection = false;
      for (let i = 1; i < barsPerChord; i++) bars.push({ chord, lyric: '', section: null, first: false });
    };
    if (!chorded.length) { push(prev, l.tokens.map((t) => t.text).join('')); continue; }
    const lead = l.tokens[0].chord ? '' : l.tokens[0].text;
    let carry = '';
    if (lead.trim()) { if (bars.length) bars[bars.length - 1].lyric = (bars[bars.length - 1].lyric + ' ' + lead.trim()).trim(); else carry = lead.trim() + ' '; }
    for (const t of l.tokens) { if (!t.chord) continue; push(t.chord, carry + t.text); carry = ''; prev = t.chord; }
  }
  return bars;
}

// ---------- geometry (SVG units) ----------
const STRING_LABELS = ['e', 'B', 'G', 'D', 'A', 'E']; // top line = thinnest string
const SLOT = 28;          // width of one eighth-note slot
const LABEL_W = 18;       // string-name column
const GAP = 10;           // distance between string lines
const Y_ARROW = 24;       // stroke arrows baseline
const Y_TOP = 33;         // first string line
const Y_BOTTOM = Y_TOP + GAP * 5;
const Y_NOTE = Y_BOTTOM + 13;   // rhythm notehead centre
const STEM = 16;                // stem length (downwards)
const Y_BEAM = Y_NOTE + STEM;
const Y_COUNT = Y_BEAM + 11;
const H = Y_COUNT + 4;

function counts(timeSig: string, n: number): string[] {
  if (timeSig === '6/8') return ['1', '2', '3', '4', '5', '6'].slice(0, n);
  const out: string[] = [];
  for (let b = 1; b <= 4; b++) { out.push(String(b)); out.push('&'); }
  return out.slice(0, n);
}

interface RhythmEvent { k: number; dur: number; kind: Stroke['kind']; accent: boolean }
/** Each played stroke lasts until the next one (let ring); duration is counted in eighth-note slots. */
function rhythm(strokes: Stroke[]): { events: RhythmEvent[]; leadRest: number } {
  const played = strokes.map((s, k) => ({ s, k })).filter((e) => e.s.kind !== '-');
  const events = played.map((e, i) => ({ k: e.k, dur: (i + 1 < played.length ? played[i + 1].k : strokes.length) - e.k, kind: e.s.kind, accent: e.s.accent }));
  return { events, leadRest: played.length ? played[0].k : strokes.length };
}

function Note({ x, ev }: { x: number; ev: RhythmEvent }) {
  const hollow = ev.dur >= 4;
  const dotted = ev.dur === 3 || ev.dur === 6;
  const stem = ev.dur < 8;
  return (
    <g>
      {ev.kind === 'X'
        ? <text x={x} y={Y_NOTE + 3.5} textAnchor="middle" fontSize={10} fontWeight={800} fill="currentColor">×</text>
        : <ellipse cx={x} cy={Y_NOTE} rx={3.6} ry={2.6} transform={`rotate(-20 ${x} ${Y_NOTE})`} fill={hollow ? 'none' : 'currentColor'} stroke="currentColor" strokeWidth={1.3} />}
      {dotted && <circle cx={x + 6.5} cy={Y_NOTE - 2} r={1.1} fill="currentColor" />}
      {stem && <line x1={x - 3.4} x2={x - 3.4} y1={Y_NOTE + 1} y2={Y_BEAM} stroke="currentColor" strokeWidth={1.2} />}
    </g>
  );
}

/**
 * Tablature score. Each bar is a six-string staff labelled e B G D A E. The chord’s frets are
 * written once at the start of the bar; the rhythm of the strums is written below the staff as
 * notes (stems, beams, dots), with the stroke direction above and the beat count underneath.
 */
export function ScoreSheet({ lines, strum, timeSig, level = 'intermediate', transpose = 0, barsPerChord = 1, activeBar = -1, activeSlot = -1, lyricSize = 11, showLyrics = true, legend = true }: { lines: SheetLine[]; strum: string; timeSig: string; level?: StrumLevel; transpose?: number; barsPerChord?: number; activeBar?: number; activeSlot?: number; lyricSize?: number; showLyrics?: boolean; legend?: boolean }) {
  const bars = useMemo(() => buildBars(lines, barsPerChord), [lines, barsPerChord]);
  const strokes = useMemo(() => parseStrokes(levelPattern(level, strum, timeSig)), [level, strum, timeSig]);
  const { events, leadRest } = useMemo(() => rhythm(strokes), [strokes]);
  const n = strokes.length;
  const labels = counts(timeSig, n);
  const group = timeSig === '6/8' ? 3 : 2; // eighths beamed per beat
  const PER_LINE = n > 6 ? 1 : 2;
  const barW = SLOT * n;
  const W = LABEL_W + barW * PER_LINE;
  const slotX = (k: number) => SLOT * k + SLOT / 2;

  // beams: runs of adjacent eighths inside one beat group; a lone eighth gets a flag
  const beams: [number, number][] = [];
  const flags: number[] = [];
  for (let g = 0; g < n; g += group) {
    const inGroup = events.filter((e) => e.dur === 1 && e.k >= g && e.k < g + group).map((e) => e.k);
    let run: number[] = [];
    const flush = () => { if (run.length >= 2) beams.push([run[0], run[run.length - 1]]); else if (run.length === 1) flags.push(run[0]); run = []; };
    for (const k of inGroup) { if (run.length && k !== run[run.length - 1] + 1) flush(); run.push(k); }
    flush();
  }

  const systems: { label: string | null; bars: { bar: Bar; index: number }[] }[] = [];
  bars.forEach((bar, index) => {
    const last = systems[systems.length - 1];
    if (!last || last.bars.length >= PER_LINE || bar.first) systems.push({ label: bar.first ? bar.section : null, bars: [] });
    systems[systems.length - 1].bars.push({ bar, index });
  });

  const hasMute = strokes.some((s) => s.kind === 'X');
  const hasAccent = strokes.some((s) => s.accent);
  const hasQuarter = events.some((e) => e.dur >= 2);
  const hasEighth = events.some((e) => e.dur === 1);

  return (
    <div className="space-y-4">
      {systems.map((sys, si) => (
        <div key={si}>
          {sys.label && <SectionPill>{sys.label}</SectionPill>}
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block" role="img" aria-label={sys.bars.map((b) => b.bar.chord ?? '').join(', ')}>
            {STRING_LABELS.map((name, i) => <text key={name} x={LABEL_W - 6} y={Y_TOP + i * GAP + 3.5} textAnchor="end" fontSize={9.5} fontWeight={700} fill="currentColor" opacity={0.7}>{name}</text>)}
            {STRING_LABELS.map((_, i) => <line key={i} x1={LABEL_W} x2={W} y1={Y_TOP + i * GAP} y2={Y_TOP + i * GAP} stroke="currentColor" strokeOpacity={0.3} strokeWidth={0.8} />)}
            {sys.bars.map(({ bar, index }, bi) => {
              const x0 = LABEL_W + bi * barW;
              const chord = bar.chord ? transposeChord(bar.chord, transpose) : null;
              const sid = chord ? shapeIdFor(chord) : null;
              const frets = sid ? CHORDS[sid].frets : null; // low E → high e
              const active = index === activeBar;
              const changed = bi === 0 || sys.bars[bi - 1].bar.chord !== bar.chord;
              const fx = x0 + slotX(0);
              return (
                <g key={index}>
                  {active && <rect x={x0} y={2} width={barW} height={H - 4} rx={4} fill="rgb(var(--tint))" fillOpacity={0.06} />}
                  {active && activeSlot >= 0 && activeSlot < n && <rect x={x0 + SLOT * activeSlot} y={2} width={SLOT} height={H - 4} rx={4} fill="rgb(var(--tint))" fillOpacity={0.18} />}
                  <line x1={x0} x2={x0} y1={Y_TOP} y2={Y_BOTTOM} stroke="currentColor" strokeWidth={bi === 0 ? 1.6 : 1} />
                  {changed && chord && <text x={x0 + 2} y={10} fontSize={11} fontWeight={700} fill="rgb(var(--tint))">{chord}</text>}
                  {/* the chord voicing, written once where the chord changes */}
                  {changed && frets && STRING_LABELS.map((_, row) => {
                    const f = frets[5 - row];
                    if (f < 0) return null;
                    return <text key={row} x={fx} y={Y_TOP + row * GAP + 3.5} textAnchor="middle" fontSize={10} fontWeight={700} fill="currentColor" style={{ paintOrder: 'stroke' }} stroke="rgb(var(--bg))" strokeWidth={4}>{f}</text>;
                  })}
                  {changed && !frets && chord && <text x={fx} y={Y_TOP + GAP * 2.5 + 3.5} textAnchor="middle" fontSize={9} fontWeight={700} fill="currentColor" style={{ paintOrder: 'stroke' }} stroke="rgb(var(--bg))" strokeWidth={4}>{chord}</text>}
                  {/* stroke direction above */}
                  {strokes.map((s, k) => s.kind === '-' ? null : (
                    <g key={k}>
                      <text x={x0 + slotX(k)} y={Y_ARROW} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor" opacity={s.kind === 'X' ? 0.6 : 1}>{s.kind === 'U' ? '↑' : '↓'}</text>
                      {s.accent && <text x={x0 + slotX(k) + 7} y={Y_ARROW - 1} fontSize={8.5} fontWeight={800} fill="rgb(var(--tint))">&gt;</text>}
                    </g>
                  ))}
                  {/* rhythm below */}
                  {leadRest > 0 && <text x={x0 + slotX(0)} y={Y_NOTE + 4} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.6}>{leadRest >= 2 ? '𝄽' : '𝄾'}</text>}
                  {events.map((ev) => <Note key={ev.k} x={x0 + slotX(ev.k)} ev={ev} />)}
                  {beams.map(([a, b]) => <line key={a} x1={x0 + slotX(a) - 3.4} x2={x0 + slotX(b) - 3.4} y1={Y_BEAM - 1} y2={Y_BEAM - 1} stroke="currentColor" strokeWidth={2.6} />)}
                  {flags.map((k) => <path key={k} d={`M${x0 + slotX(k) - 3.4} ${Y_BEAM} q 5 -3 6 -9`} fill="none" stroke="currentColor" strokeWidth={1.6} />)}
                  {labels.map((l, k) => <text key={k} x={x0 + slotX(k)} y={Y_COUNT} textAnchor="middle" fontSize={9} fontWeight={l === '&' ? 500 : 700} fill="currentColor" opacity={l === '&' ? 0.45 : 0.75}>{l}</text>)}
                </g>
              );
            })}
            <line x1={W - 0.8} x2={W - 0.8} y1={Y_TOP} y2={Y_BOTTOM} stroke="currentColor" strokeWidth={sys.bars.length === PER_LINE ? 1.6 : 0.8} strokeOpacity={sys.bars.length === PER_LINE ? 1 : 0.4} />
          </svg>
          {showLyrics && <div className="grid gap-x-2 pr-1" style={{ gridTemplateColumns: `repeat(${PER_LINE}, minmax(0, 1fr))`, paddingLeft: `${(LABEL_W / W) * 100}%` }}>
            {sys.bars.map(({ bar, index }) => <div key={index} className={`leading-tight break-words ${index === activeBar ? 'text-ink font-semibold' : 'text-muted'}`} style={{ fontSize: lyricSize }}>{bar.lyric}</div>)}
          </div>}
        </div>
      ))}
      {legend && <div className="flex flex-wrap gap-x-4 gap-y-1 text-caption text-muted pt-1">
        <span><b className="text-ink">↓</b> down</span><span><b className="text-ink">↑</b> up</span>{hasMute && <span><b className="text-ink">×</b> muted strum</span>}{hasAccent && <span><b className="text-tint">&gt;</b> accent</span>}{hasQuarter && <span><b className="text-ink">♩</b> one beat</span>}{hasEighth && <span><b className="text-ink">♪</b> half a beat</span>}
      </div>}
    </div>
  );
}

/** Compact dropdown for the sheet level; the choice is remembered across songs. */
export function LevelSelect({ className = '' }: { className?: string }) {
  const level = useStore((s) => s.strumLevel);
  const setLevel = useStore((s) => s.setStrumLevel);
  return (
    <label className={`relative inline-flex items-center h-9 rounded-full bg-fill pl-3 pr-7 text-footnote font-semibold text-ink ${className}`}>
      <select value={level} onChange={(e) => setLevel(e.target.value as StrumLevel)} aria-label="Sheet level" className="absolute inset-0 w-full h-full opacity-0 appearance-none">
        {(['beginner', 'intermediate', 'expert'] as StrumLevel[]).map((l) => <option key={l} value={l}>{LEVEL_LABEL[l]}</option>)}
      </select>
      <span className="pointer-events-none">{LEVEL_LABEL[level]}</span>
      <IconChevron size={12} className="pointer-events-none absolute right-2.5 rotate-90 text-muted" />
    </label>
  );
}

/** Small grey pill used for Verse / Chorus labels. */
export function SectionPill({ children }: { children: string }) {
  return <div className="mb-2"><span className="inline-block rounded-md bg-fill px-2 py-0.5 text-caption font-semibold uppercase tracking-wider text-muted">{children}</span></div>;
}
