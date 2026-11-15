import React, { useEffect, useRef } from 'react';
import type { CityInfo, ClockTheme, TimeFormat } from '../../types/clock';
import { CITIES_DATA } from '../../data/citiesData';
import { Globe, X, Sun, Moon, ArrowRight } from 'lucide-react';

interface WorldClockModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCity: CityInfo;
  onSelectCity: (city: CityInfo) => void;
  timeFormat: TimeFormat;
  theme: ClockTheme;
}

export const WorldClockModal: React.FC<WorldClockModalProps> = ({
  isOpen,
  onClose,
  currentCity,
  onSelectCity,
  timeFormat,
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

  const getTimeForTimezone = (tz: string) => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: timeFormat === '12h',
      }).format(new Date());
    } catch {
      return '--:--';
    }
  };

  const themeClasses = {
    white: 'bg-[#f4f5f7] text-neutral-900 border-neutral-300',
    grey: 'bg-[#2f343f] text-white border-slate-700',
    black: 'bg-[#0f1117] text-white border-neutral-800',
  };

  const cardClasses = {
    white: 'hover:bg-neutral-200/60 bg-white/70 border-neutral-200 text-neutral-900',
    grey: 'hover:bg-slate-700/80 bg-slate-800/60 border-slate-700 text-white',
    black: 'hover:bg-neutral-800/80 bg-neutral-900/60 border-neutral-800 text-white',
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="world-dialog-title"
      className={`fixed inset-0 z-50 m-auto w-full max-w-lg max-h-[85vh] rounded-3xl p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm outline-none border ${themeClasses[theme]}`}
    >
      <div className="flex flex-col p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-indigo-500" />
            <h2 id="world-dialog-title" className="text-lg font-bold tracking-tight">
              World Time Matrix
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

        <p className="text-xs opacity-60">
          Comparing live time across international design, tech, and cultural hubs. Tap any city to set as primary chronometer.
        </p>

        {/* Cities Matrix */}
        <div className="space-y-2.5 overflow-y-auto max-h-[55vh] pr-1">
          {CITIES_DATA.map((city) => {
            const time = getTimeForTimezone(city.timezone);
            const isCurrent = city.id === currentCity.id;
            const isNight = time.includes('PM') || parseInt(time.split(':')[0], 10) >= 19 || parseInt(time.split(':')[0], 10) < 6;

            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  onSelectCity(city);
                  onClose();
                }}
                className={`w-full text-left rounded-2xl p-4 border transition-all duration-150 flex items-center justify-between group ${
                  cardClasses[theme]
                } ${isCurrent ? 'ring-2 ring-indigo-500' : ''}`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-2xl">{city.flag}</span>
                  <div>
                    <div className="font-bold text-sm flex items-center gap-2">
                      <span>{city.city}</span>
                      {isCurrent && (
                        <span className="text-[10px] bg-indigo-500 text-white px-2 py-0.5 rounded-full font-mono uppercase">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="text-xs opacity-60">
                      {city.country} &middot; {city.timezone.split('/')[1]?.replace('_', ' ')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-base font-bold font-mono tracking-tight flex items-center justify-end gap-1.5">
                      {isNight ? (
                        <Moon className="h-3.5 w-3.5 text-indigo-400" />
                      ) : (
                        <Sun className="h-3.5 w-3.5 text-amber-500" />
                      )}
                      <span>{time}</span>
                    </div>
                    <div className="text-[10px] opacity-60">
                      {city.weatherTemp}°C &middot; {city.weatherCondition}
                    </div>
                  </div>

                  <ArrowRight className="h-4 w-4 opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </dialog>
  );
};
