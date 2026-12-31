import { useMemo } from 'react';
import type { SheetLine } from '../lib/chordsheet';
import { transposeChord } from '../lib/chordsheet';

export type StrumLevel = 'beginner' | 'intermediate' | 'expert';
export const LEVEL_LABEL: Record<StrumLevel, string> = { beginner: 'Beginner', intermediate: 'Intermediate', expert: 'Expert' };

/** Extended strum notation: D down, U up, X muted strum, - rest; a trailing > accents the stroke. */
export interface Stroke { kind: 'D' | 'U' | 'X' | '-'; accent: boolean }
export function parseStrokes(pattern: string): Stroke[] {
  return pattern.trim().split(/\s+/).map((t) => ({ kind: (t[0] === 'D' || t[0] === 'U' || t[0] === 'X' ? t[0] : '-') as Stroke['kind'], accent: t.includes('>') }));
}

/** Pattern for a level. Intermediate is the song's own pattern. */
export function levelPattern(level: StrumLevel, songStrum: string, timeSig: string): string {
  if (level === 'intermediate') return songStrum;
  if (level === 'beginner') return timeSig === '4/4' ? 'D - D - D - D -' : timeSig === '3/4' ? 'D - D - D -' : 'D - - D - -';
  return timeSig === '4/4' ? 'D - D> U X U D> U' : timeSig === '3/4' ? 'D - D> U X U' : 'D> - U D> X U';
}
export const LEVEL_HINT: Record<StrumLevel, string> = {
  beginner: 'One down strum on every beat. Count out loud and change chords on beat one.',
  intermediate: "The song's own pattern: down strums on the beats, up strums on the ands.",
  expert: 'Accents (>) on beats two and four and a muted percussive strum (×) on beat three. Keep the hand moving down-up the whole time.',
};

export interface Bar { chord: string | null; lyric: string; section: string | null; first: boolean }

/** One bar per chord (or per chord-less lyric line). Sections start a new system. */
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
    // lyric before the first chord belongs to the previous bar
    const lead = l.tokens[0].chord ? '' : l.tokens[0].text;
    let carry = '';
    if (lead.trim()) { if (bars.length) bars[bars.length - 1].lyric = (bars[bars.length - 1].lyric + ' ' + lead.trim()).trim(); else carry = lead.trim() + ' '; }
    for (const t of l.tokens) { if (!t.chord) continue; push(t.chord, carry + t.text); carry = ''; prev = t.chord; }
  }
  return bars;
}

const PER_SYSTEM = 4;

/**
 * Sheet-music style layout: systems of four bars on ruled staves, chord names above,
 * rhythm slashes with strum arrows on the staff, lyrics underneath.
 */
export function ScoreSheet({ lines, strum, timeSig, level = 'intermediate', transpose = 0, barsPerChord = 1, activeBar = -1, lyricSize = 11 }: { lines: SheetLine[]; strum: string; timeSig: string; level?: StrumLevel; transpose?: number; barsPerChord?: number; activeBar?: number; lyricSize?: number }) {
  const bars = useMemo(() => buildBars(lines, barsPerChord), [lines, barsPerChord]);
  const strokes = useMemo(() => parseStrokes(levelPattern(level, strum, timeSig)), [level, strum, timeSig]);
  const beats = timeSig === '4/4' ? 4 : timeSig === '3/4' ? 3 : 6;
  const perBeat = Math.max(1, Math.round(strokes.length / beats));

  // split into systems of four bars, breaking at sections
  const systems: { label: string | null; bars: { bar: Bar; index: number }[] }[] = [];
  bars.forEach((bar, index) => {
    const last = systems[systems.length - 1];
    if (!last || last.bars.length >= PER_SYSTEM || bar.first) systems.push({ label: bar.first ? bar.section : null, bars: [] });
    systems[systems.length - 1].bars.push({ bar, index });
  });

  return (
    <div className="space-y-5">
      {systems.map((sys, si) => (
        <div key={si}>
          {sys.label && <div className="label mb-1.5">{sys.label}</div>}
          <div className="grid" style={{ gridTemplateColumns: `repeat(${PER_SYSTEM}, minmax(0, 1fr))` }}>
            {sys.bars.map(({ bar, index }, bi) => {
              const chord = bar.chord ? transposeChord(bar.chord, transpose) : null;
              const showChord = chord && (bi === 0 || sys.bars[bi - 1].bar.chord !== bar.chord);
              const active = index === activeBar;
              return (
                <div key={index} className={`min-w-0 rounded-[6px] transition-colors ${active ? 'bg-tint/10' : ''}`}>
                  <div className={`h-5 px-1 text-footnote font-semibold tabular-nums truncate ${active ? 'text-tint' : 'text-tint/90'}`}>{showChord ? chord : ''}</div>
                  <BarStaff strokes={strokes} beats={beats} perBeat={perBeat} first={bi === 0} last={bi === sys.bars.length - 1} active={active} />
                  <div className="px-1 pt-1 text-muted leading-tight break-words" style={{ fontSize: lyricSize, minHeight: lyricSize * 2.4 }}>{bar.lyric}</div>
                </div>
              );
            })}
            {/* pad a short final system so the staves stay four bars wide */}
            {Array.from({ length: PER_SYSTEM - sys.bars.length }).map((_, i) => <div key={`pad-${i}`} className="min-w-0"><div className="h-5" /><BarStaff strokes={[]} beats={beats} perBeat={perBeat} first={false} last={i === PER_SYSTEM - sys.bars.length - 1} empty /></div>)}
          </div>
        </div>
      ))}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-caption text-muted pt-1">
        <span><b className="text-ink">↓</b> down</span><span><b className="text-ink">↑</b> up</span><span><b className="text-ink">×</b> mute</span><span><b className="text-ink">&gt;</b> accent</span><span><b className="text-ink">/</b> one beat</span>
      </div>
    </div>
  );
}

