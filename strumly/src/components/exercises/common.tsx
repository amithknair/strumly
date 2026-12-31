import type { ReactNode } from 'react';

export interface ExerciseProps<T = unknown> {
  exercise: T;
  onComplete: (score: number) => void; // 0..1
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function RoundHeader({ round, total, score }: { round: number; total: number; score?: number }) {
  return (
    <div className="flex items-center justify-between text-footnote font-semibold text-muted mb-3">
      <span>Round {Math.min(round + 1, total)} / {total}</span>
      {score !== undefined && <span className="text-sys-green">✓ {score}</span>}
    </div>
  );
}

export function Feedback({ state, children }: { state: 'ok' | 'bad' | null; children?: ReactNode }) {
  if (!state) return null;
  return (
    <div className={`mt-4 rounded-xl p-3 font-semibold animate-pop ${state === 'ok' ? 'bg-sys-green/15 text-sys-green' : 'bg-sys-red/15 text-sys-red'}`}>
      {state === 'ok' ? '✓ Correct!' : '✗ Not quite.'} {children}
    </div>
  );
}

export function OptionGrid({ options, onPick, picked, answer, disabled }: { options: string[]; onPick: (i: number) => void; picked: number | null; answer: number; disabled?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3">
      {options.map((o, i) => {
        let cls = 'bg-fill active:bg-fill2 text-ink';
        if (picked !== null) {
          if (i === answer) cls = 'bg-sys-green text-white';
          else if (i === picked) cls = 'bg-sys-red text-white';
          else cls = 'bg-fill text-muted';
        }
        return (
          <button key={i} disabled={disabled || picked !== null} onClick={() => onPick(i)} className={`rounded-xl px-3 py-3 font-semibold text-left transition active:scale-[0.98] ${cls}`}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

export function BigButton({ onClick, children, className = '' }: { onClick: () => void; children: ReactNode; className?: string }) {
  return (
    <button onPointerDown={(e) => { e.preventDefault(); onClick(); }} className={`w-full h-36 sm:h-44 rounded-[14px] bg-tint text-white text-2xl font-bold active:scale-[0.97] transition select-none touch-none ${className}`}>
      {children}
    </button>
  );
}
