'use client';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizes = {
    sm: { width: 80, height: 32, fontSize: 18 },
    md: { width: 120, height: 48, fontSize: 26 },
    lg: { width: 180, height: 72, fontSize: 40 }
  };

  const { width, height, fontSize } = sizes[size];

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="√Vos Red Inmobiliaria"
    >
      <text
        x="4"
        y="32"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize={fontSize}
        fontWeight="700"
        fill="#0B1F3A"
      >
        √Vos
      </text>
      <rect x="0" y="40" width="115" height="3" fill="#0d9488" rx="1.5" />
    </svg>
  );
}

export function LogoFull({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col ${className}`}>
      <svg
        width="160"
        height="56"
        viewBox="0 0 160 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="√Vos Red Inmobiliaria"
      >
        <text
          x="4"
          y="36"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="32"
          fontWeight="700"
          fill="#0B1F3A"
        >
          √Vos
        </text>
        <text
          x="4"
          y="52"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="11"
          fontWeight="500"
          fill="#0d9488"
          letterSpacing="0.5"
        >
          RED INMOBILIARIA
        </text>
        <rect x="0" y="54" width="155" height="2" fill="#0d9488" rx="1" />
      </svg>
    </div>
  );
}
