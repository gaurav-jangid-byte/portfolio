import React, { useEffect, useRef } from 'react';
import type { CityInfo, ClockTheme, SolarInfo } from '../../types/clock';
import { X, Sun, Sunrise, Sunset, Clock, CloudSun, Compass } from 'lucide-react';

interface SolarDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  city: CityInfo;
  solar: SolarInfo;
  theme: ClockTheme;
}

export const SolarDetailModal: React.FC<SolarDetailModalProps> = ({
  isOpen,
  onClose,
  city,
  solar,
  theme,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (!isContent) {
        onClose();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => dialog.removeEventListener('click', handleBackdropClick);
  }, [isOpen, onClose]);

  const themeClasses = {
    white: 'bg-[#f4f5f7] text-neutral-900 border-neutral-300',
    grey: 'bg-[#2f343f] text-white border-slate-700',
    black: 'bg-[#0f1117] text-white border-neutral-800',
  };

  const cardClasses = {
    white: 'bg-white/80 border-neutral-200 text-neutral-900',
    grey: 'bg-slate-800/80 border-slate-700 text-white',
    black: 'bg-neutral-900/80 border-neutral-800 text-white',
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="solar-dialog-title"
      className={`fixed inset-0 z-50 m-auto w-full max-w-md max-h-[90vh] rounded-3xl p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm outline-none border ${themeClasses[theme]}`}
    >
      <div className="flex flex-col p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Sun className="h-5 w-5 text-amber-500 animate-spin-slow" />
            <h2 id="solar-dialog-title" className="text-base font-bold tracking-tight">
              Solar Cycle &amp; Atmosphere &middot; {city.city}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-1.5 opacity-60 hover:opacity-100 transition-opacity"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Daylight Visual Progress Arc */}
        <div className={`rounded-2xl p-4 border ${cardClasses[theme]} space-y-3`}>
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="flex items-center gap-1.5">
              <Sunrise className="h-4 w-4 text-amber-500" />
              <span>Sunrise: {solar.sunrise}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span>Sunset: {solar.sunset}</span>
              <Sunset className="h-4 w-4 text-orange-500" />
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-black/10 dark:bg-white/10 h-3 rounded-full overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${solar.sunProgressPercent}%` }}
            />
          </div>

          <div className="flex justify-between items-center text-[11px] opacity-70">
            <span>{solar.sunProgressPercent}% of daylight elapsed</span>
            <span className="font-bold">{solar.isDaytime ? '☀️ Sun is Up' : '🌙 Night Cycle'}</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className={`rounded-2xl p-3.5 border ${cardClasses[theme]}`}>
            <div className="flex items-center gap-2 text-xs opacity-60 mb-1">
              <Clock className="h-3.5 w-3.5" />
              <span>Daylight Duration</span>
            </div>
            <div className="text-lg font-bold font-mono">{solar.daylightDuration}</div>
            <div className="text-[10px] opacity-60 mt-0.5">Approx {solar.daylightMinutes} minutes</div>
          </div>

          <div className={`rounded-2xl p-3.5 border ${cardClasses[theme]}`}>
            <div className="flex items-center gap-2 text-xs opacity-60 mb-1">
              <CloudSun className="h-3.5 w-3.5 text-amber-400" />
              <span>Local Weather</span>
            </div>
            <div className="text-lg font-bold">{city.weatherTemp}°C</div>
            <div className="text-[10px] opacity-60 mt-0.5">{city.weatherCondition}</div>
          </div>
        </div>

        {/* Geographical Coordinates */}
        <div className={`rounded-2xl p-3.5 border ${cardClasses[theme]} flex items-center justify-between text-xs`}>
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-indigo-500" />
            <span>Coordinates:</span>
          </div>
          <span className="font-mono font-medium">
            {city.lat.toFixed(2)}°N, {Math.abs(city.lng).toFixed(2)}°{city.lng >= 0 ? 'E' : 'W'}
          </span>
        </div>
      </div>
    </dialog>
  );
};
