import React from 'react';
import type { ClockTheme } from '../../types/clock';

interface RollingSecondsDrumProps {
  second: number; // 0 to 59
  theme: ClockTheme;
}

export const RollingSecondsDrum: React.FC<RollingSecondsDrumProps> = ({
  second,
  theme,
}) => {
  const prevSec = (second - 1 + 60) % 60;
  const nextSec = (second + 1) % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  // Text color styles based on theme
  const colors = {
    white: {
      active: 'text-black',
      faded: 'text-black/25',
    },
    grey: {
      active: 'text-white',
      faded: 'text-white/25',
    },
    black: {
      active: 'text-white',
      faded: 'text-white/25',
    },
  };

  const currentThemeColors = colors[theme];

  return (
    <div
      aria-label={`Seconds: ${pad(second)}`}
      className="relative flex flex-col items-center justify-center font-sans select-none overflow-hidden h-[96px] w-[54px]"
    >
      {/* Top and bottom subtle gradient masks for the mechanical roller drum effect */}
      <div className="flex flex-col items-center justify-between h-full transition-transform duration-300 ease-out">
        {/* Previous Second (Faded above) */}
        <div
          key={`prev-${prevSec}`}
          className={`text-2xl font-bold tracking-tight leading-none transition-all duration-200 ${currentThemeColors.faded}`}
        >
          {pad(prevSec)}
        </div>

        {/* Current Active Second (Sharp center) */}
        <div
          key={`curr-${second}`}
          className={`text-3xl font-extrabold tracking-tight leading-none scale-105 transition-all duration-200 ${currentThemeColors.active}`}
        >
          {pad(second)}
        </div>

        {/* Next Second (Faded below) */}
        <div
          key={`next-${nextSec}`}
          className={`text-2xl font-bold tracking-tight leading-none transition-all duration-200 ${currentThemeColors.faded}`}
        >
          {pad(nextSec)}
        </div>
      </div>
    </div>
  );
};
