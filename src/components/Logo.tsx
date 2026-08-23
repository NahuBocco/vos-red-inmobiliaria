'use client';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  variant?: 'full' | 'icon';
}

export function Logo({ 
  className = '', 
  size = 'md', 
  showTagline = false,
  variant = 'full'
}: LogoProps) {
  const sizes = {
    sm: { icon: 32, full: 100 },
    md: { icon: 48, full: 140 },
    lg: { icon: 64, full: 180 },
    xl: { icon: 80, full: 220 }
  };

  const iconSize = sizes[size].icon;
  const fullWidth = sizes[size].full;

  if (variant === 'icon') {
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="√Vos Red Inmobiliaria"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#002D54" />
            <stop offset="100%" stopColor="#0a4a7a" />
          </linearGradient>
        </defs>
        <rect x="5" y="5" width="90" height="90" rx="12" fill="url(#logoGradient)" />
        <path
          d="M25 45 L45 75 L75 25"
          stroke="white"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  return (
    <div className={`flex flex-col items-start ${className}`}>
      <div className="flex items-center gap-2">
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="√Vos"
        >
          <defs>
            <linearGradient id={`logoGradientFull-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#002D54" />
            <stop offset="100%" stopColor="#0a4a7a" />
            </linearGradient>
          </defs>
          <rect x="5" y="5" width="90" height="90" rx="12" fill={`url(#logoGradientFull-${size})`} />
          <path
            d="M25 45 L45 75 L75 25"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        <div className="flex flex-col">
          <span 
            className="font-bold text-[var(--primary)] leading-tight"
            style={{ fontSize: iconSize * 0.45 }}
          >
            √Vos
          </span>
          <span 
            className="text-[var(--primary-light)] font-medium tracking-wide uppercase leading-tight"
            style={{ fontSize: iconSize * 0.18 }}
          >
            Red Inmobiliaria
          </span>
        </div>
      </div>
      {showTagline && (
        <span 
          className="text-[var(--muted-foreground)] mt-1 tracking-widest uppercase"
          style={{ fontSize: iconSize * 0.22, marginLeft: iconSize + 8 }}
        >
          El Mejor Comienzo
        </span>
      )}
    </div>
  );
}

export function LogoIcon({ className = '', size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="√Vos Red Inmobiliaria"
    >
      <defs>
        <linearGradient id="logoGradientIcon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#002D54" />
            <stop offset="100%" stopColor="#0a4a7a" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="90" height="90" rx="12" fill="url(#logoGradientIcon)" />
      <path
        d="M25 45 L45 75 L75 25"
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
