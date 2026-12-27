interface YTLogoProps {
  variant?: 'mark' | 'full';
  onDark?: boolean;
  className?: string;
}

export function YTLogo({
  variant = 'mark',
  onDark = false,
  className = '',
}: YTLogoProps) {
  const navyFill = '#0B1F42';
  const blueFill = '#0267C1';
  const redFill = '#DC2626';

  const svgMark = (
    <svg
      viewBox="0 0 210 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={variant === 'mark' ? className : 'w-40 sm:w-44 h-auto'}
    >
      {/* Container Ship Hull & Stern/Bridge */}
      <path
        d="M12 52L29 79C43 72 60 71 78 75L84 55L12 52Z"
        fill={navyFill}
      />
      {/* Bridge & Deck Containers */}
      <rect x="29" y="34" width="18" height="14" rx="1" fill={navyFill} />
      <rect x="50" y="29" width="17" height="19" rx="1" fill={navyFill} />
      <rect x="70" y="36" width="12" height="12" rx="1" fill={navyFill} />
      <rect x="52" y="21" width="11" height="5.5" rx="1" fill={navyFill} />

      {/* Red Maritime Waterline Wave */}
      <path
        d="M12 87C31 76 53 78 74 87C55 82 34 82 12 87Z"
        fill={redFill}
      />

      {/* Bold Y Left Diagonal */}
      <path
        d="M72 10H93L109 49L94 56L72 10Z"
        fill={navyFill}
      />

      {/* Bold T Right Stem */}
      <path
        d="M148 56H168L154 94H134L148 56Z"
        fill={navyFill}
      />

      {/* Sweeping Oceanic Blue Wave & YT Arrow */}
      <path
        d="M6 96C26 80 49 81 70 90C89 98 106 93 119 71L136 37H169V18L204 41L169 64V48H147L129 84C112 109 86 112 64 101C46 92 26 91 6 96Z"
        fill={blueFill}
      />
    </svg>
  );

  if (variant === 'mark') {
    return svgMark;
  }

  const content = (
    <div className="inline-flex flex-col items-start">
      {svgMark}
      <div className="mt-1.5 leading-none">
        <div
          className="text-2xl sm:text-[26px] font-extrabold tracking-tight"
          style={{ color: navyFill }}
        >
          YOKOHAMA
        </div>
        <div
          className="text-[11px] sm:text-xs font-bold tracking-[0.14em] mt-1"
          style={{ color: blueFill }}
        >
          TRADING AND LOGISTICS
        </div>
      </div>
    </div>
  );

  if (onDark) {
    return (
      <div
        className={`inline-block bg-white rounded-xl px-5 py-4 border border-slate-200 shadow-xs ${className}`}
      >
        {content}
      </div>
    );
  }

  return <div className={className}>{content}</div>;
}
