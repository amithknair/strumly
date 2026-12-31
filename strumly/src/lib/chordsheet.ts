import { CHORDS } from '../data/chords';
import { NOTE_NAMES } from './music';

/** One piece of a lyric line: an optional chord that sits over `text`. */
export interface ChordToken { chord: string | null; text: string }
export type SheetLine =
  | { kind: 'section'; label: string }
  | { kind: 'comment'; text: string }
  | { kind: 'blank' }
  | { kind: 'line'; tokens: ChordToken[] };

const CHORD_RE = /^[A-G](#|b)?(maj7|maj9|maj|min|m7b5|m7|m9|m6|m|dim7|dim|aug|sus2|sus4|sus|add9|add11|add|7sus4|7|9|11|13|6|5|\+|°|ø)*(\/[A-G](#|b)?)?$/;
const DIRECTIVE_RE = /^\{\s*([a-z_]+)\s*:?\s*(.*?)\s*\}$/i;

export const isChordName = (s: string) => CHORD_RE.test(s.trim());

/** Does a line consist only of chord names (the "chords above lyrics" format)? */
export function isChordLine(line: string) {
  const parts = line.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return false;
  return parts.every((p) => isChordName(p) || p === '|' || /^N\.?C\.?$/i.test(p) || /^\(.*\)$/.test(p));
}

/** Convert "chords above lyrics" text into inline ChordPro `[C]lyric` text. Lines that already use brackets pass through. */
export function toChordPro(src: string): string {
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (isChordLine(line) && !/\[/.test(line)) {
      const next = lines[i + 1];
      if (next !== undefined && next.trim() && !isChordLine(next) && !/^\s*[[{]/.test(next)) {
        // place each chord at its column in the lyric line
        let merged = '';
        let col = 0;
        const re = /\S+/g;
        let m: RegExpExecArray | null;
        const chords: { at: number; chord: string }[] = [];
        while ((m = re.exec(line))) if (m[0] !== '|') chords.push({ at: m.index, chord: m[0] });
        for (const c of chords) {
          const at = Math.min(c.at, next.length);
          merged += next.slice(col, at) + `[${c.chord}]`;
          col = at;
        }
        merged += next.slice(col);
        out.push(merged);
        i++;
      } else {
        // chord line with no lyric underneath: keep as an instrumental line
        out.push(line.trim().split(/\s+/).filter((p) => p !== '|').map((c) => `[${c}]`).join(' '));
      }
    } else out.push(line);
  }
  return out.join('\n');
}

const SECTION_WORDS = /^(intro|verse|chorus|bridge|outro|pre-?chorus|refrain|solo|interlude|instrumental|tag|coda|ending|hook|break)\b/i;

/** Parse ChordPro-style text into lines. Accepts {directives}, [Section] headers and `Verse 1:` headers. */
export function parseSheet(src: string): { lines: SheetLine[]; meta: Record<string, string> } {
  const lines: SheetLine[] = [];
  const meta: Record<string, string> = {};
  for (const raw of toChordPro(src).split('\n')) {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) { lines.push({ kind: 'blank' }); continue; }
    const d = line.trim().match(DIRECTIVE_RE);
    if (d) {
      const key = d[1].toLowerCase();
      const val = d[2];
      if (['title', 't', 'artist', 'subtitle', 'st', 'key', 'tempo', 'time', 'capo'].includes(key)) meta[key === 't' ? 'title' : key === 'st' ? 'subtitle' : key] = val;
      else if (key === 'comment' || key === 'c' || key === 'ci') lines.push({ kind: 'comment', text: val });
      else if (key === 'start_of_chorus' || key === 'soc') lines.push({ kind: 'section', label: val || 'Chorus' });
      else if (key === 'start_of_verse' || key === 'sov') lines.push({ kind: 'section', label: val || 'Verse' });
      else if (key === 'start_of_bridge' || key === 'sob') lines.push({ kind: 'section', label: val || 'Bridge' });
      continue;
    }
    const bracketHeader = line.trim().match(/^\[([^\]]+)\]$/);
    if (bracketHeader && !isChordName(bracketHeader[1])) { lines.push({ kind: 'section', label: bracketHeader[1] }); continue; }
    const colonHeader = line.trim().match(/^([A-Za-z][A-Za-z0-9 -]{0,24}):$/);
    if (colonHeader && SECTION_WORDS.test(colonHeader[1])) { lines.push({ kind: 'section', label: colonHeader[1] }); continue; }
    // lyric line with inline chords
    const tokens: ChordToken[] = [];
    const re = /\[([^\]]+)\]/g;
    let last = 0, chord: string | null = null;
    let m: RegExpExecArray | null;
    while ((m = re.exec(line))) {
      const text = line.slice(last, m.index);
      if (text || chord) tokens.push({ chord, text });
      chord = m[1].trim();
      last = m.index + m[0].length;
    }
    tokens.push({ chord, text: line.slice(last) });
    lines.push({ kind: 'line', tokens: tokens.filter((t) => t.chord || t.text) });
  }
  // trim leading/trailing blanks
  while (lines.length && lines[0].kind === 'blank') lines.shift();
  while (lines.length && lines[lines.length - 1].kind === 'blank') lines.pop();
  return { lines, meta };
}

