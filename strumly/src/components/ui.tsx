import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { IconChevron, IconBack } from './Icons';

export function ProgressBar({ value, color = 'bg-tint', className = '', height = 'h-1' }: { value: number; color?: string; className?: string; height?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value * 100)));
  return (
    <div className={`w-full ${height} rounded-full bg-fill overflow-hidden ${className}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className={`${height} ${color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Ring({ value, size = 64, stroke = 6, color = 'rgb(var(--tint))', children }: { value: number; size?: number; stroke?: number; color?: string; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgb(var(--fill) / 0.2)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)} className="transition-all duration-700" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

/** Inset grouped list */
export function Group({ title, footer, children, className = '' }: { title?: string; footer?: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      {title && <div className="group-title">{title}</div>}
      <div className="card overflow-hidden">{children}</div>
      {footer && <p className="text-footnote text-muted px-4 mt-2">{footer}</p>}
    </section>
  );
}

export function Row({ to, onClick, leading, title, subtitle, trailing, chevron, disabled, className = '' }: { to?: string; onClick?: () => void; leading?: ReactNode; title: ReactNode; subtitle?: ReactNode; trailing?: ReactNode; chevron?: boolean; disabled?: boolean; className?: string }) {
  const inner = (
    <>
      {leading && <div className="shrink-0 min-w-8 flex items-center justify-center text-xl leading-none">{leading}</div>}
      <div className="flex-1 min-w-0">
        <div className="truncate">{title}</div>
        {subtitle && <div className="text-footnote text-muted truncate">{subtitle}</div>}
      </div>
      {trailing && <div className="shrink-0 text-subhead text-muted">{trailing}</div>}
      {chevron && <IconChevron className="chev shrink-0" />}
    </>
  );
  const cls = `row w-full text-left ${disabled ? 'opacity-50' : ''} ${to || onClick ? 'active:bg-fill' : ''} ${className}`;
  if (to && !disabled) return <Link to={to} className={cls}>{inner}</Link>;
  if (onClick && !disabled) return <button onClick={onClick} className={cls}>{inner}</button>;
  return <div className={cls}>{inner}</div>;
}

export function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => onChange(!on)} className={`relative w-[51px] h-[31px] rounded-full transition-colors ${on ? 'bg-tint' : 'bg-fill2'}`}>
      <span className={`absolute left-0 top-[2px] w-[27px] h-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-transform ${on ? 'translate-x-[22px]' : 'translate-x-[2px]'}`} />
    </button>
  );
}

export function Segmented<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <div className="seg">
      {options.map((o) => <button key={o.value} data-on={value === o.value} onClick={() => onChange(o.value)}>{o.label}</button>)}
    </div>
  );
}

export function Modal({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title?: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" role="dialog" aria-modal>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-surface w-full sm:max-w-md max-h-[92vh] overflow-y-auto rounded-t-[14px] sm:rounded-[14px] animate-slideUp pb-safe">
        <div className="mx-auto mt-2 h-1 w-9 rounded-full bg-fill2 sm:hidden" />
        {title && (
          <div className="flex items-center justify-between px-4 pt-3">
            <h3 className="h3">{title}</h3>
            <button onClick={onClose} className="text-tint text-body">Done</button>
          </div>
        )}
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

/** Large-title page header (iOS navigation bar style) */
export function PageHeader({ title, subtitle, back, right }: { title: string; subtitle?: string; back?: { to: string; label: string }; right?: ReactNode }) {
  return (
    <div className="pt-2 pb-4">
      {back && (
        <Link to={back.to} className="inline-flex items-center gap-0.5 text-tint text-body -ml-1 mb-1 active:opacity-60"><IconBack /> {back.label}</Link>
      )}
      <div className="flex items-end justify-between gap-3">
        <h1 className="h1">{title}</h1>
        {right}
      </div>
      {subtitle && <p className="text-subhead text-muted mt-1">{subtitle}</p>}
    </div>
  );
}

export function Empty({ title, text, action }: { icon?: string; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="card p-8 text-center">
      <div className="h3">{title}</div>
      {text && <p className="text-subhead text-muted mt-1">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Stat({ label, value, sub }: { icon?: string; label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="card p-4">
      <div className="label">{label}</div>
      <div className="text-title2 font-bold mt-0.5">{value}</div>
      {sub && <div className="text-footnote text-muted">{sub}</div>}
    </div>
  );
}

/** Kept for API compatibility; the minimal design shows no confetti. */
export function Confetti(_: { count?: number }) {
  return null;
}
