import type { ReactNode, SVGProps } from 'react';

/* ---------- Guitar line art ---------- */

/** A horizontal acoustic guitar, drawn in currentColor with blue strings. Spans x 0..320, centred on y 60 (height 120). */
function GuitarShape({ strings = 'rgb(var(--tint))', detail = true }: { strings?: string; detail?: boolean }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round">
      {/* body */}
      <path d="M174 46 C186 26 224 24 236 38 C246 20 300 10 314 42 C324 64 314 106 276 110 C252 112 240 98 236 82 C226 98 186 94 174 74 Z" fill="rgb(var(--surface))" />
      {/* sound hole */}
      <circle cx={214} cy={60} r={15} />
      <circle cx={214} cy={60} r={18} strokeOpacity={0.35} strokeWidth={1} />
      {/* bridge */}
      <rect x={258} y={52} width={30} height={9} rx={2} fill="currentColor" />
      {/* neck */}
      <rect x={48} y={51} width={148} height={18} rx={2} fill="rgb(var(--bg))" />
      {detail && [62, 76, 89, 101, 112, 122, 131, 140, 148, 155, 162, 168, 174, 180, 186, 191].map((x) => <line key={x} x1={x} x2={x} y1={51} y2={69} strokeOpacity={0.45} strokeWidth={1} />)}
      {detail && [[95.5], [117], [135.5], [151.5]].map(([x]) => <circle key={x} cx={x} cy={60} r={1.6} fill="currentColor" stroke="none" opacity={0.5} />)}
      {detail && <><circle cx={171} cy={56} r={1.6} fill="currentColor" stroke="none" opacity={0.5} /><circle cx={171} cy={64} r={1.6} fill="currentColor" stroke="none" opacity={0.5} /></>}
      {/* nut */}
      <rect x={46} y={50} width={3} height={20} fill="currentColor" stroke="none" />
      {/* headstock */}
      <path d="M46 50 L16 44 C9 43 6 47 6 53 L6 67 C6 73 9 77 16 76 L46 70 Z" fill="rgb(var(--bg))" />
      {/* tuning pegs */}
      {[14, 26, 38].map((x, i) => (
        <g key={x}>
          <line x1={x} x2={x} y1={45 - i * 1.3} y2={34} strokeWidth={1.4} />
          <rect x={x - 3} y={29} width={6} height={6} rx={1.5} fill="currentColor" stroke="none" />
          <line x1={x} x2={x} y1={75 + i * 1.3} y2={86} strokeWidth={1.4} />
          <rect x={x - 3} y={85} width={6} height={6} rx={1.5} fill="currentColor" stroke="none" />
        </g>
      ))}
      {/* strings: thick low E at the top */}
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={14} x2={272} y1={53.5 + i * 2.6} y2={53.5 + i * 2.6} stroke={strings} strokeWidth={1.5 - i * 0.18} strokeOpacity={0.95} />)}
    </g>
  );
}

export function GuitarArt({ className = '', ...p }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 320 120" className={className} aria-hidden {...p}>
      <GuitarShape />
    </svg>
  );
}

/** Labelled parts of the guitar, for the first lesson. */
export function GuitarAnatomy() {
  const Label = ({ x, y, tx, ty, text, anchor = 'middle' }: { x: number; y: number; tx: number; ty: number; text: string; anchor?: 'start' | 'middle' | 'end' }) => (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty + (ty < y ? 4 : -9)} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
      <circle cx={x} cy={y} r={2.2} fill="rgb(var(--tint))" />
      <text x={tx} y={ty} textAnchor={anchor} fontSize={10} fontWeight={600} fill="currentColor">{text}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 340 210" className="w-full h-auto" role="img" aria-label="Parts of the guitar: headstock, tuning pegs, nut, frets, fret markers, neck, sound hole, bridge and body">
      <g transform="translate(10 45)"><GuitarShape /></g>
      {/* above */}
      <Label x={34} y={91} tx={34} ty={22} text="Headstock" />
      <Label x={57.5} y={95} tx={72} ty={38} text="Nut" />
      <Label x={122} y={96} tx={125} ty={22} text="Frets" />
      <Label x={222} y={89} tx={222} ty={30} text="Sound hole" />
      <Label x={304} y={62} tx={312} ty={26} text="Body" />
      {/* below */}
      <Label x={36} y={133} tx={40} ty={180} text="Tuning pegs" />
      <Label x={104} y={114} tx={92} ty={160} text="Neck" />
      <Label x={161.5} y={105} tx={168} ty={194} text="Fret markers" />
      <Label x={283} y={106} tx={283} ty={182} text="Bridge" />
    </svg>
  );
}

