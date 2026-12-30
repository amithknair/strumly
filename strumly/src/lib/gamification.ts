import type { Badge } from './types';

/** XP needed to reach each learner level (cumulative). */
export const LEVEL_THRESHOLDS = [0, 100, 250, 500, 850, 1300, 1900, 2700, 3700, 5000, 6600, 8500, 11000, 14000, 18000, 23000];
export const LEVEL_TITLES = [
  'Newcomer', 'Strummer', 'Chord Finder', 'Rhythm Keeper', 'Campfire Hero', 'Fret Explorer',
  'Riff Builder', 'Barre Breaker', 'Scale Runner', 'Groove Master', 'Lead Voice', 'Tone Shaper',
  'Stage Ready', 'Virtuoso', 'Guitar Sage', 'Legend',
];

export function levelForXp(xp: number) {
  let lvl = 0;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) if (xp >= LEVEL_THRESHOLDS[i]) lvl = i;
  const cur = LEVEL_THRESHOLDS[lvl];
  const next = LEVEL_THRESHOLDS[Math.min(lvl + 1, LEVEL_THRESHOLDS.length - 1)];
  const pct = lvl >= LEVEL_THRESHOLDS.length - 1 ? 1 : (xp - cur) / (next - cur);
  return { level: lvl + 1, title: LEVEL_TITLES[lvl], cur, next, pct, toNext: Math.max(0, next - xp) };
}

export const BADGES: Badge[] = [
  { id: 'first-lesson', title: 'First Strum', description: 'Complete your first lesson.', icon: '🎸', rarity: 'common' },
  { id: 'five-lessons', title: 'Getting Going', description: 'Complete 5 lessons.', icon: '🚀', rarity: 'common' },
  { id: 'twenty-lessons', title: 'Dedicated', description: 'Complete 20 lessons.', icon: '📚', rarity: 'rare' },
  { id: 'fifty-lessons', title: 'Scholar of Strings', description: 'Complete 50 lessons.', icon: '🎓', rarity: 'epic' },
  { id: 'first-module', title: 'Module Master', description: 'Pass your first module assessment.', icon: '🏅', rarity: 'common' },
  { id: 'level-1', title: 'Foundations Laid', description: 'Finish every module in Level 1.', icon: '🧱', rarity: 'rare' },
  { id: 'level-2', title: 'Campfire Ready', description: 'Finish every module in Level 2.', icon: '🔥', rarity: 'rare' },
  { id: 'level-3', title: 'Barre Breaker', description: 'Finish every module in Level 3.', icon: '💪', rarity: 'epic' },
  { id: 'level-4', title: 'Fretboard Freedom', description: 'Finish every module in Level 4.', icon: '🗺️', rarity: 'epic' },
  { id: 'level-5', title: 'Guitar Sage', description: 'Finish the whole Strumly curriculum.', icon: '👑', rarity: 'legendary' },
  { id: 'streak-3', title: 'Warming Up', description: 'Practise 3 days in a row.', icon: '🔥', rarity: 'common' },
  { id: 'streak-7', title: 'One Week Strong', description: 'Practise 7 days in a row.', icon: '📅', rarity: 'rare' },
  { id: 'streak-30', title: 'Unstoppable', description: 'Practise 30 days in a row.', icon: '⚡', rarity: 'epic' },
  { id: 'streak-100', title: 'Centurion', description: 'Practise 100 days in a row.', icon: '🏆', rarity: 'legendary' },
  { id: 'xp-500', title: 'Rising Star', description: 'Earn 500 XP.', icon: '⭐', rarity: 'common' },
  { id: 'xp-2500', title: 'Shining Bright', description: 'Earn 2,500 XP.', icon: '🌟', rarity: 'rare' },
  { id: 'xp-10000', title: 'Supernova', description: 'Earn 10,000 XP.', icon: '💫', rarity: 'legendary' },
  { id: 'perfect-quiz', title: 'Perfect Pitch', description: 'Score 100% on an assessment.', icon: '🎯', rarity: 'rare' },
  { id: 'chord-10', title: 'Chord Collector', description: 'Learn 10 chords.', icon: '🎼', rarity: 'common' },
  { id: 'chord-25', title: 'Chord Librarian', description: 'Learn 25 chords.', icon: '📖', rarity: 'epic' },
  { id: 'challenge-first', title: 'Game On', description: 'Play your first challenge.', icon: '🕹️', rarity: 'common' },
  { id: 'challenge-10', title: 'High Scorer', description: 'Play 10 challenge rounds.', icon: '🎮', rarity: 'rare' },
  { id: 'daily-challenge', title: 'Daily Grind', description: 'Complete a daily challenge.', icon: '☀️', rarity: 'common' },
  { id: 'tuner', title: 'In Tune', description: 'Use the tuner for the first time.', icon: '🎚️', rarity: 'common' },
  { id: 'metronome', title: 'Keeping Time', description: 'Practise with the metronome.', icon: '⏱️', rarity: 'common' },
  { id: 'practice-60', title: 'One Hour In', description: 'Log 60 minutes of total practice.', icon: '⏳', rarity: 'common' },
  { id: 'practice-600', title: 'Ten Hours Deep', description: 'Log 10 hours of total practice.', icon: '🕰️', rarity: 'epic' },
  { id: 'night-owl', title: 'Night Owl', description: 'Practise after 11pm.', icon: '🦉', rarity: 'rare' },
  { id: 'early-bird', title: 'Early Bird', description: 'Practise before 7am.', icon: '🐦', rarity: 'rare' },
  { id: 'goal-crusher', title: 'Goal Crusher', description: 'Hit your daily minutes goal 7 times.', icon: '💥', rarity: 'rare' },
];
export const badgeById = (id: string) => BADGES.find((b) => b.id === id)!;

export function todayISO(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
export function daysBetween(a: string, b: string) {
  const da = new Date(a + 'T00:00:00').getTime();
  const db = new Date(b + 'T00:00:00').getTime();
  return Math.round((db - da) / 86400000);
}
