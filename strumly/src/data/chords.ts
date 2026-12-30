/**
 * Chord shapes. frets: 6 values, low E → high e. -1 = muted, 0 = open.
 * fingers: same order, 0 = none, 1-4 = index..pinky, 'T' not used.
 * barre: optional { fret, from, to } (string numbers 6..1)
 */
export interface ChordShape {
  id: string;
  name: string;
  frets: number[];
  fingers: number[];
  baseFret?: number;
  barre?: { fret: number; from: number; to: number };
  quality: 'major' | 'minor' | 'dominant7' | 'major7' | 'minor7' | 'sus' | 'power' | 'dim' | 'aug' | 'add';
  difficulty: 1 | 2 | 3 | 4 | 5;
  tip?: string;
}

export const CHORDS: Record<string, ChordShape> = {
  Em: { id: 'Em', name: 'E minor', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], quality: 'minor', difficulty: 1, tip: 'Two fingers, all six strings ring. The easiest full chord on the guitar.' },
  E: { id: 'E', name: 'E major', frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], quality: 'major', difficulty: 1, tip: 'Add your index finger to Em on the G string. Keep fingertips arched.' },
  Am: { id: 'Am', name: 'A minor', frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0], quality: 'minor', difficulty: 1, tip: 'The same shape as E major moved down one string. Skip the low E.' },
  A: { id: 'A', name: 'A major', frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0], quality: 'major', difficulty: 2, tip: 'Three fingers squeezed into one fret. Angle your hand slightly to fit.' },
  D: { id: 'D', name: 'D major', frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2], quality: 'major', difficulty: 2, tip: 'A triangle shape. Strum only the top four strings.' },
  Dm: { id: 'Dm', name: 'D minor', frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1], quality: 'minor', difficulty: 2, tip: 'Like D but the index finger moves back one fret on the high e.' },
  C: { id: 'C', name: 'C major', frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], quality: 'major', difficulty: 2, tip: 'Fingers form a diagonal staircase. Keep the ring finger arched so the D string rings.' },
  G: { id: 'G', name: 'G major', frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], quality: 'major', difficulty: 2, tip: 'A big stretch at first. Many players use fingers 2, 3 and 4 to make the change to C easier.' },
  F: { id: 'F', name: 'F major (barre)', frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 1, from: 6, to: 1 }, quality: 'major', difficulty: 4, tip: 'The famous first barre chord. Roll your index finger slightly onto its side.' },
  Fmaj7: { id: 'Fmaj7', name: 'F major 7 (easy F)', frets: [-1, -1, 3, 2, 1, 0], fingers: [0, 0, 3, 2, 1, 0], quality: 'major7', difficulty: 2, tip: 'A gentle stepping stone towards the full F barre.' },
  E7: { id: 'E7', name: 'E7', frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0], quality: 'dominant7', difficulty: 1, tip: 'E major with the D string open. Bluesy and bright.' },
  A7: { id: 'A7', name: 'A7', frets: [-1, 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0], quality: 'dominant7', difficulty: 1 },
  D7: { id: 'D7', name: 'D7', frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3], quality: 'dominant7', difficulty: 2, tip: 'An upside-down D triangle.' },
  B7: { id: 'B7', name: 'B7', frets: [-1, 2, 1, 2, 0, 2], fingers: [0, 2, 1, 3, 0, 4], quality: 'dominant7', difficulty: 3, tip: 'The pinky gets involved. Essential for blues in E.' },
  G7: { id: 'G7', name: 'G7', frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1], quality: 'dominant7', difficulty: 2 },
  C7: { id: 'C7', name: 'C7', frets: [-1, 3, 2, 3, 1, 0], fingers: [0, 3, 2, 4, 1, 0], quality: 'dominant7', difficulty: 3 },
  Cmaj7: { id: 'Cmaj7', name: 'C major 7', frets: [-1, 3, 2, 0, 0, 0], fingers: [0, 3, 2, 0, 0, 0], quality: 'major7', difficulty: 1, tip: 'Dreamy and open. Just two fingers.' },
  Am7: { id: 'Am7', name: 'A minor 7', frets: [-1, 0, 2, 0, 1, 0], fingers: [0, 0, 2, 0, 1, 0], quality: 'minor7', difficulty: 1 },
  Em7: { id: 'Em7', name: 'E minor 7', frets: [0, 2, 0, 0, 0, 0], fingers: [0, 2, 0, 0, 0, 0], quality: 'minor7', difficulty: 1 },
  Dm7: { id: 'Dm7', name: 'D minor 7', frets: [-1, -1, 0, 2, 1, 1], fingers: [0, 0, 0, 2, 1, 1], quality: 'minor7', difficulty: 2 },
  Asus2: { id: 'Asus2', name: 'A sus2', frets: [-1, 0, 2, 2, 0, 0], fingers: [0, 0, 1, 2, 0, 0], quality: 'sus', difficulty: 1 },
  Asus4: { id: 'Asus4', name: 'A sus4', frets: [-1, 0, 2, 2, 3, 0], fingers: [0, 0, 1, 2, 3, 0], quality: 'sus', difficulty: 2 },
  Dsus2: { id: 'Dsus2', name: 'D sus2', frets: [-1, -1, 0, 2, 3, 0], fingers: [0, 0, 0, 1, 2, 0], quality: 'sus', difficulty: 1 },
  Dsus4: { id: 'Dsus4', name: 'D sus4', frets: [-1, -1, 0, 2, 3, 3], fingers: [0, 0, 0, 1, 2, 3], quality: 'sus', difficulty: 2 },
  Esus4: { id: 'Esus4', name: 'E sus4', frets: [0, 2, 2, 2, 0, 0], fingers: [0, 2, 3, 4, 0, 0], quality: 'sus', difficulty: 2 },
  Cadd9: { id: 'Cadd9', name: 'C add9', frets: [-1, 3, 2, 0, 3, 0], fingers: [0, 2, 1, 0, 3, 0], quality: 'add', difficulty: 2, tip: 'Pairs beautifully with G. A songwriter favourite.' },
  E5: { id: 'E5', name: 'E power chord', frets: [0, 2, 2, -1, -1, -1], fingers: [0, 1, 2, 0, 0, 0], quality: 'power', difficulty: 1 },
  A5: { id: 'A5', name: 'A power chord', frets: [-1, 0, 2, 2, -1, -1], fingers: [0, 0, 1, 2, 0, 0], quality: 'power', difficulty: 1 },
  G5: { id: 'G5', name: 'G power chord', frets: [3, 5, 5, -1, -1, -1], fingers: [1, 3, 4, 0, 0, 0], baseFret: 3, quality: 'power', difficulty: 2, tip: 'The movable power chord: index on the root, ring and pinky two frets up.' },
  C5: { id: 'C5', name: 'C power chord', frets: [-1, 3, 5, 5, -1, -1], fingers: [0, 1, 3, 4, 0, 0], baseFret: 3, quality: 'power', difficulty: 2 },
  D5: { id: 'D5', name: 'D power chord', frets: [-1, 5, 7, 7, -1, -1], fingers: [0, 1, 3, 4, 0, 0], baseFret: 5, quality: 'power', difficulty: 2 },
  Bm: { id: 'Bm', name: 'B minor (barre)', frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 2, from: 5, to: 1 }, baseFret: 2, quality: 'minor', difficulty: 4, tip: 'The A-shape minor barre. Mute the low E with the tip of your index finger.' },
  Bb: { id: 'Bb', name: 'Bb major (barre)', frets: [-1, 1, 3, 3, 3, 1], fingers: [0, 1, 2, 3, 4, 1], barre: { fret: 1, from: 5, to: 1 }, quality: 'major', difficulty: 4 },
  Fm: { id: 'Fm', name: 'F minor (barre)', frets: [1, 3, 3, 1, 1, 1], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 1, from: 6, to: 1 }, quality: 'minor', difficulty: 4 },
  Gbarre: { id: 'Gbarre', name: 'G major (barre, 3rd fret)', frets: [3, 5, 5, 4, 3, 3], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 3, from: 6, to: 1 }, baseFret: 3, quality: 'major', difficulty: 4 },
  Cbarre: { id: 'Cbarre', name: 'C major (barre, 3rd fret)', frets: [-1, 3, 5, 5, 5, 3], fingers: [0, 1, 2, 3, 4, 1], barre: { fret: 3, from: 5, to: 1 }, baseFret: 3, quality: 'major', difficulty: 4 },
  Bdim: { id: 'Bdim', name: 'B diminished', frets: [-1, 2, 3, 4, 3, -1], fingers: [0, 1, 2, 4, 3, 0], quality: 'dim', difficulty: 3 },
  Gmaj7: { id: 'Gmaj7', name: 'G major 7', frets: [3, 2, 0, 0, 0, 2], fingers: [3, 2, 0, 0, 0, 1], quality: 'major7', difficulty: 2 },
  Dmaj7: { id: 'Dmaj7', name: 'D major 7', frets: [-1, -1, 0, 2, 2, 2], fingers: [0, 0, 0, 1, 1, 1], quality: 'major7', difficulty: 2, tip: 'A mini barre with the index finger across three strings.' },
  Amaj7: { id: 'Amaj7', name: 'A major 7', frets: [-1, 0, 2, 1, 2, 0], fingers: [0, 0, 2, 1, 3, 0], quality: 'major7', difficulty: 2 },
  Emaj7: { id: 'Emaj7', name: 'E major 7', frets: [0, 2, 1, 1, 0, 0], fingers: [0, 3, 1, 2, 0, 0], quality: 'major7', difficulty: 2 },
  Fsharpm: { id: 'Fsharpm', name: 'F# minor (barre)', frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 2, from: 6, to: 1 }, baseFret: 2, quality: 'minor', difficulty: 4 },
  Bm7: { id: 'Bm7', name: 'B minor 7', frets: [-1, 2, 0, 2, 0, 2], fingers: [0, 1, 0, 2, 0, 3], quality: 'minor7', difficulty: 2 },
  Gm: { id: 'Gm', name: 'G minor (barre)', frets: [3, 5, 5, 3, 3, 3], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 3, from: 6, to: 1 }, baseFret: 3, quality: 'minor', difficulty: 4 },
  Cm: { id: 'Cm', name: 'C minor (barre)', frets: [-1, 3, 5, 5, 4, 3], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 3, from: 5, to: 1 }, baseFret: 3, quality: 'minor', difficulty: 4 },
  Caug: { id: 'Caug', name: 'C augmented', frets: [-1, 3, 2, 1, 1, 0], fingers: [0, 4, 3, 1, 2, 0], quality: 'aug', difficulty: 3 },
};

export const CHORD_LIST = Object.values(CHORDS);
export const chordById = (id: string) => CHORDS[id];
