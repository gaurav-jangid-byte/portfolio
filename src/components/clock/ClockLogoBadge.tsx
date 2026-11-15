import React from 'react';

interface ClockLogoBadgeProps {
  className?: string;
  theme: 'white' | 'grey' | 'black';
  onClick?: () => void;
}

export const ClockLogoBadge: React.FC<ClockLogoBadgeProps> = ({
  className = '',
  theme,
  onClick,
}) => {
  const bgColors = {
    white: 'bg-black text-white hover:bg-neutral-800',
    grey: 'bg-slate-900 text-white hover:bg-slate-800',
    black: 'bg-white text-black hover:bg-neutral-200',
  };

  const tickColor = theme === 'black' ? '#000000' : '#ffffff';

  return (
    <button
      type="button"
      onClick={onClick}
      title="Chronometer Logo & Status"
      className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-transform active:scale-95 shadow-sm ${bgColors[theme]} ${className}`}
    >
      <svg
        viewBox="0 0 32 32"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
      >
        {/* 12 radial ticks around the circle */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30; // 360 / 12
          const rad = (angle * Math.PI) / 180;
          const x1 = 16 + 11 * Math.sin(rad);
          const y1 = 16 - 11 * Math.cos(rad);
          const x2 = 16 + 13.5 * Math.sin(rad);
          const y2 = 16 - 13.5 * Math.cos(rad);

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={tickColor}
              strokeWidth={i % 3 === 0 ? '1.8' : '1.2'}
              strokeLinecap="round"
            />
          );
        })}

        {/* Hour Hand */}
        <line
          x1="16"
          y1="16"
          x2="16"
          y2="9.5"
          stroke={tickColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Minute Hand */}
        <line
          x1="16"
          y1="16"
          x2="21"
          y2="13"
          stroke={tickColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Center Pivot Dot */}
        <circle cx="16" cy="16" r="1.5" fill={tickColor} />
      </svg>
    </button>
  );
};
