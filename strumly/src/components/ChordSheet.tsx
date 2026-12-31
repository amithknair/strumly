import type { SheetLine } from '../lib/chordsheet';
import { transposeChord } from '../lib/chordsheet';

/**
 * Lyrics with chords placed over the syllable they belong to.
 * `activeLine`/`activeToken` highlight the current position during play-along.
 */
export function ChordSheet({ lines, transpose = 0, size = 15, activeLine = -1, activeToken = -1, onChord, dim = false }: { lines: SheetLine[]; transpose?: number; size?: number; activeLine?: number; activeToken?: number; onChord?: (chord: string) => void; dim?: boolean }) {
  return (
    <div className={`font-sans ${dim ? 'opacity-50' : ''}`} style={{ fontSize: size, lineHeight: 1.35 }}>
      {lines.map((l, i) => {
        if (l.kind === 'blank') return <div key={i} style={{ height: size * 0.9 }} />;
        if (l.kind === 'section') return <div key={i} className="label mt-5 mb-1.5 first:mt-0">{l.label}</div>;
        if (l.kind === 'comment') return <div key={i} className="text-muted italic" style={{ fontSize: size * 0.9 }}>{l.text}</div>;
        const isActive = i === activeLine;
        return (
          <div key={i} data-line={i} className={`flex flex-wrap items-end rounded-[8px] -mx-1 px-1 transition-colors ${isActive ? 'bg-tint/10' : ''}`} style={{ minHeight: size * 2.4 }}>
            {l.tokens.map((t, k) => {
              const chord = t.chord ? transposeChord(t.chord, transpose) : null;
              const on = isActive && k === activeToken;
              return (
                <span key={k} className="inline-flex flex-col items-start">
                  <span className={`font-semibold tabular-nums leading-none mb-0.5 whitespace-pre ${on ? 'text-white bg-tint rounded px-1 -ml-1' : 'text-tint'}`} style={{ fontSize: size * 0.9, minHeight: size * 0.9 }} onClick={chord && onChord ? () => onChord(chord) : undefined} role={chord && onChord ? 'button' : undefined}>
                    {chord ?? ' '}
                  </span>
                  <span className="whitespace-pre">{t.text || ' '}</span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
