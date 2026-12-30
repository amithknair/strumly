export interface GameDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  minLevel: number;
  xpPerPoint: number;
  unit: string;
}

export const GAMES: GameDef[] = [
  { id: 'chord-flash', title: 'Chord Flash', description: 'Name the chord diagram before the timer runs out. Speed and accuracy both count.', icon: '⚡', color: '#FF783F', minLevel: 1, xpPerPoint: 2, unit: 'pts' },
  { id: 'fret-finder', title: 'Fret Finder', description: 'Find the named note anywhere on the fretboard. 60 seconds on the clock.', icon: '🎯', color: '#7138C8', minLevel: 1, xpPerPoint: 3, unit: 'notes' },
  { id: 'rhythm-hero', title: 'Rhythm Hero', description: 'Tap the strumming pattern in time. Perfect hits score more.', icon: '🥁', color: '#35B779', minLevel: 1, xpPerPoint: 1, unit: 'pts' },
  { id: 'ear-master', title: 'Ear Master', description: 'Intervals and chord qualities by ear. Three lives.', icon: '👂', color: '#FFC857', minLevel: 2, xpPerPoint: 4, unit: 'correct' },
  { id: 'chord-builder', title: 'Chord Builder', description: 'Place every finger on the right fret before time runs out.', icon: '🧩', color: '#E75C62', minLevel: 1, xpPerPoint: 3, unit: 'chords' },
];

/** Deterministic daily challenge: picks a game and a target from the date. */
export function dailyChallenge(dateISO: string) {
  let h = 0;
  for (let i = 0; i < dateISO.length; i++) h = (h * 31 + dateISO.charCodeAt(i)) | 0;
  const game = GAMES[Math.abs(h) % GAMES.length];
  const targets: Record<string, number> = { 'chord-flash': 120, 'fret-finder': 10, 'rhythm-hero': 200, 'ear-master': 8, 'chord-builder': 6 };
  return { game, target: targets[game.id], bonusXp: 50 };
}