/** Distinct chords in order of first appearance. */
export function sheetChords(lines: SheetLine[]): string[] {
  const out: string[] = [];
  for (const l of lines) if (l.kind === 'line') for (const t of l.tokens) if (t.chord && !out.includes(t.chord)) out.push(t.chord);
  return out;
}

/** Chord changes (a → b) with counts, most frequent first. */
export function chordTransitions(lines: SheetLine[]): { from: string; to: string; n: number }[] {
  const seq: string[] = [];
  for (const l of lines) if (l.kind === 'line') for (const t of l.tokens) if (t.chord) seq.push(t.chord);
  const map = new Map<string, number>();
  for (let i = 1; i < seq.length; i++) if (seq[i] !== seq[i - 1]) { const k = `${seq[i - 1]}→${seq[i]}`; map.set(k, (map.get(k) ?? 0) + 1); }
  return [...map.entries()].map(([k, n]) => { const [from, to] = k.split('→'); return { from, to, n }; }).sort((a, b) => b.n - a.n);
}

// ---------- transposition ----------

const FLAT_TO_SHARP: Record<string, string> = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#', Cb: 'B', Fb: 'E' };
const SHARP_TO_FLAT: Record<string, string> = { 'C#': 'Db', 'D#': 'Eb', 'F#': 'Gb', 'G#': 'Ab', 'A#': 'Bb' };

