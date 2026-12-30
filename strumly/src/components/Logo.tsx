export function PickMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <linearGradient id="pickGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF783F" />
          <stop offset="1" stopColor="#7138C8" />
        </linearGradient>
      </defs>
      <path d="M32 4C18 4 6 12 6 24c0 16 18 36 26 36s26-20 26-36C58 12 46 4 32 4z" fill="url(#pickGrad)" />
      <g stroke="#FFF9F2" strokeWidth="2.2" strokeLinecap="round" opacity=".9">
        <line x1="20" y1="22" x2="44" y2="22" />
        <line x1="18" y1="30" x2="46" y2="30" />
        <line x1="21" y1="38" x2="43" y2="38" />
      </g>
      <circle cx="26" cy="26" r="2.6" fill="#FFC857" />
      <circle cx="38" cy="34" r="2.6" fill="#FFC857" />
      {/* friendly eyes */}
      <circle cx="26" cy="47" r="1.6" fill="#FFF9F2" />
      <circle cx="38" cy="47" r="1.6" fill="#FFF9F2" />
      <path d="M28 51q4 3 8 0" stroke="#FFF9F2" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ size = 36, showTagline = false, light = false }: { size?: number; showTagline?: boolean; light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <PickMark size={size} />
      <div className="leading-none">
        <div className={`font-black tracking-tight ${light ? 'text-white' : 'text-ink'}`} style={{ fontSize: size * 0.62 }}>
          Strumly
        </div>
        {showTagline && <div className={`text-xs font-bold mt-1 ${light ? 'text-white/80' : 'text-muted'}`}>Learn. Practice. Play.</div>}
      </div>
    </div>
  );
}
