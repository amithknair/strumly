import type { Level, Module, Lesson, Assessment } from '../lib/types';
import { level1 } from './level1';
import { level2 } from './level2';
import { level3 } from './level3';
import { level4 } from './level4';
import { level5 } from './level5';

export const LEVELS: Level[] = [level1, level2, level3, level4, level5];

export const ALL_MODULES: (Module & { level: Level })[] = LEVELS.flatMap((l) => l.modules.map((m) => ({ ...m, level: l })));
export const ALL_LESSONS: (Lesson & { module: Module; level: Level })[] = LEVELS.flatMap((l) =>
  l.modules.flatMap((m) => m.lessons.map((ls) => ({ ...ls, module: m, level: l }))),
);

export function findModule(id: string) {
  return ALL_MODULES.find((m) => m.id === id);
}
export function findLesson(id: string) {
  return ALL_LESSONS.find((l) => l.id === id);
}
export function findAssessment(id: string): (Assessment & { module: Module; level: Level }) | undefined {
  for (const l of LEVELS) for (const m of l.modules) if (m.assessment.id === id) return { ...m.assessment, module: m, level: l };
  return undefined;
}

/** Chords introduced by a lesson (from chord/chords blocks and chord exercises) */
export function lessonChords(lesson: Lesson): string[] {
  const s = new Set<string>();
  lesson.blocks.forEach((b) => {
    if (b.chord) s.add(b.chord);
    b.chords?.forEach((c) => s.add(c));
  });
  lesson.exercises.forEach((e) => e.chords?.forEach((c) => s.add(c)));
  return [...s];
}

export type ProgressMaps = { lessons: Record<string, unknown>; assessments: Record<string, { passedAt?: string }> };

export function moduleProgress(m: Module, p: ProgressMaps) {
  const done = m.lessons.filter((l) => p.lessons[l.id]).length;
  const passed = !!p.assessments[m.assessment.id]?.passedAt;
  const total = m.lessons.length + 1;
  return { done, total, passed, pct: (done + (passed ? 1 : 0)) / total, complete: done === m.lessons.length && passed };
}

export function levelProgress(l: Level, p: ProgressMaps) {
  const mods = l.modules.map((m) => moduleProgress(m, p));
  const complete = mods.every((m) => m.complete);
  const pct = mods.reduce((a, b) => a + b.pct, 0) / mods.length;
  return { pct, complete, modulesComplete: mods.filter((m) => m.complete).length };
}

/** Is a module unlocked? First module of the start level, or previous module complete. */
export function isModuleUnlocked(moduleId: string, p: ProgressMaps, startLevel: number) {
  const idx = ALL_MODULES.findIndex((m) => m.id === moduleId);
  if (idx < 0) return false;
  const m = ALL_MODULES[idx];
  if (m.level.number < startLevel) return true; // everything below the placement level is open
  const firstOfStart = ALL_MODULES.findIndex((x) => x.level.number === startLevel);
  if (idx === firstOfStart) return true;
  if (idx === 0) return true;
  const prev = ALL_MODULES[idx - 1];
  return moduleProgress(prev, p).complete;
}

export function isLessonUnlocked(lessonId: string, p: ProgressMaps, startLevel: number) {
  const l = findLesson(lessonId);
  if (!l) return false;
  if (!isModuleUnlocked(l.module.id, p, startLevel)) return false;
  const i = l.module.lessons.findIndex((x) => x.id === lessonId);
  if (i === 0) return true;
  return !!p.lessons[l.module.lessons[i - 1].id];
}

/** Next thing to do: first unlocked, incomplete lesson or assessment. */
export function nextUp(p: ProgressMaps, startLevel: number) {
  for (const m of ALL_MODULES) {
    if (m.level.number < startLevel) continue;
    if (!isModuleUnlocked(m.id, p, startLevel)) continue;
    for (const l of m.lessons) if (!p.lessons[l.id]) return { kind: 'lesson' as const, lesson: l, module: m };
    if (!p.assessments[m.assessment.id]?.passedAt) return { kind: 'assessment' as const, assessment: m.assessment, module: m };
  }
  return null;
}

/** Skill-based placement quiz for learners who are not complete beginners. */
export const PLACEMENT_QUESTIONS = [
  { q: 'Which chord diagram symbol means "do not play this string"?', options: ['O', 'X', '•', '—'], answer: 1, level: 1 },
  { q: 'How many strings does a standard guitar have, and what is the thinnest called?', options: ['6, low E', '6, high e', '5, A', '7, B'], answer: 1, level: 1 },
  { q: 'Which chord is played with fingers on A-string fret 2 and D-string fret 2 only?', options: ['Am', 'Em', 'D', 'C'], answer: 1, level: 1 },
  { q: 'What is the most common strumming pattern "D - D U - U D U" called?', options: ['The waltz', 'The universal strum', 'The shuffle', 'Travis picking'], answer: 1, level: 1 },
  { q: 'Which finger moves when changing Am → C?', options: ['Finger 1', 'Finger 2', 'Finger 3', 'All of them'], answer: 2, level: 2 },
  { q: 'What note is at fret 5 on the A string?', options: ['C', 'D', 'E', 'G'], answer: 1, level: 2 },
  { q: 'On the treble staff, the note on the bottom line is…', options: ['C', 'E', 'G', 'F'], answer: 1, level: 2 },
  { q: 'A power chord contains…', options: ['Root + 3rd', 'Root + 5th', 'Root + 7th', 'Root + 3rd + 5th'], answer: 1, level: 2 },
  { q: 'Which barre chord shape gives you F major at the 1st fret?', options: ['A shape', 'E shape', 'C shape', 'D shape'], answer: 1, level: 3 },
  { q: 'The notes of A minor pentatonic are…', options: ['A B C D E', 'A C D E G', 'A C E G B', 'A B D E G'], answer: 1, level: 3 },
  { q: 'In the key of G, the vi chord is…', options: ['Em', 'Am', 'Bm', 'C'], answer: 0, level: 3 },
  { q: 'Which mode is built on the 5th degree of the major scale?', options: ['Dorian', 'Lydian', 'Mixolydian', 'Phrygian'], answer: 2, level: 4 },
  { q: 'In the CAGED system, how many movable shapes cover the neck?', options: ['3', '5', '7', '12'], answer: 1, level: 4 },
  { q: 'A drop-2 voicing is made by…', options: ['Lowering the 2nd-highest note an octave', 'Dropping two strings', 'Tuning down a whole step', 'Omitting the 2nd'], answer: 0, level: 5 },
];
