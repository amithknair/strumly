import type { Exercise } from '../lib/types';

export interface Drill extends Exercise {
  category: 'warmup' | 'chords' | 'rhythm' | 'fretboard' | 'ear' | 'technique';
  minutes: number;
  minLevel: number; // curriculum level required
}

export const DRILLS: Drill[] = [
  { id: 'd-spider', category: 'warmup', minutes: 2, minLevel: 1, kind: 'tab-play', title: 'Spider Walk', instructions: 'Fingers 1-2-3-4 on each string, one note per click. Keep every finger close to the fretboard.', xp: 10, bpm: 70, tab: ['1-2-3-4---------', '--------1-2-3-4-', '----------------', '----------------', '----------------', '----------------'] },
  { id: 'd-chromatic', category: 'warmup', minutes: 2, minLevel: 1, kind: 'tab-play', title: 'Chromatic Climb', instructions: 'Frets 5-6-7-8 up every string, then 8-7-6-5 back down.', xp: 10, bpm: 80, tab: ['----------5-6-7-8', '------5-6-7-8----', '5-6-7-8----------', '-----------------', '-----------------', '-----------------'] },
  { id: 'd-sightread', category: 'fretboard', minutes: 2, minLevel: 2, kind: 'staff-note', title: 'Sight Reading', instructions: 'Name the note on the staff as fast as you can.', xp: 12, notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5'] },
  { id: 'd-staff-fret', category: 'fretboard', minutes: 2, minLevel: 2, kind: 'staff-note', staffMode: 'fret', title: 'Staff to Fretboard', instructions: 'Read the note and tap it in first position.', xp: 12, maxFret: 4, notes: ['E5', 'F5', 'G5', 'B4', 'C5', 'D5', 'G4', 'A4', 'D4', 'E4', 'F4'] },
  { id: 'd-tap', category: 'rhythm', minutes: 1, minLevel: 1, kind: 'rhythm-tap', title: 'Steady Pulse', instructions: 'Tap exactly on every click.', xp: 10, bpm: 80, bars: 4 },
  { id: 'd-universal', category: 'rhythm', minutes: 2, minLevel: 1, kind: 'strum-tap', title: 'Universal Strum', instructions: 'D - D U - U D U at a comfortable tempo.', xp: 12, pattern: 'D - D U - U D U', bpm: 80, bars: 4 },
  { id: 'd-sync', category: 'rhythm', minutes: 2, minLevel: 2, kind: 'strum-tap', title: 'Syncopation Drill', instructions: 'D - D U - U - U. Keep the hand moving.', xp: 12, pattern: 'D - D U - U - U', bpm: 85, bars: 4 },
  { id: 'd-offbeat', category: 'rhythm', minutes: 2, minLevel: 2, kind: 'strum-tap', title: 'Off-beat Skank', instructions: 'Upstrokes only.', xp: 12, pattern: '- U - U - U - U', bpm: 95, bars: 4 },
  { id: 'd-sixteenth', category: 'rhythm', minutes: 2, minLevel: 4, kind: 'strum-tap', title: '16th-note Funk', instructions: 'D U D U D U D U at a brisk tempo (think 16ths).', xp: 15, pattern: 'D U D U D U D U', bpm: 120, bars: 4 },
  { id: 'd-chg-em-am', category: 'chords', minutes: 1, minLevel: 1, kind: 'chord-change', title: 'Em ↔ Am Changes', instructions: 'One-minute changes.', xp: 12, chords: ['Em', 'Am'], targetChanges: 25 },
  { id: 'd-chg-g-c', category: 'chords', minutes: 1, minLevel: 2, kind: 'chord-change', title: 'G ↔ C Changes', instructions: 'One-minute changes.', xp: 12, chords: ['G', 'C'], targetChanges: 20 },
  { id: 'd-chg-d-a', category: 'chords', minutes: 1, minLevel: 1, kind: 'chord-change', title: 'D ↔ A Changes', instructions: 'One-minute changes.', xp: 12, chords: ['D', 'A'], targetChanges: 20 },
  { id: 'd-chg-four', category: 'chords', minutes: 1, minLevel: 2, kind: 'chord-change', title: 'G – D – Em – C Loop', instructions: 'Loop the four-chord progression.', xp: 15, chords: ['G', 'D', 'Em', 'C'], targetChanges: 24 },
  { id: 'd-chg-barre', category: 'chords', minutes: 1, minLevel: 3, kind: 'chord-change', title: 'F ↔ Bm Barre Changes', instructions: 'Barre endurance. Keep the index finger straight.', xp: 18, chords: ['F', 'Bm'], targetChanges: 15 },
  { id: 'd-chord-id', category: 'chords', minutes: 2, minLevel: 1, kind: 'chord-quiz', title: 'Chord Flashcards', instructions: 'Name the open chords.', xp: 12, chords: ['Em', 'E', 'Am', 'A', 'D', 'C', 'G', 'Dm'] },
  { id: 'd-chord-id-7', category: 'chords', minutes: 2, minLevel: 3, kind: 'chord-quiz', title: '7th Chord Flashcards', instructions: 'Name the seventh chords.', xp: 15, chords: ['E7', 'A7', 'D7', 'B7', 'G7', 'Cmaj7', 'Am7', 'Em7'] },
  { id: 'd-fret-bass', category: 'fretboard', minutes: 2, minLevel: 2, kind: 'fret-find', title: 'Bass-String Notes', instructions: 'Find notes on strings 6 and 5.', xp: 15, notes: ['F', 'G', 'A', 'B', 'C', 'D', 'E'], strings: [5, 6], maxFret: 12 },
  { id: 'd-fret-all', category: 'fretboard', minutes: 3, minLevel: 3, kind: 'fret-find', title: 'Whole-Neck Notes', instructions: 'Find natural notes on any string.', xp: 20, notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'], strings: [1, 2, 3, 4, 5, 6], maxFret: 12 },
  { id: 'd-fret-sharps', category: 'fretboard', minutes: 3, minLevel: 4, kind: 'fret-find', title: 'Sharps & Flats', instructions: 'Find the accidentals.', xp: 20, notes: ['C#', 'D#', 'F#', 'G#', 'A#'], strings: [1, 2, 3, 4, 5, 6], maxFret: 12 },
  { id: 'd-pent', category: 'technique', minutes: 3, minLevel: 3, kind: 'tab-play', title: 'A Minor Pentatonic Box 1', instructions: 'Up and down with alternate picking.', xp: 18, bpm: 90, tab: ['----------------5-8-', '------------5-8-----', '--------5-7---------', '----5-7-------------', '5-7-----------------', '5-8-----------------'].map(s=>s.padEnd(20,'-')) },
  { id: 'd-hammer', category: 'technique', minutes: 2, minLevel: 3, kind: 'tab-play', title: 'Hammer-on / Pull-off', instructions: 'Pick once, hammer, pull. Even volume on every note.', xp: 15, bpm: 80, tab: ['5h7p5-5h7p5-----', '------------5h7p5', '-----------------', '-----------------', '-----------------', '-----------------'] },
  { id: 'd-bend', category: 'technique', minutes: 2, minLevel: 3, kind: 'tab-play', title: 'Bend to Pitch', instructions: 'Bend fret 7 on the G string up a whole step to match fret 9. Check with the tuner.', xp: 15, bpm: 60, tab: ['----------------', '----------------', '9---7b9---7b9---', '----------------', '----------------', '----------------'] },
  { id: 'd-ear-int', category: 'ear', minutes: 2, minLevel: 2, kind: 'ear-interval', title: 'Interval Ear Training', instructions: 'Identify the interval you hear.', xp: 15, intervals: ['M2', 'M3', 'P4', 'P5', 'P8'] },
  { id: 'd-ear-int-hard', category: 'ear', minutes: 2, minLevel: 4, kind: 'ear-interval', title: 'Advanced Intervals', instructions: 'All twelve intervals.', xp: 20, intervals: ['m2', 'M2', 'm3', 'M3', 'P4', 'TT', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'] },
  { id: 'd-ear-chord', category: 'ear', minutes: 2, minLevel: 1, kind: 'ear-chord', title: 'Major or Minor?', instructions: 'Listen and decide.', xp: 12 },
  { id: 'd-arp', category: 'technique', minutes: 3, minLevel: 2, kind: 'tab-play', title: 'Fingerpicking Arpeggio', instructions: 'p i m a m i on Am.', xp: 15, bpm: 80, tab: ['----0-------0-', '--1---1---1---', '2-------2-----', '--------------', '0-------------', '--------------'] },
  { id: 'd-sweep', category: 'technique', minutes: 3, minLevel: 4, kind: 'tab-play', title: '3-String Sweep', instructions: 'One continuous pick motion through the A minor triad.', xp: 20, bpm: 70, tab: ['12-----12-------', '---13-----13----', '------14--------', '----------------', '----------------', '----------------'] },
];

export const DRILL_CATEGORIES: Record<Drill['category'], { label: string; icon: string }> = {
  warmup: { label: 'Warm-up', icon: '🔥' },
  chords: { label: 'Chords', icon: '🖐️' },
  rhythm: { label: 'Rhythm', icon: '🥁' },
  fretboard: { label: 'Fretboard', icon: '🗺️' },
  ear: { label: 'Ear training', icon: '👂' },
  technique: { label: 'Technique', icon: '⚡' },
};

/** Build a daily routine that fits the learner's time budget and level. */
export function buildRoutine(minutes: number, level: number, seed: number): Drill[] {
  const pool = DRILLS.filter((d) => d.minLevel <= level);
  const byCat = (c: Drill['category']) => pool.filter((d) => d.category === c);
  const pick = (arr: Drill[], n: number) => {
    const a = [...arr].sort((x, y) => hash(x.id + seed) - hash(y.id + seed));
    return a.slice(0, n);
  };
  const order: Drill['category'][] = ['warmup', 'chords', 'rhythm', 'fretboard', 'technique', 'ear'];
  const out: Drill[] = [];
  let budget = minutes;
  for (const c of order) {
    const [d] = pick(byCat(c), 1);
    if (d && d.minutes <= budget) {
      out.push(d);
      budget -= d.minutes;
    }
  }
  // fill remaining time
  for (const d of pick(pool, pool.length)) {
    if (budget <= 0) break;
    if (!out.includes(d) && d.minutes <= budget) {
      out.push(d);
      budget -= d.minutes;
    }
  }
  return out;
}
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}
