export function NalavaneEmblem({ className = "h-9 w-9 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="nlv-emblem-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <radialGradient id="nlv-sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#nlv-emblem-bg)" />
      {/* Sunlit golden glow & sun dot */}
      <circle cx="24" cy="11.5" r="7.5" fill="url(#nlv-sun-glow)" />
      <circle cx="24" cy="11.5" r="3.2" fill="#FBBF24" />
      {/* Minimalist white shikhara peak */}
      <path d="M24 14L17 25H31L24 14Z" fill="#FFFFFF" />
      {/* Lush Sahyadri plateau ridge */}
      <path d="M6.5 29.5C13 24 19 25 24 27C29 25 35 24 41.5 29.5V32.5H6.5V29.5Z" fill="#34D399" />
      {/* Shimmering percolation tank waves */}
      <path d="M8 35.8C13 32.8 18.5 38.8 24 35.8C29.5 32.8 35 38.8 40 35.8" stroke="#E0F2FE" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12 40.6C16.5 38.6 20 42.1 24 40.6C28 39.1 31.5 42.1 36 40.6" stroke="#7DD3FC" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}