/** The six open strings, thick to thin, with names and numbers. */
export function StringsArt({ flip = false }: { flip?: boolean }) {
  const names = ['E', 'A', 'D', 'G', 'B', 'e'];
  return (
    <svg viewBox="0 0 320 132" className="w-full h-auto" role="img" aria-label="The six strings from thick low E to thin high e">
      <rect x={70} y={6} width={230} height={120} rx={6} fill="rgb(var(--fill) / 0.12)" />
      <rect x={66} y={4} width={5} height={124} rx={1.5} fill="currentColor" />
      {names.map((n, i) => {
        const y = 18 + i * 19.2;
        return (
          <g key={n}>
            <line x1={74} x2={296} y1={y} y2={y} stroke="rgb(var(--tint))" strokeWidth={3.2 - i * 0.45} strokeLinecap="round" />
            <text x={flip ? 312 : 52} y={y + 4} textAnchor={flip ? 'start' : 'end'} fontSize={13} fontWeight={700} fill="currentColor">{n}</text>
            <text x={flip ? 40 : 24} y={y + 3.5} textAnchor="middle" fontSize={9} fontWeight={600} fill="currentColor" opacity={0.5}>{6 - i}th</text>
          </g>
        );
      })}
      <text x={185} y={12} textAnchor="middle" fontSize={9} fontWeight={600} fill="currentColor" opacity={0.5}>thickest · lowest · nearest the ceiling</text>
      <text x={185} y={129} textAnchor="middle" fontSize={9} fontWeight={600} fill="currentColor" opacity={0.5}>thinnest · highest · nearest the floor</text>
    </svg>
  );
}

/** Side view of a fingertip pressing just behind the fret wire. */
export function FrettingArt() {
  return (
    <svg viewBox="0 0 320 120" className="w-full h-auto" role="img" aria-label="Press the string just behind the fret wire with the fingertip">
      {/* fretboard */}
      <rect x={10} y={78} width={300} height={16} rx={2} fill="rgb(var(--fill) / 0.18)" stroke="currentColor" strokeOpacity={0.5} />
      {[70, 160, 250].map((x) => <rect key={x} x={x - 3} y={70} width={6} height={10} rx={2} fill="currentColor" />)}
      {/* string: rests on the frets, pressed down between them */}
      <path d="M10 68 L120 68 C130 68 138 76 146 77 L160 77 L160 70 L310 70" fill="none" stroke="rgb(var(--tint))" strokeWidth={2.2} strokeLinecap="round" />
      {/* finger */}
      <path d="M106 -2 L106 50 C106 68 114 78 128 78 L140 78 C150 78 156 70 156 58 L156 -2" fill="rgb(var(--surface))" stroke="currentColor" strokeWidth={1.6} />
      <path d="M112 30 C120 26 142 26 150 30" fill="none" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.2} />
      {/* callouts */}
      <g fontSize={10} fontWeight={600} fill="currentColor">
        <text x={200} y={30}>Fret wire</text>
        <line x1={196} y1={32} x2={163} y2={68} stroke="currentColor" strokeOpacity={0.35} />
        <text x={226} y={108} textAnchor="middle">Press here, just behind the wire</text>
        <line x1={190} y1={102} x2={150} y2={84} stroke="currentColor" strokeOpacity={0.35} />
        <text x={36} y={112} fontSize={9} opacity={0.6}>towards the headstock</text>
        <path d="M24 108 L14 108 M17 105 L14 108 L17 111" fill="none" stroke="currentColor" strokeOpacity={0.6} />
      </g>
      <text x={150} y={62} textAnchor="middle" fontSize={11} fontWeight={800} fill="rgb(var(--green))">✓</text>
    </svg>
  );
}

/* ---------- Glyph set (24 x 24, stroke) ---------- */