/** One bar: four ruled lines, a slash per beat, strum arrows under the slashes. */
function BarStaff({ strokes, beats, perBeat, first, last, active = false, empty = false }: { strokes: Stroke[]; beats: number; perBeat: number; first: boolean; last: boolean; active?: boolean; empty?: boolean }) {
  const W = 100, H = 64;
  const lines = [14, 22, 30, 38];
  const slotW = W / (beats * perBeat);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block" aria-hidden preserveAspectRatio="none">
      {lines.map((y) => <line key={y} x1={0} x2={W} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.28} strokeWidth={0.6} vectorEffect="non-scaling-stroke" />)}
      <line x1={0.5} x2={0.5} y1={lines[0]} y2={lines[3]} stroke="currentColor" strokeOpacity={first ? 0.9 : 0.45} strokeWidth={first ? 1.6 : 0.8} vectorEffect="non-scaling-stroke" />
      {last && <line x1={W - 0.6} x2={W - 0.6} y1={lines[0]} y2={lines[3]} stroke="currentColor" strokeOpacity={0.9} strokeWidth={1.6} vectorEffect="non-scaling-stroke" />}
      {!empty && strokes.map((s, i) => {
        const x = slotW * i + slotW / 2;
        const onBeat = i % perBeat === 0;
        const col = s.kind === '-' ? 'rgb(var(--fill))' : active ? 'rgb(var(--tint))' : 'currentColor';
        return (
          <g key={i} fill={col} stroke={col}>
            {onBeat && s.kind !== '-' && <line x1={x - 3.2} y1={lines[2] + 2} x2={x + 3.2} y2={lines[0] + 1} strokeWidth={1.8} strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
            {onBeat && s.kind === '-' && <line x1={x - 3.2} y1={lines[2] + 2} x2={x + 3.2} y2={lines[0] + 1} strokeWidth={1.2} strokeLinecap="round" strokeOpacity={0.35} vectorEffect="non-scaling-stroke" />}
            {s.kind === 'X' && <g strokeWidth={1.6} vectorEffect="non-scaling-stroke"><line x1={x - 3} y1={lines[1] - 1} x2={x + 3} y2={lines[2] + 1} /><line x1={x + 3} y1={lines[1] - 1} x2={x - 3} y2={lines[2] + 1} /></g>}
            {s.accent && <text x={x} y={lines[0] - 4} textAnchor="middle" fontSize={9} fontWeight={800} stroke="none">&gt;</text>}
            {s.kind !== '-' && (
              <g stroke="none"><text x={x} y={H - 6} textAnchor="middle" fontSize={11} fontWeight={700} fillOpacity={s.kind === 'X' ? 0.55 : 1}>{s.kind === 'U' ? '↑' : '↓'}</text></g>
            )}
            {s.kind === '-' && <circle cx={x} cy={H - 10} r={1} stroke="none" fillOpacity={0.6} />}
          </g>
        );
      })}
    </svg>
  );
}
