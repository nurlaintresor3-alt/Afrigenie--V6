import React, { useEffect, useState, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer, AlertTriangle } from 'lucide-react';
import { playChronoTick, playRefereeWhistle } from '../utils/audio';

interface ChronoTimerProps {
  initialSeconds?: number;
  onTimeUp?: () => void;
  onTick?: (remaining: number) => void;
  isS2Calculo?: boolean;
  autoStart?: boolean;
}

export const ChronoTimer: React.FC<ChronoTimerProps> = ({
  initialSeconds = 60,
  onTimeUp,
  onTick,
  isS2Calculo = false,
  autoStart = false,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [hasEnded, setHasEnded] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setHasEnded(false);
    if (autoStart) {
      setIsRunning(true);
      playRefereeWhistle();
    }
  }, [initialSeconds, autoStart]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            setHasEnded(true);
            playRefereeWhistle();
            onTimeUp?.();
            return 0;
          }
          const next = prev - 1;
          if (next <= 10 || next % 10 === 0) {
            playChronoTick();
          }
          onTick?.(next);
          return next;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, onTimeUp, onTick]);

  const toggleRun = () => {
    if (!isRunning && secondsLeft === 0) {
      setSecondsLeft(initialSeconds);
      setHasEnded(false);
    }
    if (!isRunning) {
      playRefereeWhistle();
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(initialSeconds);
    setHasEnded(false);
  };

  // Progress percentage
  const percentage = (secondsLeft / initialSeconds) * 100;

  return (
    <div className="bg-stone-900/90 border-2 border-amber-500/40 rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
      {/* Time Display */}
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <svg className="w-12 h-12 -rotate-90">
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="#44403c"
              strokeWidth="4"
              fill="transparent"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke={secondsLeft <= 10 ? '#ef4444' : secondsLeft <= 30 ? '#f59e0b' : '#22c55e'}
              strokeWidth="4"
              strokeDasharray={125.6}
              strokeDashoffset={125.6 - (125.6 * percentage) / 100}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-300"
            />
          </svg>
          <Timer className={`w-5 h-5 absolute ${secondsLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-amber-400'}`} />
        </div>

        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
            <span>CHRONO OFFICIEL 1 MINUTE</span>
            {secondsLeft >= 30 && <span className="text-emerald-400 text-[10px]">(≥30s bonus S3)</span>}
          </div>
          <div className="text-2xl font-black font-mono tracking-tight text-white flex items-baseline gap-1">
            <span className={secondsLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-amber-300'}>
              {secondsLeft}s
            </span>
            <span className="text-xs text-stone-400 font-sans">/ {initialSeconds}s</span>
          </div>
        </div>
      </div>

      {/* Discard alert for S2 when 60s is elapsed */}
      {hasEnded && isS2Calculo && (
        <div className="bg-red-950/80 border border-red-500 text-red-200 text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-2 animate-bounce">
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
          <span className="font-bold">
            STOP 1 min écoulée : carte en défausse Cal Culo !
          </span>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleRun}
          className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 shadow transition-all ${
            isRunning
              ? 'bg-amber-600 hover:bg-amber-500 text-white'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>{secondsLeft === 0 ? 'Relancer' : 'Démarrer Chrono'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          title="Réinitialiser à 60s"
          className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
