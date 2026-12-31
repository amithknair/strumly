import { useMemo } from 'react';
import type { SheetLine } from '../lib/chordsheet';
import { transposeChord } from '../lib/chordsheet';
import { buildBars, parseStrokes } from './ScoreSheet';

const PER_ROW = 4;

/**
 * Beginner chart: chord names in bars separated by bar lines, read left to right,
 * one chord per bar, lyrics small under each bar, and the strumming pattern at the foot.
 */
export function ChordChart({ lines, strum, timeSig, transpose = 0, activeBar = -1, lyricSize = 11, onChord }: { lines: SheetLine[]; strum: string; timeSig: string; transpose?: number; activeBar?: number; lyricSize?: number; onChord?: (name: string) => void }) {
  const bars = useMemo(() => buildBars(lines, 1), [lines]);
  const group = timeSig === '6/8' ? 3 : 2; // eighth-note slots per beat
  const beats = useMemo(() => parseStrokes(strum).filter((_, k) => k % group === 0), [strum, group]);

  const sections: { label: string | null; rows: { index: number; chord: string | null; lyric: string }[][] }[] = [];
  bars.forEach((bar, index) => {
    if (!sections.length || bar.first) sections.push({ label: bar.first ? bar.section : null, rows: [] });
    const sec = sections[sections.length - 1];
    const row = sec.rows[sec.rows.length - 1];
    if (!row || row.length >= PER_ROW) sec.rows.push([]);
    sec.rows[sec.rows.length - 1].push({ index, chord: bar.chord ? transposeChord(bar.chord, transpose) : null, lyric: bar.lyric });
  });

  return (
    <div className="space-y-5">
      {sections.map((sec, si) => (
        <div key={si}>
          {sec.label && <div className="bg-ink text-bg text-caption font-bold uppercase tracking-wider text-center rounded-md py-1 mb-3">{sec.label}</div>}
          <div className="space-y-3">
            {sec.rows.map((row, ri) => (
              <div key={ri} className="grid" style={{ gridTemplateColumns: `repeat(${PER_ROW}, minmax(0, 1fr))` }}>
                {row.map((b, bi) => (
                  <div key={b.index} className={`min-w-0 border-l-2 border-ink/80 pl-1.5 ${bi === row.length - 1 ? 'border-r-2' : ''} ${b.index === activeBar ? 'bg-tint/10 rounded-sm' : ''}`}>
                    <button onClick={() => b.chord && onChord?.(b.chord)} className={`block w-full text-left font-bold tracking-tight leading-none truncate ${b.chord ? 'text-ink' : 'text-muted'}`} style={{ fontSize: 22 }}>{b.chord ?? '%'}</button>
                    {b.lyric && <div className="text-muted leading-tight mt-1 break-words pr-1" style={{ fontSize: lyricSize }}>{b.lyric}</div>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="pt-2 border-t border-line">
        <div className="label text-center">Strumming pattern</div>
        <div className="flex justify-center items-baseline mt-1 font-bold tracking-tight" style={{ fontSize: 24 }}>
          {beats.map((s, i) => (
            <span key={i} className="flex items-baseline">
              {i > 0 && <span className="text-muted/50 mx-0.5">–</span>}
              <span className={s.kind === '-' ? 'text-muted/60' : 'text-ink'}>{s.kind === '-' ? '·' : s.kind}</span>
            </span>
          ))}
        </div>
        <p className="text-caption text-muted text-center mt-1">One chord per bar, {beats.length} beats in a bar. D is one down strum on the beat.</p>
      </div>
    </div>
  );
}
