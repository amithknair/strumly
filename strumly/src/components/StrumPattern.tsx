import { parseStrum } from '../lib/music';

export function StrumPattern({ pattern, active = -1, hits }: { pattern: string; active?: number; hits?: ('perfect' | 'good' | 'miss' | null)[] }) {
  const slots = parseStrum(pattern);
  const counts = ['1', '&', '2', '&', '3', '&', '4', '&'];
  return (
    <div className="flex gap-1.5 justify-center flex-wrap">
      {slots.map((s, i) => {
        const hit = hits?.[i];
        const col = hit === 'perfect' ? 'bg-sys-green text-white' : hit === 'good' ? 'bg-sys-yellow text-black' : hit === 'miss' ? 'bg-sys-red text-white' : s === '-' ? 'bg-fill text-faint' : 'bg-tint/15 text-tint';
        return (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className={`w-9 h-11 sm:w-11 sm:h-12 rounded-[10px] flex items-center justify-center text-title3 font-semibold transition-all ${col} ${active === i ? 'ring-2 ring-tint scale-105' : ''}`}>{s === 'D' ? '↓' : s === 'U' ? '↑' : '·'}</div>
            <div className="text-caption2 text-muted">{counts[i % 8]}</div>
          </div>
        );
      })}
    </div>
  );
}
