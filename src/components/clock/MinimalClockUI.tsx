import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { ClockTheme, TimeFormat, CityInfo, ActiveDockTab } from '../../types/clock';
import { CITIES_DATA } from '../../data/citiesData';
import { calculateSolarTimes } from '../../utils/solarCalculator';
import { soundEngine } from '../../utils/soundEngine';
import { ClockLogoBadge } from './ClockLogoBadge';
import { RollingSecondsDrum } from './RollingSecondsDrum';
import { CitySearchModal } from './CitySearchModal';
import { SolarDetailModal } from './SolarDetailModal';
import { WorldClockModal } from './WorldClockModal';
import { FocusTimerModal } from './FocusTimerModal';
import {
  Search,
  Clock as ClockIcon,
  Globe,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Sparkles,
  ArrowLeft,
  ChevronDown,
} from 'lucide-react';

interface MinimalClockUIProps {
  onBackToPortfolio?: () => void;
  initialTheme?: ClockTheme;
}

export const MinimalClockUI: React.FC<MinimalClockUIProps> = ({
  onBackToPortfolio,
  initialTheme = 'white',
}) => {
  // Theme state: white, grey, black
  const [theme, setTheme] = useState<ClockTheme>(initialTheme);
  const [timeFormat, setTimeFormat] = useState<TimeFormat>('24h');
  const [selectedCity, setSelectedCity] = useState<CityInfo>(CITIES_DATA[0]); // Default: Los Angeles
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Active Modals / Drawers
  const [activeTab, setActiveTab] = useState<ActiveDockTab>('clock');
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [solarModalOpen, setSolarModalOpen] = useState(false);
  const [worldModalOpen, setWorldModalOpen] = useState(false);
  const [timerModalOpen, setTimerModalOpen] = useState(false);

  // Current live date state
  const [now, setNow] = useState(new Date());

  // Clock tick timer
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
      soundEngine.playTick();
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time components for selected city timezone
  const timeData = useMemo(() => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: selectedCity.timezone,
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: false,
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      }).formatToParts(now);

      const map = new Map(parts.map((p) => [p.type, p.value]));

      let rawHour = parseInt(map.get('hour') || '0', 10);
      const minute = map.get('minute') || '00';
      const second = parseInt(map.get('second') || '0', 10);
      const weekday = map.get('weekday') || 'Thu';
      const day = map.get('day') || '20';
      const month = map.get('month') || 'Mar';

      let displayHour = String(rawHour).padStart(2, '0');

      if (timeFormat === '12h') {
        const h12 = rawHour % 12 || 12;
        displayHour = String(h12).padStart(2, '0');
      }

      return {
        hour: displayHour,
        minute: String(minute).padStart(2, '0'),
        second,
        weekday: `${weekday},`,
        dateFormatted: `${day} ${month}`,
      };
    } catch {
      // Fallback
      const h = now.getHours();
      return {
        hour: String(timeFormat === '12h' ? h % 12 || 12 : h).padStart(2, '0'),
        minute: String(now.getMinutes()).padStart(2, '0'),
        second: now.getSeconds(),
        weekday: 'Thu,',
        dateFormatted: '20 Mar',
      };
    }
  }, [now, selectedCity.timezone, timeFormat]);

  // Solar calculations
  const solarData = useMemo(() => {
    return calculateSolarTimes(selectedCity.lat, selectedCity.lng, now, selectedCity.timezone);
  }, [selectedCity, now]);

  // Sound toggle
  const toggleSound = useCallback(() => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    soundEngine.setMuted(newMuted);
  }, [isMuted]);

  // Theme styling definitions
  const themeStyles = {
    white: {
      wrapperBg: 'bg-[#e5e7eb] text-[#0a0a0a]',
      headerControlBg: 'bg-black/10 hover:bg-black/15 text-[#0a0a0a] border-black/10',
      phoneBg: 'bg-[#ebecee]',
      phoneBorder: 'border-neutral-300/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.2)]',
      primaryText: 'text-[#0a0a0a]',
      subText: 'text-[#0a0a0a]',
      pillBg: 'bg-[#ffffff]',
      pillActive: 'bg-[#000000] text-white',
      pillInactive: 'text-[#0a0a0a] hover:text-black',
      dockBg: 'bg-transparent',
      dockButtonSecondary: 'bg-[#ffffff] text-[#0a0a0a] shadow-md hover:bg-neutral-100 active:scale-95',
      dockButtonActive: 'bg-[#000000] text-[#ffffff] shadow-md hover:bg-neutral-900 active:scale-95',
      bannerBadge: 'bg-black/5 text-black border-black/10',
    },
    grey: {
      wrapperBg: 'bg-[#252830] text-slate-100',
      headerControlBg: 'bg-white/10 hover:bg-white/20 text-slate-100 border-white/15',
      phoneBg: 'bg-[#404552]',
      phoneBorder: 'border-slate-600/70 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)]',
      primaryText: 'text-[#ffffff]',
      subText: 'text-[#ffffff]',
      pillBg: 'bg-[#282c37]',
      pillActive: 'bg-[#ffffff] text-slate-900',
      pillInactive: 'text-[#cbd5e1] hover:text-white',
      dockBg: 'bg-transparent',
      dockButtonSecondary: 'bg-[#2c313c] text-[#f1f5f9] shadow-md hover:bg-slate-700 active:scale-95',
      dockButtonActive: 'bg-[#ffffff] text-[#1e222b] shadow-md hover:bg-slate-200 active:scale-95',
      bannerBadge: 'bg-white/10 text-white border-white/10',
    },
    black: {
      wrapperBg: 'bg-[#050608] text-slate-100',
      headerControlBg: 'bg-white/10 hover:bg-white/20 text-slate-100 border-white/15',
      phoneBg: 'bg-[#000000]',
      phoneBorder: 'border-white/15 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] ring-1 ring-white/10',
      primaryText: 'text-[#ffffff]',
      subText: 'text-[#ffffff]',
      pillBg: 'bg-[#18181b]',
      pillActive: 'bg-[#ffffff] text-black',
      pillInactive: 'text-[#a1a1aa] hover:text-white',
      dockBg: 'bg-transparent',
      dockButtonSecondary: 'bg-[#18181b] text-[#f1f5f9] border border-white/10 shadow-md hover:bg-neutral-800 active:scale-95',
      dockButtonActive: 'bg-[#ffffff] text-[#000000] shadow-md hover:bg-neutral-200 active:scale-95',
      bannerBadge: 'bg-white/10 text-white border-white/10',
    },
  };

  const currentStyle = themeStyles[theme];

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-between p-3 sm:p-6 transition-colors duration-500 font-sans select-none ${currentStyle.wrapperBg}`}
    >
      {/* Top Floating Control Bar */}
      <header className="w-full max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 mb-4 z-20">
        {/* Left: Back to Portfolio & Title */}
        <div className="flex items-center gap-2">
          {onBackToPortfolio && (
            <button
              type="button"
              onClick={onBackToPortfolio}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition-all active:scale-95 ${currentStyle.headerControlBg}`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </button>
          )}

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium opacity-70">
            <Sparkles className="h-3 w-3 text-indigo-400" />
            <span>Minimal Swiss Chronometer</span>
          </div>
        </div>

        {/* Center: 3 Color Modes Switcher (White, Grey, Black) */}
        <div className={`flex items-center gap-1 rounded-full p-1 backdrop-blur-md border shadow-sm ${currentStyle.headerControlBg}`}>
          <button
            type="button"
            onClick={() => setTheme('white')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-all ${
              theme === 'white'
                ? 'bg-white text-black shadow-md scale-105'
                : 'opacity-65 hover:opacity-100'
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white border border-neutral-400" />
            <span>White</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme('grey')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-all ${
              theme === 'grey'
                ? 'bg-slate-700 text-white shadow-md scale-105'
                : 'opacity-65 hover:opacity-100'
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500 border border-slate-400" />
            <span>Grey</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme('black')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-all ${
              theme === 'black'
                ? 'bg-neutral-900 text-white shadow-md scale-105 ring-1 ring-white/20'
                : 'opacity-65 hover:opacity-100'
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-black border border-white/30" />
            <span>Black</span>
          </button>
        </div>

        {/* Right: Sound & View controls */}
        <div className="flex items-center gap-2">
          {/* Mechanical Sound Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            title={isMuted ? 'Unmute Mechanical Clock Sound' : 'Mute Sound'}
            aria-label={isMuted ? 'Unmute Mechanical Clock Sound' : 'Mute Sound'}
            className={`rounded-full border p-2 backdrop-blur-md transition-all active:scale-95 ${currentStyle.headerControlBg}`}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
          </button>

          {/* Full Screen Toggle */}
          <button
            type="button"
            onClick={() => setIsFullScreen(!isFullScreen)}
            title={isFullScreen ? 'Exit Full Screen' : 'Full Screen Immersive'}
            aria-label={isFullScreen ? 'Exit Full Screen' : 'Full Screen Immersive'}
            className={`rounded-full border p-2 backdrop-blur-md transition-all active:scale-95 ${currentStyle.headerControlBg}`}
          >
            {isFullScreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Center Area: Mobile Chassis or Immersive Display */}
      <div className="flex-1 flex items-center justify-center w-full my-auto">
        <main
          className={`relative transition-all duration-500 overflow-hidden ${
            isFullScreen
              ? 'w-full max-w-2xl min-h-[820px] rounded-[48px] p-8 sm:p-12 flex flex-col justify-between'
              : 'w-full max-w-[380px] sm:max-w-[400px] h-[780px] rounded-[46px] border p-7 sm:p-8 flex flex-col justify-between'
          } ${currentStyle.phoneBg} ${currentStyle.phoneBorder}`}
        >
          {/* TOP BAR: Radial Logo + 12h/24h Toggle */}
          <div className="flex items-center justify-between w-full pt-1">
            {/* Top-Left: Minimalist Clock Logo Badge */}
            <ClockLogoBadge
              theme={theme}
              onClick={() => {
                soundEngine.playClick();
                setTimerModalOpen(true);
              }}
            />

            {/* Top-Right: 12h vs 24h Capsule Switch */}
            <div
              className={`inline-flex items-center rounded-full p-1 transition-colors duration-300 shadow-sm ${currentStyle.pillBg}`}
            >
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTimeFormat('12h');
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition-all duration-200 ${
                  timeFormat === '12h'
                    ? currentStyle.pillActive
                    : currentStyle.pillInactive
                }`}
              >
                12h
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTimeFormat('24h');
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition-all duration-200 ${
                  timeFormat === '24h'
                    ? currentStyle.pillActive
                    : currentStyle.pillInactive
                }`}
              >
                24h
              </button>
            </div>
          </div>

          {/* MAIN TIME SECTION: Giant Hour, Giant Minute, Date & Seconds Drum */}
          <div className="w-full my-auto py-2">
            <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 sm:gap-x-6">
              {/* Left Column: Stacked Giant Hour and Minute */}
              <div className="flex flex-col tracking-tight">
                {/* Hour */}
                <div
                  className={`text-[92px] sm:text-[108px] font-bold leading-[0.85] tracking-[-0.04em] ${currentStyle.primaryText}`}
                >
                  {timeData.hour}
                </div>

                {/* Minute */}
                <div
                  className={`text-[92px] sm:text-[108px] font-bold leading-[0.85] tracking-[-0.04em] mt-2 sm:mt-3 ${currentStyle.primaryText}`}
                >
                  {timeData.minute}
                </div>
              </div>

              {/* Right Column: Date (Upper) & Rolling Seconds Drum (Lower) */}
              <div className="flex flex-col justify-between items-start h-[190px] sm:h-[210px] pl-2">
                {/* Date display matching screenshot layout */}
                <div className={`space-y-0.5 pt-2 ${currentStyle.subText}`}>
                  <div className="text-xl sm:text-2xl font-normal tracking-tight leading-snug">
                    {timeData.weekday}
                  </div>
                  <div className="text-xl sm:text-2xl font-normal tracking-tight leading-snug whitespace-nowrap">
                    {timeData.dateFormatted}
                  </div>
                </div>

                {/* Vertical rolling seconds drum */}
                <div className="pb-2">
                  <RollingSecondsDrum second={timeData.second} theme={theme} />
                </div>
              </div>
            </div>
          </div>

          {/* LOCATION & SOLAR / DAYLIGHT SECTION */}
          <div className="w-full pb-2">
            <div className="flex items-start justify-between gap-4">
              {/* Location Stack (Left) */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSearchModalOpen(true);
                }}
                className={`text-left group transition-transform active:scale-[0.98] ${currentStyle.primaryText}`}
                title="Tap to change city / timezone"
              >
                <div className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08] flex flex-col">
                  {selectedCity.displayLines.map((line, idx) => (
                    <span key={idx} className="group-hover:opacity-80 transition-opacity">
                      {line}
                    </span>
                  ))}
                </div>
                <div className="inline-flex items-center gap-1 text-[11px] opacity-40 font-mono mt-1 group-hover:opacity-75 transition-opacity">
                  <span>Tap to change</span>
                  <ChevronDown className="h-3 w-3" />
                </div>
              </button>

              {/* Solar / Daylight Information (Right) */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSolarModalOpen(true);
                }}
                className={`text-right group pt-1 space-y-1 transition-transform active:scale-95 ${currentStyle.subText}`}
                title="Tap for detailed solar cycle & weather"
              >
                <div className="text-xs sm:text-sm font-medium tracking-tight whitespace-nowrap">
                  Sun ☀️ : {solarData.daylightDuration}
                </div>
                <div className="text-xs sm:text-sm font-medium tracking-tight whitespace-nowrap">
                  {solarData.sunrise} - {solarData.sunset}
                </div>
                <div className="text-[10px] opacity-40 font-mono">
                  {selectedCity.weatherTemp}°C &bull; {selectedCity.weatherCondition}
                </div>
              </button>
            </div>
          </div>

          {/* BOTTOM DOCK: Search, Clock, Globe Circular Buttons */}
          <div className="w-full pt-4 pb-2 flex justify-center">
            <div className="inline-flex items-center gap-3">
              {/* Left Button: Search / City Selector */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('search');
                  setSearchModalOpen(true);
                }}
                title="Search Cities & Timezones"
                className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                  activeTab === 'search'
                    ? currentStyle.dockButtonActive
                    : currentStyle.dockButtonSecondary
                }`}
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Center Button: Clock (Active Primary) */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('clock');
                  setTimerModalOpen(true);
                }}
                title="Clock / Focus Timer"
                className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                  activeTab === 'clock'
                    ? currentStyle.dockButtonActive
                    : currentStyle.dockButtonSecondary
                }`}
              >
                <ClockIcon className="h-5 w-5" />
              </button>

              {/* Right Button: Globe / World Clock Matrix */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('world');
                  setWorldModalOpen(true);
                }}
                title="World Clock Matrix"
                className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                  activeTab === 'world'
                    ? currentStyle.dockButtonActive
                    : currentStyle.dockButtonSecondary
                }`}
              >
                <Globe className="h-5 w-5" />
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Footer Details */}
      <footer className="w-full max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 text-[11px] opacity-50 z-10">
        <div>
          Minimalist World Chronometer &middot; 3 Modes (White, Grey, Black)
        </div>
        <div>
          Designed &amp; Developed for Gaurav Jangid
        </div>
      </footer>

      {/* Accessible Modals */}
      <CitySearchModal
        isOpen={searchModalOpen}
        onClose={() => {
          setSearchModalOpen(false);
          setActiveTab('clock');
        }}
        selectedCity={selectedCity}
        onSelectCity={(city) => {
          setSelectedCity(city);
          soundEngine.playClick();
        }}
        theme={theme}
      />

      <SolarDetailModal
        isOpen={solarModalOpen}
        onClose={() => setSolarModalOpen(false)}
        city={selectedCity}
        solar={solarData}
        theme={theme}
      />

      <WorldClockModal
        isOpen={worldModalOpen}
        onClose={() => {
          setWorldModalOpen(false);
          setActiveTab('clock');
        }}
        currentCity={selectedCity}
        onSelectCity={(city) => {
          setSelectedCity(city);
          soundEngine.playClick();
        }}
        timeFormat={timeFormat}
        theme={theme}
      />

      <FocusTimerModal
        isOpen={timerModalOpen}
        onClose={() => setTimerModalOpen(false)}
        theme={theme}
      />
    </div>
  );
};
