export function PickMark({ size = 36, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <path d="M32 4C18 4 6 12 6 24c0 16 18 36 26 36s26-20 26-36C58 12 46 4 32 4z" fill={color} />
      <g stroke="rgb(var(--surface))" strokeWidth="2.4" strokeLinecap="round" opacity=".95">
        <line x1="20" y1="22" x2="44" y2="22" />
        <line x1="18" y1="30" x2="46" y2="30" />
        <line x1="21" y1="38" x2="43" y2="38" />
      </g>
    </svg>
  );
}

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2 text-tint">
      <PickMark size={size} />
      <span className="font-bold tracking-[-0.03em] text-ink" style={{ fontSize: size * 0.7 }}>Strumly</span>
    </div>
  );
}
