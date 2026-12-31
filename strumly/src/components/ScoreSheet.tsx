import { useMemo } from 'react';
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
  beginner: 'Chords and words only. Strum down once on every beat and change chord where the name appears.',
  intermediate: "Tab shows every strum of the song's pattern: the fret on each string, with the stroke direction above and the count below.",
  expert: 'The pattern with accents (>) on beats two and four and a muted strum (×) on beat three. Keep the hand moving down and up throughout.',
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
const SLOT = 28;          // width of one strum slot
const LABEL_W = 18;       // string-name column
const GAP = 10;           // distance between string lines
const Y_ARROW = 16;       // stroke arrows baseline
const Y_TOP = 26;         // first string line
const Y_COUNT = Y_TOP + GAP * 5 + 15;
const H = Y_COUNT + 4;

function counts(timeSig: string, n: number): string[] {
  if (timeSig === '6/8') return ['1', '2', '3', '4', '5', '6'].slice(0, n);
  const beats = timeSig === '3/4' ? 3 : 4;
  const out: string[] = [];
  for (let b = 1; b <= beats; b++) { out.push(String(b)); out.push('&'); }
  return out.slice(0, n);
}

/**
 * Tablature score: two bars per line on a six-string staff labelled e B G D A E.
 * Each strum shows the fret on every string, the stroke direction above and the beat count below.
 */
