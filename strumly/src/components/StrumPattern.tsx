import { parseStrum } from '../lib/music';

export function StrumPattern({ pattern, active = -1, hits }: { pattern: string; active?: number; hits?: ('perfect' | 'good' | 'miss' | null)[] }) {
  const slots = parseStrum(pattern);
  const counts = ['1', '&', '2', '&', '3', '&', '4', '&'];
  return (
    <div className="flex gap-1.5 sm:gap-2 justify-center flex-wrap">
      {slots.map((s, i) => {
        const hit = hits?.[i];
        const col = hit === 'perfect' ? 'bg-brand-green text-white' : hit === 'good' ? 'bg-brand-yellow text-brand-navy' : hit === 'miss' ? 'bg-brand-red text-white' : s === '-' ? 'bg-surface2 text-muted' : 'bg-brand-purple/15 text-brand-purple dark:text-brand-yellow';
        return (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className={`w-10 h-12 sm:w-12 sm:h-14 rounded-xl flex items-center justify-center text-xl font-black transition-all ${col} ${active === i ? 'ring-4 ring-brand-orange scale-110' : ''}`}>
              {s === 'D' ? '⬇' : s === 'U' ? '⬆' : '·'}
            </div>
            <div className="text-[11px] font-bold text-muted">{counts[i % 8]}</div>
          </div>
        );
      })}
    </div>
  );
}
