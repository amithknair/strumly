export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export const FLAT_NAMES: Record<string, string> = { 'C#': 'Db', 'D#': 'Eb', 'F#': 'Gb', 'G#': 'Ab', 'A#': 'Bb' };

/** Standard tuning, string 6 (low E) → string 1 (high e), as MIDI numbers */
export const OPEN_STRING_MIDI = [40, 45, 50, 55, 59, 64]; // E2 A2 D3 G3 B3 E4
export const STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'e']; // low → high

export function midiToFreq(m: number) {
  return 440 * Math.pow(2, (m - 69) / 12);
}
export function freqToMidi(f: number) {
  return 69 + 12 * Math.log2(f / 440);
}
export function midiToName(m: number, withOctave = true) {
  const n = NOTE_NAMES[((m % 12) + 12) % 12];
  return withOctave ? `${n}${Math.floor(m / 12) - 1}` : n;
}
/** stringNumber: 1 = high e, 6 = low E */
export function noteAt(stringNumber: number, fret: number) {
  const idx = 6 - stringNumber; // 6→0, 1→5
  return OPEN_STRING_MIDI[idx] + fret;
}
export function noteNameAt(stringNumber: number, fret: number) {
  return midiToName(noteAt(stringNumber, fret), false);
}

// ---------- Scales ----------
export const SCALES: Record<string, { name: string; intervals: number[] }> = {
  major: { name: 'Major (Ionian)', intervals: [0, 2, 4, 5, 7, 9, 11] },
  minor: { name: 'Natural Minor (Aeolian)', intervals: [0, 2, 3, 5, 7, 8, 10] },
  pentMajor: { name: 'Major Pentatonic', intervals: [0, 2, 4, 7, 9] },
  pentMinor: { name: 'Minor Pentatonic', intervals: [0, 3, 5, 7, 10] },
  blues: { name: 'Blues', intervals: [0, 3, 5, 6, 7, 10] },
  dorian: { name: 'Dorian', intervals: [0, 2, 3, 5, 7, 9, 10] },
  phrygian: { name: 'Phrygian', intervals: [0, 1, 3, 5, 7, 8, 10] },
  lydian: { name: 'Lydian', intervals: [0, 2, 4, 6, 7, 9, 11] },
  mixolydian: { name: 'Mixolydian', intervals: [0, 2, 4, 5, 7, 9, 10] },
  locrian: { name: 'Locrian', intervals: [0, 1, 3, 5, 6, 8, 10] },
  harmMinor: { name: 'Harmonic Minor', intervals: [0, 2, 3, 5, 7, 8, 11] },
};

export function scaleNotes(rootName: string, scaleId: string): Set<number> {
  const root = NOTE_NAMES.indexOf(rootName as (typeof NOTE_NAMES)[number]);
  const s = SCALES[scaleId];
  return new Set(s.intervals.map((i) => (root + i) % 12));
}

// ---------- Intervals (for ear training) ----------
export const INTERVALS: Record<string, { name: string; semitones: number; hint: string }> = {
  m2: { name: 'Minor 2nd', semitones: 1, hint: 'Jaws theme' },
  M2: { name: 'Major 2nd', semitones: 2, hint: 'Happy Birthday (first two notes)' },
  m3: { name: 'Minor 3rd', semitones: 3, hint: 'Greensleeves' },
  M3: { name: 'Major 3rd', semitones: 4, hint: 'Oh When the Saints' },
  P4: { name: 'Perfect 4th', semitones: 5, hint: 'Here Comes the Bride' },
  TT: { name: 'Tritone', semitones: 6, hint: 'The Simpsons' },
  P5: { name: 'Perfect 5th', semitones: 7, hint: 'Star Wars theme' },
  m6: { name: 'Minor 6th', semitones: 8, hint: 'The Entertainer' },
  M6: { name: 'Major 6th', semitones: 9, hint: 'My Bonnie Lies Over the Ocean' },
  m7: { name: 'Minor 7th', semitones: 10, hint: 'Star Trek theme' },
  M7: { name: 'Major 7th', semitones: 11, hint: 'Take On Me' },
  P8: { name: 'Octave', semitones: 12, hint: 'Somewhere Over the Rainbow' },
};

/** Parse a strum pattern like "D - D U - U D U" into 8th-note slots */
export function parseStrum(pattern: string): ('D' | 'U' | '-')[] {
  return pattern
    .trim()
    .split(/\s+/)
    .map((s) => (s === 'D' || s === 'U' ? s : '-'));
}
