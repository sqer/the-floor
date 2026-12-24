import { DuelPhase, PlayerSide } from '../types/game';
import { formatPreciseTime } from '../utils/preload';

interface PlayerClockProps {
  side: PlayerSide;
  name: string;
  timeMs: number;
  initialMs: number;
  isActive: boolean;
  phase: DuelPhase;
  compact?: boolean;
}

export function PlayerClock({
  side,
  name,
  timeMs,
  initialMs,
  isActive,
  phase,
  compact = false,
}: PlayerClockProps) {
  const isChallenger = side === 'challenger';
  const progress = initialMs > 0 ? Math.max(0, Math.min(100, (timeMs / initialMs) * 100)) : 0;
  const isLow = timeMs <= 10000 && timeMs > 0;
  const isZero = timeMs <= 0;
  const isRunning = isActive && (phase === 'playing' || phase === 'penalty');
  const isPenalty = isActive && phase === 'penalty';
  const isVerifying = isActive && phase === 'verifying';

  const roleLabel = isChallenger ? 'WYZYWAJĄCY' : 'WYZWANY';

  const activeBorder = isZero || (isLow && isActive)
    ? 'border-red-500 bg-red-950/50'
    : isPenalty
      ? 'border-orange-500 bg-orange-950/45 shadow-[0_0_24px_rgba(249,115,22,0.3)]'
      : isChallenger
        ? 'border-cyan-400 bg-cyan-950/40 shadow-[0_0_28px_rgba(34,211,238,0.28)]'
        : 'border-amber-400 bg-amber-950/40 shadow-[0_0_28px_rgba(251,191,36,0.28)]';

  const idleBorder = 'border-slate-800/90 bg-slate-900/60 opacity-65';

  const barColor = isZero || (isLow && isActive)
    ? 'bg-red-500'
    : isPenalty
      ? 'bg-orange-500'
      : isChallenger
        ? 'bg-cyan-400'
        : 'bg-amber-400';

  const statusText = !isActive
    ? 'CZEKA'
    : isPenalty
      ? 'KARA -3s'
      : isVerifying
        ? 'SPRAWDZANIE'
        : phase === 'paused'
          ? 'PAUZA'
          : 'TWÓJ CZAS';

  if (compact) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border-2 px-3 py-2 transition-all duration-200 ${
          isActive ? activeBorder : idleBorder
        } ${isLow && isRunning ? 'animate-urgent' : ''}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div
              className={`text-[10px] font-bold tracking-wider uppercase ${
                isChallenger ? 'text-cyan-300' : 'text-amber-300'
              }`}
            >
              {roleLabel}
            </div>
            <div className="truncate text-sm font-semibold text-white">{name}</div>
          </div>
          <div
            className={`font-mono text-3xl font-black tabular-nums tracking-tight ${
              isZero || (isLow && isActive) ? 'text-red-400' : 'text-white'
            }`}
          >
            {formatPreciseTime(timeMs)}
          </div>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full transition-[width] duration-100 ${barColor}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full flex-col items-center justify-between overflow-hidden rounded-3xl border-2 p-4 lg:p-6 transition-all duration-200 ${
        isActive ? activeBorder : idleBorder
      } ${isLow && isRunning ? 'animate-urgent' : ''}`}
    >
      <div className="w-full text-center">
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold tracking-widest uppercase ${
            isChallenger
              ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/30'
              : 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30'
          }`}
        >
          {roleLabel}
        </span>
        <h2 className="mt-2 truncate text-lg lg:text-xl font-bold text-white">{name}</h2>
      </div>

      <div className="my-2 flex flex-col items-center">
        <div
          className={`font-mono text-6xl lg:text-7xl font-black tabular-nums tracking-tighter leading-none ${
            isZero || (isLow && isActive) ? 'text-red-400' : 'text-white'
          }`}
        >
          {formatPreciseTime(timeMs)}
        </div>
        <span className="mt-2 text-xs font-semibold tracking-widest uppercase text-slate-400">
          sekund
        </span>
      </div>

      <div className="w-full space-y-2.5">
        <div
          className={`rounded-xl py-1.5 text-center text-xs font-extrabold tracking-wider uppercase ${
            isActive
              ? isPenalty
                ? 'bg-orange-500/25 text-orange-200'
                : isVerifying
                  ? 'bg-indigo-500/25 text-indigo-200'
                  : isChallenger
                    ? 'bg-cyan-500/20 text-cyan-200'
                    : 'bg-amber-500/20 text-amber-200'
              : 'bg-slate-800/70 text-slate-500'
          }`}
        >
          {statusText}
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
          <div
            className={`h-full transition-[width] duration-100 ${barColor}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
