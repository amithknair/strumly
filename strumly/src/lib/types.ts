// ---------- Learner profile ----------
export type Experience = 'beginner' | 'basics' | 'chords' | 'intermediate' | 'advanced';
export type GuitarType = 'acoustic' | 'electric' | 'classical' | 'none';
export type Goal = 'songs' | 'scratch' | 'fingers' | 'chords' | 'lead' | 'advanced';
export type Minutes = 5 | 10 | 15 | 20 | 30;
export type Theme = 'light' | 'dark' | 'system';
export type Handedness = 'right' | 'left';

export interface Profile {
  name: string;
  experience: Experience;
  guitar: GuitarType;
  goals: Goal[];
  dailyMinutes: Minutes;
  handedness: Handedness;
  createdAt: string;
}

// ---------- Curriculum ----------
export type BlockType = 'text' | 'tip' | 'chord' | 'chords' | 'tab' | 'fretboard' | 'list' | 'callout' | 'strum' | 'staff' | 'art';

export interface ContentBlock {
  type: BlockType;
  title?: string;
  text?: string;
  items?: string[];
  chord?: string;          // chord id for 'chord'
  chords?: string[];       // chord ids for 'chords'
  tab?: string[];          // 6 strings of tab, high e first
  tabLabel?: string;
  pattern?: string;        // strum pattern e.g. "D D U - U D U"
  highlight?: { string: number; fret: number; label?: string }[]; // fretboard highlights
  frets?: [number, number]; // fretboard range
  staff?: string[];        // staff notation tokens, e.g. 'F#4:q@1-1' (pitch:duration@string-fret), 'r:h' rest, '|' bar
  keySig?: number;         // sharps (+) or flats (-) in the key signature
  timeSig?: string;        // e.g. '4/4'
  showNames?: boolean;     // print note names under the staff
  bpm?: number;
  art?: 'anatomy' | 'strings' | 'fretting'; // illustration for 'art'
}

export type ExerciseKind =
  | 'chord-quiz'      // identify chord diagrams
  | 'chord-build'     // place fingers on a diagram
  | 'fret-find'       // find a note on the fretboard
  | 'strum-tap'       // tap along to a strumming pattern
  | 'rhythm-tap'      // tap on the beat with the metronome
  | 'chord-change'    // one-minute chord changes drill
  | 'tab-play'        // play a tab with a timed self-check
  | 'ear-interval'    // identify intervals by ear
  | 'ear-chord'       // identify major vs minor by ear
  | 'staff-note'      // read a note on the staff (name it, or find it on the fretboard)
  | 'quiz';           // multiple-choice knowledge check

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explain?: string;
}

export interface Exercise {
  id: string;
  kind: ExerciseKind;
  title: string;
  instructions: string;
  xp: number;
  // kind-specific
  chords?: string[];
  notes?: string[];            // for fret-find, e.g. ['E','A','G']
  strings?: number[];          // restrict fret-find to these strings (1=high e, 6=low E)
  maxFret?: number;
  pattern?: string;            // strum pattern
  bpm?: number;
  bars?: number;
  tab?: string[];
  questions?: QuizQuestion[];
  intervals?: string[];        // e.g. ['P5','M3','m3','P8']
  targetChanges?: number;      // chord-change goal
  staffMode?: 'name' | 'fret'; // staff-note: name the note, or tap it on the fretboard
  keySig?: number;             // staff-note: key signature
}

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  xp: number;
  skill: string;              // what the learner can do afterwards
  blocks: ContentBlock[];
  exercises: Exercise[];
}

export interface Assessment {
  id: string;
  title: string;
  passMark: number;             // 0..1
  xp: number;
  questions: QuizQuestion[];
  practical: Exercise[];        // interactive parts
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
  assessment: Assessment;
}

export interface Level {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  color: string;
  modules: Module[];
}

// ---------- Progress & gamification ----------
export interface LessonProgress {
  completedAt: string;
  score: number; // 0..1 aggregate of exercises
}
export interface AssessmentResult {
  passedAt?: string;
  attempts: number;
  bestScore: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface SongProgress {
  plays: number;          // play-along runs completed
  drillBest: number;      // best practice-drill score 0..1
  playBest: number;       // best play-along accuracy 0..1 (1 when the mic is off)
  minutes: number;
  lastPlayed: string;     // ISO datetime
}

export interface PracticeSession {
  date: string;     // ISO date
  minutes: number;
  xp: number;
  kind: 'lesson' | 'practice' | 'challenge' | 'assessment' | 'tool' | 'song';
  label: string;
}

export interface ChallengeScore {
  gameId: string;
  best: number;
  plays: number;
  lastPlayed: string;
}
