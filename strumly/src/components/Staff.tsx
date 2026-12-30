import { useMemo, useState } from 'react';
import { playMidi } from '../lib/audio';
import { useStore } from '../lib/store';
import { IconPlay } from './Icons';

const STEP: Record<string, number> = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const BEATS: Record<string, number> = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };
const GLYPH: Record<string, string> = { '#': '♯', b: '♭', n: '♮' };
const SHARP_ORDER = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
const FLAT_ORDER = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
// staff steps (E4 = 0) where key-signature accidentals are printed
const SHARP_STEPS = [8, 5, 9, 6, 3, 7, 4];
const FLAT_STEPS = [4, 7, 3, 6, 2, 5, 1];

export interface StaffEvent {
  kind: 'note' | 'rest' | 'bar';
  raw: string;
  dur: string;
  beats: number;
  dotted: boolean;
  letter?: string;
  acc?: string;      // accidental printed in front of the note
  octave?: number;
  step?: number;     // diatonic steps above the bottom line (E4)
  midi?: number;     // written pitch
  label?: string;    // e.g. F♯
  pos?: { string: number; fret: number };
}

/**
 * Token grammar: `E4:q` (pitch:duration), `F#4:e.` (dotted), `r:h` (rest), `|` (bar line),
 * optional `@string-fret` to pair the note with a tab position, e.g. `G5:q@1-3`.
 * Durations: w h q e s. Accidentals: # b n. Accidentals carry through the bar.
 */