function splitChord(name: string): { root: string; rest: string; bass: string | null } | null {
  const m = name.match(/^([A-G](?:#|b)?)(.*?)(?:\/([A-G](?:#|b)?))?$/);
  if (!m) return null;
  return { root: m[1], rest: m[2], bass: m[3] ?? null };
}
function shiftRoot(root: string, semis: number, flats: boolean) {
  const sharp = FLAT_TO_SHARP[root] ?? root;
  const i = NOTE_NAMES.indexOf(sharp as (typeof NOTE_NAMES)[number]);
  if (i < 0) return root;
  const n = NOTE_NAMES[(((i + semis) % 12) + 12) % 12];
  return flats ? (SHARP_TO_FLAT[n] ?? n) : n;
}
/** Transpose a chord name by semitones. Flat spelling is kept when the source used flats. */
export function transposeChord(name: string, semis: number): string {
  if (!semis) return name;
  const p = splitChord(name);
  if (!p) return name;
  const flats = /b/.test(p.root) || (p.bass ? /b/.test(p.bass) : false);
  return shiftRoot(p.root, semis, flats) + p.rest + (p.bass ? '/' + shiftRoot(p.bass, semis, flats) : '');
}
export function transposeKey(key: string, semis: number) { return transposeChord(key, semis); }

/** Map a chord name onto a shape id in the chord library, if we have one. Slash bass notes are dropped. */
export function shapeIdFor(name: string): string | null {
  const p = splitChord(name);
  if (!p) return null;
  const base = p.root + p.rest;
  const aliases: Record<string, string> = { 'F#m': 'Fsharpm', 'A#': 'Bb', Gb: 'Fsharp', 'Dbm': 'Csharpm', 'C#m': 'Csharpm', Cmaj: 'C', Gmaj: 'G', Dmaj: 'D', Amaj: 'A', Emaj: 'E', Fmaj: 'F', Fmaj7: 'Fmaj7', 'B°': 'Bdim', Bm7b5: 'Bdim' };
  const id = aliases[base] ?? base;
  return CHORDS[id] ? id : null;
}

// ---------- key detection ----------

const MAJOR_KEYS = NOTE_NAMES;
const DIATONIC = [0, 2, 4, 5, 7, 9, 11]; // scale degrees
const QUALITY = ['M', 'm', 'm', 'M', 'M', 'm', 'd'];
/** Guess the key from the chords used, weighting the first and last chord. Returns e.g. 'G' or 'Em'. */
export function detectKey(chords: string[]): string | null {
  if (!chords.length) return null;
  const parsed = chords.map((c) => splitChord(c)).filter(Boolean) as { root: string; rest: string }[];
  let best: { key: string; score: number } | null = null;
  for (let k = 0; k < 12; k++) {
    let score = 0;
    parsed.forEach((c, idx) => {
      const r = NOTE_NAMES.indexOf((FLAT_TO_SHARP[c.root] ?? c.root) as (typeof NOTE_NAMES)[number]);
      const deg = DIATONIC.indexOf(((r - k) % 12 + 12) % 12);
      if (deg < 0) { score -= 1; return; }
      const minor = /^m(?!aj)/.test(c.rest);
      const fits = QUALITY[deg] === (minor ? 'm' : 'M');
      score += fits ? 2 : 0.5;
      if (idx === 0 || idx === parsed.length - 1) score += deg === 0 ? 2 : deg === 5 ? 1 : 0;
    });
    if (!best || score > best.score) best = { key: MAJOR_KEYS[k], score };
  }
  if (!best) return null;
  // relative minor when the song opens and closes on the vi chord
  const first = parsed[0];
  const tonicMinor = NOTE_NAMES[(NOTE_NAMES.indexOf(best.key as (typeof NOTE_NAMES)[number]) + 9) % 12];
  if (first && (FLAT_TO_SHARP[first.root] ?? first.root) === tonicMinor && /^m(?!aj)/.test(first.rest)) return tonicMinor + 'm';
  return best.key;
}

/** Plain-text rendering (for export / copy). */
export function sheetToText(lines: SheetLine[]): string {
  return lines.map((l) => l.kind === 'section' ? `[${l.label}]` : l.kind === 'comment' ? `(${l.text})` : l.kind === 'blank' ? '' : l.tokens.map((t) => (t.chord ? `[${t.chord}]` : '') + t.text).join('')).join('\n');
}

/** Simplified chord: root plus minor only. D/A → D, G7 → G, Esus4 → E, Am7 → Am, Bdim → Bm. */
export function simplifyChord(name: string): string {
  const p = splitChord(name);
  if (!p) return name;
  const minor = /^(m(?!aj)|min|dim|°)/.test(p.rest);
  return p.root + (minor ? 'm' : '');
}
export function simplifyLines(lines: SheetLine[]): SheetLine[] {
  return lines.map((l) => (l.kind === 'line' ? { ...l, tokens: l.tokens.map((t) => (t.chord ? { ...t, chord: simplifyChord(t.chord) } : t)) } : l));
}
