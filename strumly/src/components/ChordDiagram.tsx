import { CHORDS, type ChordShape } from '../data/chords';
import { strumChord } from '../lib/audio';
import { useStore } from '../lib/store';

interface Props {
  chord: string | ChordShape;
  size?: number;
  showName?: boolean;
  playable?: boolean;
  /** override fingers for interactive building (6 values low→high, -1 muted, 0 open, >0 fret) */
  frets?: number[];
  onTap?: (stringIdx: number, fret: number) => void; // stringIdx 0 = low E
  highlightErrors?: boolean[];
  hideFingers?: boolean;
}

export function ChordDiagram({ chord, size = 140, showName = true, playable = true, frets: overrideFrets, onTap, highlightErrors, hideFingers }: Props) {
  const shape = typeof chord === 'string' ? CHORDS[chord] : chord;
  const soundOn = useStore((s) => s.soundOn);
  const flip = useStore((s) => s.profile?.handedness === 'left');
  if (!shape) return null;
  const frets = overrideFrets ?? shape.frets;
  const baseFret = shape.baseFret ?? 1;
  const nFrets = 5;
  const w = size;
  const h = size * 1.18;
  const padX = w * 0.14;
  const padTop = h * 0.2;
  const gridW = w - padX * 2;
  const gridH = h - padTop - h * 0.08;
  const sx = gridW / 5;
  const sy = gridH / nFrets;
  const stringX = (i: number) => padX + (flip ? 5 - i : i) * sx;
  const fretY = (f: number) => padTop + (f - 0.5) * sy;

  const play = () => {
    if (!playable || !soundOn) return;
    strumChord({ ...shape, frets });
  };

  return (
    <div className={`inline-flex flex-col items-center ${playable ? 'cursor-pointer group' : ''}`} onClick={onTap ? undefined : play} title={playable ? 'Tap to hear' : undefined}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="select-none">
        {/* nut or base fret label */}
        {baseFret === 1 ? (
          <rect x={padX - 1} y={padTop - 3} width={gridW + 2} height={4} rx={1} fill="currentColor" />
        ) : (
          <text x={flip ? w - padX + 6 : padX - 8} y={padTop + sy * 0.5 + 4} fontSize={size * 0.085} fontWeight={800} textAnchor={flip ? 'start' : 'end'} fill="currentColor">{baseFret}fr</text>
        )}
        {/* frets */}
        {Array.from({ length: nFrets + 1 }).map((_, i) => (
          <line key={i} x1={padX} x2={padX + gridW} y1={padTop + i * sy} y2={padTop + i * sy} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.2} />
        ))}
        {/* strings */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} x1={stringX(i)} x2={stringX(i)} y1={padTop} y2={padTop + gridH} stroke="currentColor" strokeOpacity={0.7} strokeWidth={1 + (5 - i) * 0.25} />
        ))}
        {/* barre */}
        {shape.barre && !overrideFrets && (
          <rect x={Math.min(stringX(6 - shape.barre.from), stringX(6 - shape.barre.to)) - sx * 0.22} y={fretY(shape.barre.fret - baseFret + 1) - sy * 0.28} width={Math.abs(stringX(6 - shape.barre.to) - stringX(6 - shape.barre.from)) + sx * 0.44} height={sy * 0.56} rx={sy * 0.28} fill="rgb(var(--tint))" />
        )}
        {/* open / muted markers + dots */}
        {frets.map((f, i) => {
          const x = stringX(i);
          if (f < 0) return <text key={i} x={x} y={padTop - 8} textAnchor="middle" fontSize={size * 0.09} fontWeight={800} fill="rgb(var(--red))">✕</text>;
          if (f === 0) return <circle key={i} cx={x} cy={padTop - 11} r={size * 0.035} fill="none" stroke="currentColor" strokeWidth={1.6} />;
          const rel = f - baseFret + 1;
          const err = highlightErrors?.[i];
          return (
            <g key={i}>
              <circle cx={x} cy={fretY(rel)} r={sx * 0.36} fill={err ? 'rgb(var(--red))' : 'rgb(var(--tint))'} className="transition-all" />
              {!hideFingers && shape.fingers[i] > 0 && !overrideFrets && (
                <text x={x} y={fretY(rel) + size * 0.035} textAnchor="middle" fontSize={size * 0.085} fontWeight={900} fill="#fff">{shape.fingers[i]}</text>
              )}
            </g>
          );
        })}
        {/* tap targets */}
        {onTap &&
          Array.from({ length: 6 }).map((_, i) =>
            Array.from({ length: nFrets + 1 }).map((__, f) => (
              <rect
                key={`${i}-${f}`}
                x={stringX(i) - sx / 2}
                y={f === 0 ? padTop - sy * 0.8 : fretY(f) - sy / 2}
                width={sx}
                height={f === 0 ? sy * 0.8 : sy}
                fill="transparent"
                className="cursor-pointer hover:fill-tint/10"
                onClick={() => onTap(i, f === 0 ? (frets[i] === 0 ? -1 : 0) : f + baseFret - 1)}
              />
            )),
          )}
      </svg>
      {showName && (
        <div className="text-center -mt-1">
          <div className="font-bold text-base leading-tight">{shape.id.replace('sharp', '#').replace('barre', '')}</div>
          <div className="text-[11px] text-muted font-semibold">{shape.name}</div>
        </div>
      )}
      {playable && !onTap && <div className="text-[10px] text-tint font-bold opacity-0 group-hover:opacity-100 transition">▶ tap to hear</div>}
    </div>
  );
}