export function parseStaff(tokens: string[], keySig = 0): StaffEvent[] {
  const out: StaffEvent[] = [];
  let carry: Record<string, string> = {};
  for (const raw of tokens) {
    if (raw === '|') { out.push({ kind: 'bar', raw, dur: '', beats: 0, dotted: false }); carry = {}; continue; }
    const [head, posStr] = raw.split('@');
    const [pitch, durRaw = 'q'] = head.split(':');
    const dotted = durRaw.endsWith('.');
    const dur = durRaw.replace('.', '');
    const beats = (BEATS[dur] ?? 1) * (dotted ? 1.5 : 1);
    if (pitch === 'r') { out.push({ kind: 'rest', raw, dur, beats, dotted }); continue; }
    const m = /^([A-G])([#bn]?)(\d)$/.exec(pitch);
    if (!m) continue;
    const letter = m[1], explicit = m[2], octave = parseInt(m[3], 10);
    const step = (octave - 4) * 7 + STEP[letter] - STEP.E;
    const key = letter + octave;
    let acc = explicit;
    if (acc) carry[key] = acc; else if (carry[key]) acc = carry[key];
    const keyAcc = keySig > 0 ? (SHARP_ORDER.slice(0, keySig).includes(letter) ? '#' : '') : keySig < 0 ? (FLAT_ORDER.slice(0, -keySig).includes(letter) ? 'b' : '') : '';
    const eff = acc === 'n' ? '' : acc || keyAcc;
    const midi = 12 * (octave + 1) + SEMI[letter] + (eff === '#' ? 1 : eff === 'b' ? -1 : 0);
    const pos = posStr ? { string: parseInt(posStr.split('-')[0], 10), fret: parseInt(posStr.split('-')[1], 10) } : undefined;
    out.push({ kind: 'note', raw, dur, beats, dotted, letter, acc: explicit || undefined, octave, step, midi, label: letter + (eff ? GLYPH[eff] : ''), pos });
  }
  return out;
}

export function Staff({ notes, keySig = 0, timeSig, showNames = false, bpm = 90, transpose = -12, playable = true, className = '' }: {
  notes: string[]; keySig?: number; timeSig?: string; showNames?: boolean; bpm?: number;
  /** guitar is written an octave above sounding pitch, so playback transposes down by default */
  transpose?: number; playable?: boolean; className?: string;
}) {
  const events = useMemo(() => parseStaff(notes, keySig), [notes, keySig]);
  const soundOn = useStore((s) => s.soundOn);
  const [cursor, setCursor] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const hasTab = events.some((e) => e.pos);
  const yOf = (step: number) => 40 - step * 5;

  // horizontal layout
  let x = 48;
  const keyX = x;
  if (keySig) x += Math.abs(keySig) * 9 + 6;
  const timeX = x;
  if (timeSig) x += 26;
  const xs = events.map((e) => { const here = x; x += e.kind === 'bar' ? 18 : 38; return here; });
  const width = x + 6;

  // vertical extent
  const steps = events.filter((e) => e.kind === 'note').map((e) => e.step!);
  const top = Math.min(-28, yOf(Math.max(8, ...steps)) - 38);
  let bottom = Math.max(66, yOf(Math.min(0, ...steps)) + 40);
  const namesY = showNames ? bottom : 0;
  if (showNames) bottom += 14;
  const tabY = hasTab ? bottom + 6 : 0;
  if (hasTab) bottom += 6 + 45 + 6;
  const height = bottom - top;

  const playOne = (e: StaffEvent) => { if (soundOn && e.kind === 'note') playMidi(e.midi! + transpose, 0, 1.2); };
  const playAll = () => {
    if (playing) return;
    setPlaying(true);
    let t = 0;
    events.forEach((e, i) => {
      if (e.kind === 'bar') return;
      const dt = (e.beats * 60) / bpm;
      window.setTimeout(() => { setCursor(i); if (e.kind === 'note' && soundOn) playMidi(e.midi! + transpose, 0, Math.min(1.8, dt + 0.25)); }, t * 1000);
      t += dt;
    });
    window.setTimeout(() => { setPlaying(false); setCursor(-1); }, t * 1000 + 200);
  };
  const noteCount = events.filter((e) => e.kind === 'note').length;
  const scale = events.length <= 2 ? 1.6 : 1; // a lone note is easier to read a little larger

  return (
    <div className={`relative ${className}`}>
      {playable && noteCount > 1 && (
        <button onClick={playAll} disabled={playing} className="absolute right-0 -top-1 flex items-center gap-1 text-tint text-footnote font-semibold disabled:opacity-50 z-10"><IconPlay size={12} /> {playing ? 'Playing' : 'Play'}</button>
      )}
      <div className="overflow-x-auto">
        <svg viewBox={`0 ${top} ${width} ${height}`} width={width * scale} height={height * scale} className="block mx-auto max-w-full h-auto text-ink">
          {/* staff lines */}
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={4} x2={width - 4} y1={i * 10} y2={i * 10} stroke="currentColor" strokeWidth={0.9} opacity={0.75} />)}
          <TrebleClef />
          {/* key signature */}
          {Array.from({ length: Math.abs(keySig) }).map((_, i) => {
            const st = keySig > 0 ? SHARP_STEPS[i] : FLAT_STEPS[i];
            return <text key={i} x={keyX + i * 9} y={yOf(st) + (keySig > 0 ? 4.5 : 2.5)} fontSize={15} fill="currentColor">{keySig > 0 ? '♯' : '♭'}</text>;
          })}
          {timeSig && (
            <g fontSize={19} fontWeight={700} fill="currentColor" textAnchor="middle">
              <text x={timeX + 9} y={18}>{timeSig.split('/')[0]}</text>
              <text x={timeX + 9} y={39}>{timeSig.split('/')[1]}</text>
            </g>
          )}
          {events.map((e, i) => {
            const cx = xs[i];
            if (e.kind === 'bar') return <line key={i} x1={cx} x2={cx} y1={0} y2={40} stroke="currentColor" strokeWidth={1.2} />;
            const hot = i === cursor;
            const color = hot ? 'rgb(var(--tint))' : 'currentColor';
            if (e.kind === 'rest') return <Rest key={i} x={cx} e={e} color={color} />;
            const y = yOf(e.step!);
            const up = e.step! < 4;
            const hollow = e.dur === 'w' || e.dur === 'h';
            const ledgers: number[] = [];
            for (let s = -2; s >= e.step!; s -= 2) ledgers.push(yOf(s));
            for (let s = 10; s <= e.step!; s += 2) ledgers.push(yOf(s));
            const sx = up ? cx + 5.6 : cx - 5.6;
            const sy = up ? y - 32 : y + 32;
            const flags = e.dur === 'e' ? 1 : e.dur === 's' ? 2 : 0;
            return (
              <g key={i} onClick={() => playOne(e)} className={playable ? 'cursor-pointer' : ''} style={{ color }}>
                {ledgers.map((ly) => <line key={ly} x1={cx - 10} x2={cx + 10} y1={ly} y2={ly} stroke="currentColor" strokeWidth={1} />)}
                {e.acc && <text x={cx - 17} y={y + 5} fontSize={15} fill="currentColor">{GLYPH[e.acc]}</text>}
                <ellipse cx={cx} cy={y} rx={6.2} ry={4.3} transform={`rotate(-20 ${cx} ${y})`} fill={hollow ? 'none' : 'currentColor'} stroke="currentColor" strokeWidth={1.8} />
                {e.dur !== 'w' && <line x1={sx} x2={sx} y1={y} y2={sy} stroke="currentColor" strokeWidth={1.4} />}
                {Array.from({ length: flags }).map((_, f) => {
                  const fy = sy + (up ? f * 7 : -f * 7);
                  return <path key={f} d={up ? `M ${sx} ${fy} c 0.5 6 8 7 7.5 17` : `M ${sx} ${fy} c 0.5 -6 8 -7 7.5 -17`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />;
                })}
                {e.dotted && <circle cx={cx + 10.5} cy={e.step! % 2 === 0 ? y - 5 : y} r={1.6} fill="currentColor" />}
                {showNames && <text x={cx} y={namesY} fontSize={11} fontWeight={600} textAnchor="middle" fill="currentColor">{e.label}</text>}
                {hasTab && e.pos && (
                  <g>
                    <rect x={cx - 6} y={tabY + (e.pos.string - 1) * 9 - 5.5} width={12} height={11} fill="rgb(var(--surface))" />
                    <text x={cx} y={tabY + (e.pos.string - 1) * 9 + 4} fontSize={11} fontWeight={700} textAnchor="middle" fill="currentColor">{e.pos.fret}</text>
                  </g>
                )}
              </g>
            );
          })}
          {hasTab && (
            <g opacity={0.75}>
              {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={4} x2={width - 4} y1={tabY + i * 9} y2={tabY + i * 9} stroke="currentColor" strokeWidth={0.8} />)}
              <text x={14} y={tabY + 18} fontSize={9} fontWeight={700} fill="currentColor" textAnchor="middle" transform={`rotate(-90 14 ${tabY + 18})`}>TAB</text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}

function TrebleClef() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" transform="translate(8 0)">
      <path d="M 12 -22 L 10.5 50" />
      <path d="M 10.5 50 C 10.5 56 3 56 3 51 C 3 48 6 46.5 9 48.5" />
      <path d="M 12 -22 C 17 -14 15 -4 7 4 C 2 9 -0.5 18 0.5 27 C 2 37 9 43 15 41 C 20 39 21 31 17 27 C 13 23 6 24 5 30 C 4 35 8 38 12 37" />
    </g>
  );
}

function Rest({ x, e, color }: { x: number; e: StaffEvent; color: string }) {
  if (e.dur === 'w') return <rect x={x - 6} y={10} width={12} height={5} fill={color} />;
  if (e.dur === 'h') return <rect x={x - 6} y={15} width={12} height={5} fill={color} />;
  if (e.dur === 'q') return <path d={`M ${x - 3} 9 l 6 7 l -5 6 l 6 8 c -5 -3 -8 0 -5 5 c -5 -3 -6 -8 -2 -10 l -5 -6 l 5 -6 z`} fill={color} />;
  // eighth / sixteenth
  return (
    <g stroke={color} fill={color}>
      <circle cx={x - 3} cy={21} r={2.2} />
      <path d={`M ${x - 3} 21 c 2 3 5 2 7 -2 l -4.5 15`} fill="none" strokeWidth={1.5} strokeLinecap="round" />
      {e.dur === 's' && <><circle cx={x - 4.5} cy={27} r={2.2} /><path d={`M ${x - 4.5} 27 c 2 3 5 2 6.5 -2`} fill="none" strokeWidth={1.5} /></>}
    </g>
  );
}