const GLYPHS: Record<string, ReactNode> = {
  guitar: <><path d="M11.5 12.5c-2-1.6-5-1.1-6.2.9-1 1.6-.4 3.1-1.4 4.4-1.1 1.5-1 3.5.3 4.6 1.3 1.1 3.3.9 4.6-.4 1.3-1.1 2.8-.4 4.4-1.5 2-1.3 2.4-4.3.8-6.3" /><path d="M11.5 12.5l7.5-7.5" /><path d="M18 3.5l2.5 2.5" /><circle cx="7.8" cy="17.2" r="1.3" /></>,
  pick: <><path d="M12 3c4.5 0 8 2.2 8 5.5 0 5-5 12.5-8 12.5S4 13.5 4 8.5C4 5.2 7.5 3 12 3z" /><path d="M8.5 9h7M9 12.5h6" /></>,
  chord: <><path d="M5 5h14M5 10h14M5 15h14M5 20h14" /><path d="M7 5v15M12 5v15M17 5v15" strokeOpacity=".5" /><circle cx="12" cy="7.5" r="1.9" fill="currentColor" stroke="none" /><circle cx="17" cy="12.5" r="1.9" fill="currentColor" stroke="none" /></>,
  barre: <><path d="M5 5h14M5 10h14M5 15h14M5 20h14" /><path d="M7 5v15M12 5v15M17 5v15" strokeOpacity=".5" /><rect x="5.5" y="6" width="13" height="3" rx="1.5" fill="currentColor" stroke="none" /><circle cx="17" cy="17.5" r="1.9" fill="currentColor" stroke="none" /></>,
  strum: <><path d="M7 4v12M7 16l-3-3M7 16l3-3" /><path d="M17 20V8M17 8l-3 3M17 8l3 3" /></>,
  notes: <><path d="M9 18V5l10-2v13" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></>,
  rhythm: <><path d="M3 12h2l2-6 3 12 3-9 2 5 2-2h4" /></>,
  hand: <><path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7.5" /><path d="M8 11.5L6.2 9.7a1.5 1.5 0 0 0-2.2 2l3.5 5A6 6 0 0 0 12.5 20h0a5.5 5.5 0 0 0 5.5-5.5V13" /></>,
  fretboard: <><rect x="3" y="7" width="18" height="10" rx="1.5" /><path d="M8 7v10M13 7v10M18 7v10" strokeOpacity=".5" /><path d="M3 10.5h18M3 13.5h18" strokeOpacity=".4" /><circle cx="10.5" cy="12" r="1.3" fill="currentColor" stroke="none" /></>,
  power: <><path d="M13 2L5 13h6l-1 9 8-12h-6z" /></>,
  bolt: <><path d="M13 2L5 13h6l-1 9 8-12h-6z" /><path d="M19 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" strokeWidth="1.2" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" /></>,
  theory: <><path d="M4 18a8 8 0 0 1 16 0z" /><path d="M12 10v3M7.3 12.3l1.4 1.4M16.7 12.3l-1.4 1.4" /><path d="M4 21h16" /></>,
  seven: <><circle cx="12" cy="12" r="9" /><path d="M8.5 8h7l-4 9" /></>,
  caged: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><circle cx="16.5" cy="16.5" r="2.4" fill="currentColor" stroke="none" /></>,
  modes: <><path d="M3 17a9 9 0 0 1 18 0" /><path d="M7 17a5 5 0 0 1 10 0" /><circle cx="12" cy="17" r="1.3" fill="currentColor" stroke="none" /></>,
  sparkle: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 17l.7 1.8 1.8.7-1.8.7L19 22l-.7-1.8-1.8-.7 1.8-.7z" strokeWidth="1.2" /></>,
  wave: <><path d="M3 12c2 0 2-5 4.5-5s2.5 10 4.5 10 2.5-10 4.5-10S19 12 21 12" /></>,
  keys: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M15 4v16" /><path d="M7.5 4v9h3V4M13.5 4v9h3V4" fill="currentColor" stroke="none" /></>,
  pen: <><path d="M4 20l4-1 11-11-3-3L5 16z" /><path d="M14 7l3 3" /><path d="M4 20l1-4" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H5a3 3 0 0 0 3 3M16 6h3a3 3 0 0 1-3 3" /><path d="M12 13v4M8.5 20h7M10 17h4v3h-4z" /></>,
  tuner: <><path d="M4 16a8 8 0 0 1 16 0" /><path d="M12 16l3-6" /><circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none" /><path d="M4 20h16" /><path d="M6.5 11.5l1 .7M17.5 11.5l-1 .7M12 8v1.2" strokeWidth="1.3" /></>,
  metronome: <><path d="M9 3h6l3 18H6z" /><path d="M12 17V9" /><path d="M12 9l4-4" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" /></>,
  ear: <><path d="M6 10a6 6 0 0 1 12 0c0 2.5-1.5 3.5-2.5 5S15 18 14 20a2.5 2.5 0 0 1-4.5-1" /><path d="M9.5 10a2.5 2.5 0 0 1 5 0c0 1.2-.8 1.8-1.5 2.5" /></>,
  flame: <><path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.5-2.5 1.5-3.5.2 1 .8 1.8 1.5 2 .2-2.8-.2-4.8 1-7z" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  puzzle: <><path d="M10 4h4v2.5a1.5 1.5 0 1 0 3 0V4h3v4h-2.5a1.5 1.5 0 1 0 0 3H20v4h-3v2.5a1.5 1.5 0 1 1-3 0V15h-4v2.5a1.5 1.5 0 1 1-3 0V15H4v-4h2.5a1.5 1.5 0 1 0 0-3H4V4h3v2.5a1.5 1.5 0 1 0 3 0z" /></>,
  repeat: <><path d="M17 2l4 4-4 4" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><path d="M7 22l-4-4 4-4" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></>,
  staff: <><path d="M3 7h18M3 10.5h18M3 14h18M3 17.5h18" strokeOpacity=".6" /><ellipse cx="9" cy="14" rx="2.4" ry="1.8" fill="currentColor" stroke="none" transform="rotate(-20 9 14)" /><path d="M11.2 13.5V5" /><ellipse cx="16.5" cy="10.5" rx="2.4" ry="1.8" fill="currentColor" stroke="none" transform="rotate(-20 16.5 10.5)" /><path d="M18.7 10V2.5" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0" /><path d="M12 18v3M9 21h6" /></>,
  quiz: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7" /><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none" /></>,
};