export function ScoreSheet({ lines, strum, timeSig, level = 'intermediate', transpose = 0, barsPerChord = 1, activeBar = -1, lyricSize = 11 }: { lines: SheetLine[]; strum: string; timeSig: string; level?: StrumLevel; transpose?: number; barsPerChord?: number; activeBar?: number; lyricSize?: number }) {
  const bars = useMemo(() => buildBars(lines, barsPerChord), [lines, barsPerChord]);
  const strokes = useMemo(() => parseStrokes(levelPattern(level, strum, timeSig)), [level, strum, timeSig]);
  const labels = counts(timeSig, strokes.length);
  const PER_LINE = strokes.length > 6 ? 1 : 2; // keeps the digits legible on a phone
  const barW = SLOT * strokes.length;
  const W = LABEL_W + barW * PER_LINE;

  const systems: { label: string | null; bars: { bar: Bar; index: number }[] }[] = [];
  bars.forEach((bar, index) => {
    const last = systems[systems.length - 1];
    if (!last || last.bars.length >= PER_LINE || bar.first) systems.push({ label: bar.first ? bar.section : null, bars: [] });
    systems[systems.length - 1].bars.push({ bar, index });
  });

  const hasMute = strokes.some((s) => s.kind === 'X');
  const hasAccent = strokes.some((s) => s.accent);

  return (
    <div className="space-y-4">
      {systems.map((sys, si) => (
        <div key={si}>
          {sys.label && <div className="label mb-1">{sys.label}</div>}
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block" role="img" aria-label={sys.bars.map((b) => b.bar.chord ?? '').join(', ')}>
            {/* string names */}
            {STRING_LABELS.map((n, i) => <text key={n} x={LABEL_W - 6} y={Y_TOP + i * GAP + 3} textAnchor="end" fontSize={9.5} fontWeight={700} fill="currentColor" opacity={0.7}>{n}</text>)}
            {/* staff lines across the whole system */}
            {STRING_LABELS.map((_, i) => <line key={i} x1={LABEL_W} x2={W} y1={Y_TOP + i * GAP} y2={Y_TOP + i * GAP} stroke="currentColor" strokeOpacity={0.3} strokeWidth={0.8} />)}
            {/* bars */}
            {sys.bars.map(({ bar, index }, bi) => {
              const x0 = LABEL_W + bi * barW;
              const chord = bar.chord ? transposeChord(bar.chord, transpose) : null;
              const sid = chord ? shapeIdFor(chord) : null;
              const frets = sid ? CHORDS[sid].frets : null; // low E → high e
              const active = index === activeBar;
              const showChord = chord && (bi === 0 || sys.bars[bi - 1].bar.chord !== bar.chord);
              return (
                <g key={index}>
                  {active && <rect x={x0} y={2} width={barW} height={H - 4} rx={4} fill="rgb(var(--tint))" fillOpacity={0.08} />}
                  <line x1={x0} x2={x0} y1={Y_TOP} y2={Y_TOP + GAP * 5} stroke="currentColor" strokeWidth={bi === 0 ? 1.6 : 1} />
                  {showChord && <text x={x0 + 4} y={8} fontSize={11} fontWeight={700} fill="rgb(var(--tint))">{chord}</text>}
                  {strokes.map((s, k) => {
                    const cx = x0 + SLOT * k + SLOT / 2;
                    const played = s.kind !== '-';
                    return (
                      <g key={k}>
                        {/* stroke direction and accent */}
                        {played && <text x={cx} y={Y_ARROW} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor" opacity={s.kind === 'X' ? 0.55 : 1}>{s.kind === 'U' ? '↑' : '↓'}</text>}
                        {s.accent && <text x={cx + 7} y={Y_ARROW - 1} textAnchor="start" fontSize={8} fontWeight={800} fill="rgb(var(--tint))">&gt;</text>}
                        {/* frets on each string, thin e at the top */}
                        {played && frets && STRING_LABELS.map((_, row) => {
                          const f = frets[5 - row];
                          const y = Y_TOP + row * GAP;
                          if (s.kind === 'X') return <text key={row} x={cx} y={y + 3} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="currentColor" opacity={0.6} style={{ paintOrder: 'stroke' }} stroke="rgb(var(--surface))" strokeWidth={3.5}>×</text>;
                          if (f < 0) return null;
                          return <text key={row} x={cx} y={y + 3} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="currentColor" style={{ paintOrder: 'stroke' }} stroke="rgb(var(--surface))" strokeWidth={3.5}>{f}</text>;
                        })}
                        {played && !frets && chord && <text x={cx} y={Y_TOP + GAP * 2.5 + 3} textAnchor="middle" fontSize={8} fontWeight={700} fill="currentColor" style={{ paintOrder: 'stroke' }} stroke="rgb(var(--surface))" strokeWidth={3}>{chord}</text>}
                        {/* beat count */}
                        <text x={cx} y={Y_COUNT} textAnchor="middle" fontSize={9} fontWeight={labels[k] === '&' ? 500 : 700} fill="currentColor" opacity={labels[k] === '&' ? 0.45 : 0.75}>{labels[k]}</text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
            <line x1={W - 0.8} x2={W - 0.8} y1={Y_TOP} y2={Y_TOP + GAP * 5} stroke="currentColor" strokeWidth={sys.bars.length === PER_LINE ? 1.6 : 0.8} strokeOpacity={sys.bars.length === PER_LINE ? 1 : 0.4} />
          </svg>
          {/* lyrics under each bar */}
          <div className="grid gap-x-2 pr-1" style={{ gridTemplateColumns: `repeat(${PER_LINE}, minmax(0, 1fr))`, paddingLeft: `${(LABEL_W / W) * 100}%` }}>
            {sys.bars.map(({ bar, index }) => <div key={index} className={`leading-tight break-words ${index === activeBar ? 'text-ink font-semibold' : 'text-muted'}`} style={{ fontSize: lyricSize }}>{bar.lyric}</div>)}
          </div>
        </div>
      ))}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-caption text-muted pt-1">
        <span><b className="text-ink">↓</b> down strum</span><span><b className="text-ink">↑</b> up strum</span>{hasMute && <span><b className="text-ink">×</b> muted strum</span>}{hasAccent && <span><b className="text-tint">&gt;</b> accent</span>}<span><b className="text-ink">0</b> open string</span>
      </div>
    </div>
  );
}
