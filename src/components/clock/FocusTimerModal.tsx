import React, { useState, useEffect, useRef } from 'react';
import type { ClockTheme } from '../../types/clock';
import { soundEngine } from '../../utils/soundEngine';
import { Play, Pause, RotateCcw, X, Timer } from 'lucide-react';

interface FocusTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ClockTheme;
}

export const FocusTimerModal: React.FC<FocusTimerModalProps> = ({
  isOpen,
  onClose,
  theme,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<'stopwatch' | 'timer'>('timer');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60); // 25 min Pomodoro
  const [isRunning, setIsRunning] = useState(false);
  const [stopwatchMs, setStopwatchMs] = useState(0);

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

  // Timer tick effect
  useEffect(() => {
    let interval: number | null = null;
    if (isRunning) {
      if (mode === 'timer') {
        interval = window.setInterval(() => {
          setSecondsLeft((prev) => {
            if (prev <= 1) {
              setIsRunning(false);
              soundEngine.playClick();
              return 0;
            }
            soundEngine.playTick();
            return prev - 1;
          });
        }, 1000);
      } else {
        const start = performance.now() - stopwatchMs;
        interval = window.setInterval(() => {
          setStopwatchMs(performance.now() - start);
        }, 30);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, mode, stopwatchMs]);

  const handleToggle = () => {
    soundEngine.playClick();
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    soundEngine.playClick();
    setIsRunning(false);
    if (mode === 'timer') {
      setSecondsLeft(25 * 60);
    } else {
      setStopwatchMs(0);
    }
  };

  const formatTimer = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const formatStopwatch = (ms: number) => {
    const totalSecs = Math.floor(ms / 1000);
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    const centis = Math.floor((ms % 1000) / 10);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;
  };

  const themeClasses = {
    white: 'bg-[#f4f5f7] text-neutral-900 border-neutral-300',
    grey: 'bg-[#2f343f] text-white border-slate-700',
    black: 'bg-[#0f1117] text-white border-neutral-800',
  };

  const buttonClasses = {
    white: 'bg-black text-white hover:bg-neutral-800',
    grey: 'bg-white text-slate-900 hover:bg-slate-200',
    black: 'bg-white text-black hover:bg-neutral-200',
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="timer-dialog-title"
      className={`fixed inset-0 z-50 m-auto w-full max-w-sm max-h-[85vh] rounded-3xl p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm outline-none border ${themeClasses[theme]}`}
    >
      <div className="flex flex-col p-6 space-y-6 text-center">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Timer className="h-5 w-5 text-indigo-500" />
            <h2 id="timer-dialog-title" className="text-base font-bold tracking-tight">
              Focus Chronometer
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

        {/* Mode Switcher */}
        <div className="flex justify-center">
          <div className="inline-flex rounded-full bg-black/10 dark:bg-white/10 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('timer');
                setIsRunning(false);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                mode === 'timer' ? 'bg-indigo-600 text-white shadow-sm' : 'opacity-60'
              }`}
            >
              25m Focus
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('stopwatch');
                setIsRunning(false);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                mode === 'stopwatch' ? 'bg-indigo-600 text-white shadow-sm' : 'opacity-60'
              }`}
            >
              Stopwatch
            </button>
          </div>
        </div>

        {/* Giant Chrono Digits */}
        <div className="py-4">
          <div className="font-mono text-5xl font-extrabold tracking-tighter">
            {mode === 'timer' ? formatTimer(secondsLeft) : formatStopwatch(stopwatchMs)}
          </div>
          <div className="text-xs opacity-50 mt-2 font-sans">
            {mode === 'timer'
              ? secondsLeft === 0
                ? 'Interval Complete! Time to rest.'
                : 'Deep Work Session'
              : 'Precision Lap Timer'}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full p-3 bg-black/5 dark:bg-white/10 opacity-70 hover:opacity-100 transition-opacity"
            title="Reset"
          >
            <RotateCcw className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleToggle}
            className={`rounded-full px-8 py-3 font-bold text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95 ${buttonClasses[theme]}`}
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                <span>Start</span>
              </>
            )}
          </button>
        </div>

        {/* Quick presets for timer */}
        {mode === 'timer' && (
          <div className="flex justify-center gap-2 pt-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setSecondsLeft(15 * 60);
                setIsRunning(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 opacity-70"
            >
              15m
            </button>
            <button
              type="button"
              onClick={() => {
                setSecondsLeft(25 * 60);
                setIsRunning(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 opacity-70"
            >
              25m
            </button>
            <button
              type="button"
              onClick={() => {
                setSecondsLeft(50 * 60);
                setIsRunning(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 opacity-70"
            >
              50m
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
};
