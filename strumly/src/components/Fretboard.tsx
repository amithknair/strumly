import { noteNameAt, STRING_NAMES } from '../lib/music';
import { playNote } from '../lib/audio';
import { useStore } from '../lib/store';

export interface FretHighlight { string: number; fret: number; label?: string; color?: string }

interface Props {
  from?: number;
  to?: number;
  highlights?: FretHighlight[];
  showNotes?: boolean | ((s: number, f: number) => boolean);
  onTap?: (string: number, fret: number) => void; // string 1 = high e
  playable?: boolean;
  compact?: boolean;
  inScale?: (midiClass: number) => boolean;
  rootClass?: number;
}

export function Fretboard({ from = 0, to = 12, highlights = [], showNotes = false, onTap, playable = true, compact = false, inScale, rootClass }: Props) {
  const soundOn = useStore((s) => s.soundOn);
  const flip = useStore((s) => s.profile?.handedness === 'left');
  const nFrets = to - from + 1;
  const fretW = compact ? 44 : 56;
  const stringGap = compact ? 22 : 28;
  const padL = 40;
  const w = padL + nFrets * fretW + 12;
  const h = stringGap * 6 + 30;
  const fx = (f: number) => {
    const i = f - from;
    return flip ? w - 12 - (i + 0.5) * fretW : padL + (i + 0.5) * fretW;
  };
  const sy = (s: number) => 14 + (s - 1) * stringGap; // string 1 at top
  const markers = [3, 5, 7, 9, 15, 17, 19, 21];

  const tap = (s: number, f: number) => {
    if (playable && soundOn) playNote(s, f);
    onTap?.(s, f);
  };

  return (
    <div className="overflow-x-auto -mx-1 px-1">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="select-none text-ink" style={{ minWidth: w }}>
        {/* fret wires */}
        {Array.from({ length: nFrets + 1 }).map((_, i) => {
          const x = flip ? w - 12 - i * fretW : padL + i * fretW;
          const isNut = from + i === 0;
          return <line key={i} x1={x} x2={x} y1={sy(1) - 6} y2={sy(6) + 6} stroke="currentColor" strokeOpacity={isNut ? 0.9 : 0.3} strokeWidth={isNut ? 5 : 1.5} />;
        })}
        {/* markers */}
        {Array.from({ length: nFrets }).map((_, i) => {
          const f = from + i;
          if (f === 0) return null;
          const x = fx(f);
          const mid = (sy(3) + sy(4)) / 2;
          if (f === 12 || f === 24) return <g key={f}><circle cx={x} cy={(sy(2) + sy(3)) / 2} r={4} fill="currentColor" opacity={0.15} /><circle cx={x} cy={(sy(4) + sy(5)) / 2} r={4} fill="currentColor" opacity={0.15} /></g>;
          if (markers.includes(f)) return <circle key={f} cx={x} cy={mid} r={4} fill="currentColor" opacity={0.15} />;
          return null;
        })}
        {/* strings */}
        {Array.from({ length: 6 }).map((_, i) => {
          const s = i + 1;
          return <line key={s} x1={flip ? 12 : padL} x2={flip ? w - 12 : w - 12} y1={sy(s)} y2={sy(s)} stroke="currentColor" strokeOpacity={0.75} strokeWidth={0.8 + (s - 1) * 0.35} />;
        })}
        {/* string labels */}
        {Array.from({ length: 6 }).map((_, i) => {
          const s = i + 1;
          return <text key={s} x={flip ? w - 4 : padL - 10} y={sy(s) + 4} textAnchor={flip ? 'start' : 'end'} fontSize={11} fontWeight={800} fill="currentColor" opacity={0.6}>{STRING_NAMES[6 - s]}</text>;
        })}
        {/* fret numbers */}
        {Array.from({ length: nFrets }).map((_, i) => {
          const f = from + i;
          return <text key={f} x={fx(f)} y={h - 6} textAnchor="middle" fontSize={10} fontWeight={700} fill="currentColor" opacity={0.5}>{f}</text>;
        })}
        {/* scale notes */}
        {inScale &&
          Array.from({ length: 6 }).map((_, i) =>
            Array.from({ length: nFrets }).map((__, j) => {
              const s = i + 1, f = from + j;
              const name = noteNameAt(s, f);
              const cls = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].indexOf(name);
              if (!inScale(cls)) return null;
              const isRoot = cls === rootClass;
              return (
                <g key={`${s}-${f}`}>
                  <circle cx={fx(f)} cy={sy(s)} r={10} fill={isRoot ? 'rgb(var(--tint))' : 'rgb(var(--tint))'} opacity={isRoot ? 1 : 0.8} />
                  <text x={fx(f)} y={sy(s) + 3.5} textAnchor="middle" fontSize={9} fontWeight={800} fill="#fff">{name}</text>
                </g>
              );
            }),
          )}
        {/* highlights */}
        {highlights.map((hl, i) => (
          <g key={i}>
            <circle cx={fx(hl.fret)} cy={sy(hl.string)} r={11} fill={hl.color ?? 'rgb(var(--tint))'} />
            <text x={fx(hl.fret)} y={sy(hl.string) + 4} textAnchor="middle" fontSize={10} fontWeight={900} fill="#fff">{hl.label ?? noteNameAt(hl.string, hl.fret)}</text>
          </g>
        ))}
        {/* all note names */}
        {showNotes &&
          Array.from({ length: 6 }).map((_, i) =>
            Array.from({ length: nFrets }).map((__, j) => {
              const s = i + 1, f = from + j;
              const show = typeof showNotes === 'function' ? showNotes(s, f) : true;
              if (!show || highlights.some((hl) => hl.string === s && hl.fret === f) || inScale) return null;
              return <text key={`${s}-${f}`} x={fx(f)} y={sy(s) + 3.5} textAnchor="middle" fontSize={9} fontWeight={700} fill="currentColor" opacity={0.45}>{noteNameAt(s, f)}</text>;
            }),
          )}
        {/* tap targets */}
        {(onTap || playable) &&
          Array.from({ length: 6 }).map((_, i) =>
            Array.from({ length: nFrets }).map((__, j) => {
              const s = i + 1, f = from + j;
              return <rect key={`${s}-${f}`} x={fx(f) - fretW / 2} y={sy(s) - stringGap / 2} width={fretW} height={stringGap} fill="transparent" className="cursor-pointer hover:fill-tint/10" onClick={() => tap(s, f)} />;
            }),
          )}
      </svg>
    </div>
  );
}
