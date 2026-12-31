import type { Exercise } from '../../lib/types';
import { QuizExercise } from './QuizExercise';
import { ChordQuiz } from './ChordQuiz';
import { ChordBuild } from './ChordBuild';
import { FretFind } from './FretFind';
import { StrumTap, RhythmTap } from './TapExercises';
import { ChordChange } from './ChordChange';
import { TabPlay } from './TabPlay';
import { EarInterval, EarChord } from './EarTraining';
import { StaffRead } from './StaffRead';
import { MicChip, MicProvider, micSupported } from './Mic';
import { Glyph, kindGlyph } from '../Art';

export const KIND_LABEL: Record<Exercise['kind'], { label: string; icon: string }> = {
  'chord-quiz': { label: 'Chord recognition', icon: '👀' },
  'chord-build': { label: 'Build the chord', icon: '🧩' },
  'fret-find': { label: 'Fretboard', icon: '🎯' },
  'strum-tap': { label: 'Strumming rhythm', icon: '🎵' },
  'rhythm-tap': { label: 'Timing', icon: '🥁' },
  'chord-change': { label: 'Chord changes', icon: '🔁' },
  'tab-play': { label: 'Play along', icon: '🎸' },
  'ear-interval': { label: 'Ear training', icon: '👂' },
  'ear-chord': { label: 'Ear training', icon: '👂' },
  'staff-note': { label: 'Sight reading', icon: '🎼' },
  quiz: { label: 'Knowledge check', icon: '💡' },
};

export function ExerciseRunner({ exercise, onComplete }: { exercise: Exercise; onComplete: (score: number) => void }) {
  const meta = KIND_LABEL[exercise.kind];
  const mic = micSupported(exercise.kind);
  return (
    <MicProvider supported={mic}>
      <div className="card p-4 sm:p-6 animate-slideUp" key={exercise.id}>
        <div className="flex items-center gap-2 mb-1">
          <span className="chip bg-tint/10 text-tint"><Glyph name={kindGlyph(exercise.kind)} size={13} strokeWidth={2.2} /> {meta.label}</span>
          {exercise.xp > 0 && <span className="chip bg-fill text-ink">+{exercise.xp} XP</span>}
          <span className="flex-1" />
          {mic && <MicChip />}
        </div>
        <h2 className="h2 mb-1">{exercise.title}</h2>
        <p className="text-muted font-semibold mb-5">{exercise.instructions}</p>
        <Body exercise={exercise} onComplete={onComplete} />
      </div>
    </MicProvider>
  );
}

function Body({ exercise, onComplete }: { exercise: Exercise; onComplete: (s: number) => void }) {
  switch (exercise.kind) {
    case 'quiz': return <QuizExercise questions={exercise.questions ?? []} onComplete={onComplete} />;
    case 'chord-quiz': return <ChordQuiz exercise={exercise} onComplete={onComplete} />;
    case 'chord-build': return <ChordBuild exercise={exercise} onComplete={onComplete} />;
    case 'fret-find': return <FretFind exercise={exercise} onComplete={onComplete} />;
    case 'strum-tap': return <StrumTap exercise={exercise} onComplete={onComplete} />;
    case 'rhythm-tap': return <RhythmTap exercise={exercise} onComplete={onComplete} />;
    case 'chord-change': return <ChordChange exercise={exercise} onComplete={onComplete} />;
    case 'tab-play': return <TabPlay exercise={exercise} onComplete={onComplete} />;
    case 'ear-interval': return <EarInterval exercise={exercise} onComplete={onComplete} />;
    case 'ear-chord': return <EarChord exercise={exercise} onComplete={onComplete} />;
    case 'staff-note': return <StaffRead exercise={exercise} onComplete={onComplete} />;
  }
}
