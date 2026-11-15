import React, { useState, useEffect, useRef } from 'react';
import type { CityInfo, ClockTheme } from '../../types/clock';
import { CITIES_DATA } from '../../data/citiesData';
import { Search, X, MapPin, Check, Sun, Moon } from 'lucide-react';

interface CitySearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCity: CityInfo;
  onSelectCity: (city: CityInfo) => void;
  theme: ClockTheme;
}

export const CitySearchModal: React.FC<CitySearchModalProps> = ({
  isOpen,
  onClose,
  selectedCity,
  onSelectCity,
  theme,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      setTimeout(() => inputRef.current?.focus(), 50);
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

  const filteredCities = CITIES_DATA.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.city.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q)
    );
  });

  const getLocalTimeForCity = (tz: string) => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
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

  const itemHoverClasses = {
    white: 'hover:bg-neutral-200/60 bg-white/70 border-neutral-200',
    grey: 'hover:bg-slate-700/80 bg-slate-800/60 border-slate-700/50',
    black: 'hover:bg-neutral-800/80 bg-neutral-900/60 border-neutral-800',
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="city-search-title"
      className={`fixed inset-0 z-50 m-auto w-full max-w-lg max-h-[85vh] rounded-3xl p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm outline-none border ${themeClasses[theme]}`}
    >
      <div className="flex flex-col p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-indigo-500" />
            <h2 id="city-search-title" className="text-lg font-bold tracking-tight">
              Select City &amp; Timezone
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

        {/* Search Input Bar */}
        <div className="relative flex items-center">
          <Search className="absolute left-3.5 h-4 w-4 opacity-40 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search city, region, or country..."
            className="w-full rounded-2xl bg-black/5 dark:bg-white/10 pl-10 pr-10 py-3 text-sm font-medium outline-none border border-transparent focus:border-indigo-500/50 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 p-1 opacity-50 hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* City List */}
        <div className="space-y-2 overflow-y-auto max-h-[50vh] pr-1">
          {filteredCities.map((city) => {
            const isSelected = selectedCity.id === city.id;
            const localTime = getLocalTimeForCity(city.timezone);
            const isPM = localTime.includes('PM');

            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  onSelectCity(city);
                  onClose();
                }}
                className={`w-full text-left rounded-2xl p-3.5 border transition-all duration-150 flex items-center justify-between group ${
                  itemHoverClasses[theme]
                } ${isSelected ? 'ring-2 ring-indigo-500/70' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{city.flag}</span>
                  <div>
                    <div className="font-bold text-sm flex items-center gap-1.5">
                      <span>{city.city}</span>
                      <span className="text-xs opacity-60 font-normal">
                        &bull; {city.country}
                      </span>
                    </div>
                    <div className="text-xs opacity-60">
                      {city.region} &middot; {city.timezone}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-mono font-bold flex items-center gap-1">
                      {isPM ? (
                        <Moon className="h-3 w-3 text-indigo-400" />
                      ) : (
                        <Sun className="h-3 w-3 text-amber-400" />
                      )}
                      <span>{localTime}</span>
                    </div>
                    <div className="text-[11px] opacity-60">
                      {city.weatherTemp}°C &middot; {city.weatherCondition}
                    </div>
                  </div>

                  {isSelected && (
                    <div className="rounded-full bg-indigo-500 p-1 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}

          {filteredCities.length === 0 && (
            <div className="text-center py-8 opacity-50 text-sm">
              No matching cities found for &quot;{searchQuery}&quot;.
            </div>
          )}
        </div>

        <div className="text-[11px] opacity-50 text-center pt-1">
          Instant astronomical solar calculation adjusts for any selected city.
        </div>
      </div>
    </dialog>
  );
};