export type GlyphName = keyof typeof GLYPHS;

export function Glyph({ name, size = 20, strokeWidth = 1.7, ...p }: { name: string; size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      {GLYPHS[name] ?? GLYPHS.notes}
    </svg>
  );
}

/** Rounded blue tile holding a glyph. */
export function ArtTile({ name, size = 36, glyph, className = '', tone = 'tint' }: { name: string; size?: number; glyph?: number; className?: string; tone?: 'tint' | 'ink' | 'muted' }) {
  const toneCls = tone === 'ink' ? 'bg-ink text-bg' : tone === 'muted' ? 'bg-fill text-muted' : 'bg-tint/10 text-tint';
  return (
    <span className={`shrink-0 rounded-[12px] flex items-center justify-center ${toneCls} ${className}`} style={{ width: size, height: size }}>
      <Glyph name={name} size={glyph ?? Math.round(size * 0.56)} />
    </span>
  );
}

/* ---------- Mappings ---------- */

const MODULE_GLYPH: Record<string, string> = {
  m1: 'guitar', m2: 'pick', m3: 'chord', m4: 'strum', m5: 'notes',
  m6: 'chord', m7: 'rhythm', m8: 'hand', m9: 'fretboard', m10: 'power',
  m11: 'barre', m12: 'target', m13: 'bolt', m14: 'theory', m15: 'seven',
  m16: 'caged', m17: 'modes', m18: 'rhythm', m19: 'sparkle', m20: 'wave',
  m21: 'keys', m22: 'bolt', m23: 'pen', m24: 'trophy',
};
export const moduleGlyph = (id: string, title = '') => MODULE_GLYPH[id] ?? (/notation|staff|read/i.test(title) ? 'staff' : 'notes');
export const levelGlyph = (n: number) => ['guitar', 'chord', 'barre', 'target', 'trophy'][n - 1] ?? 'notes';
export const toolGlyph = (id: string) => ({ tuner: 'tuner', metronome: 'metronome', chords: 'chord', fretboard: 'fretboard' } as Record<string, string>)[id] ?? 'notes';
export const categoryGlyph = (c: string) => ({ warmup: 'flame', chords: 'chord', rhythm: 'rhythm', fretboard: 'fretboard', ear: 'ear', technique: 'bolt' } as Record<string, string>)[c] ?? 'notes';
export const gameGlyph = (id: string) => ({ 'chord-flash': 'bolt', 'fret-finder': 'target', 'rhythm-hero': 'rhythm', 'ear-master': 'ear', 'chord-builder': 'puzzle' } as Record<string, string>)[id] ?? 'sparkle';
export const kindGlyph = (k: string) => ({ 'chord-quiz': 'eye', 'chord-build': 'puzzle', 'fret-find': 'target', 'strum-tap': 'strum', 'rhythm-tap': 'rhythm', 'chord-change': 'repeat', 'tab-play': 'guitar', 'ear-interval': 'ear', 'ear-chord': 'ear', quiz: 'quiz', 'staff-note': 'staff' } as Record<string, string>)[k] ?? 'notes';
