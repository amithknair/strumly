import type { ReactNode } from 'react';

export function ProgressBar({ value, color = 'bg-brand-orange', className = '', height = 'h-2.5' }: { value: number; color?: string; className?: string; height?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value * 100)));
  return (
    <div className={`w-full ${height} rounded-full bg-line/70 overflow-hidden ${className}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className={`${height} ${color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Ring({ value, size = 72, stroke = 8, color = '#FF783F', children }: { value: number; size?: number; stroke?: number; color?: string; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgb(var(--c-line))" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)} className="transition-all duration-700" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function Stat({ icon, label, value, sub }: { icon: string; label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="card p-4 flex items-center gap-3">
      <div className="text-2xl w-11 h-11 rounded-xl bg-surface2 flex items-center justify-center shrink-0">{icon}</div>
      <div className="min-w-0">
        <div className="label">{label}</div>
        <div className="text-xl font-black leading-tight">{value}</div>
        {sub && <div className="text-xs text-muted font-semibold truncate">{sub}</div>}
      </div>
    </div>
  );
}

export function Modal({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title?: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal>
      <div className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-b-none sm:rounded-b-2xl animate-slideUp">
        {title && (
          <div className="flex items-center justify-between px-5 pt-5">
            <h3 className="h3">{title}</h3>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-surface2 hover:bg-line flex items-center justify-center font-bold" aria-label="Close">✕</button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h1 className="h1">{title}</h1>
        {subtitle && <p className="text-muted font-semibold mt-1">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

export function Empty({ icon, title, text, action }: { icon: string; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="card p-10 text-center">
      <div className="text-5xl mb-3">{icon}</div>
      <div className="h3">{title}</div>
      {text && <p className="text-muted font-semibold mt-1 max-w-sm mx-auto">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Segmented<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <div className="inline-flex rounded-xl bg-surface2 p-1 gap-1">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)} className={`px-3 py-1.5 rounded-lg text-sm font-bold transition ${value === o.value ? 'bg-surface shadow-soft text-ink' : 'text-muted hover:text-ink'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Confetti({ count = 40 }: { count?: number }) {
  const colors = ['#FF783F', '#7138C8', '#FFC857', '#35B779', '#E75C62'];
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-40" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.6;
        const dur = 1.8 + Math.random() * 1.2;
        const rot = Math.random() * 360;
        const c = colors[i % colors.length];
        return (
          <span key={i} style={{ left: `${left}%`, background: c, animation: `confettiFall ${dur}s ${delay}s ease-in forwards`, transform: `rotate(${rot}deg)` }} className="absolute -top-4 w-2.5 h-4 rounded-sm opacity-90" />
        );
      })}
      <style>{`@keyframes confettiFall { to { transform: translateY(110vh) rotate(720deg); opacity: 0.7 } }`}</style>
    </div>
  );
}
