import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Category, GameSettings, PlayerConfig } from '../types/game';
import { useDuelEngine } from '../hooks/useDuelEngine';
import { soundEngine } from '../utils/audio';
import { formatTime } from '../utils/preload';
import { PlayerClock } from './PlayerClock';

interface DuelScreenProps {
  category: Category;
  players: PlayerConfig;
  settings: GameSettings;
  onToggleSound: () => void;
  onExit: (markUsed: boolean) => void;
  onRematch: () => void;
}

export function DuelScreen({
  category,
  players,
  settings,
  onToggleSound,
  onExit,
  onRematch,
}: DuelScreenProps) {
  const { state, actions } = useDuelEngine(category, settings);
  const [imgFailed, setImgFailed] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

  const challengerInitialMs = (settings.initialTimeSec + settings.challengerBoostSec) * 1000;
  const challengedInitialMs = (settings.initialTimeSec + settings.challengedBoostSec) * 1000;

  useEffect(() => {
    setImgFailed(false);
  }, [state.currentCard?.id]);

  useEffect(() => {
    soundEngine.setEnabled(settings.soundEnabled);
  }, [settings.soundEnabled]);

  const requestExit = () => {
    if (
      state.phase === 'playing' ||
      state.phase === 'verifying' ||
      state.phase === 'penalty' ||
      state.phase === 'paused'
    ) {
      if (state.phase === 'playing' || state.phase === 'penalty') {
        actions.togglePause();
      }
      setConfirmExitOpen(true);
    } else {
      onExit(false);
    }
  };

  // Keyboard shortcuts for laptop play
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (confirmExitOpen) {
        if (e.code === 'Escape') {
          e.preventDefault();
          setConfirmExitOpen(false);
        }
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        if (state.phase === 'playing') {
          actions.revealAnswer();
        } else if (state.phase === 'paused') {
          actions.togglePause();
        }
      } else if (e.code === 'ArrowRight') {
        if (state.phase === 'verifying') {
          e.preventDefault();
          actions.markCorrect();
        }
      } else if (e.code === 'ArrowLeft') {
        if (state.phase === 'verifying') {
          e.preventDefault();
          actions.markWrong();
        }
      } else if (
        e.code === 'KeyP' ||
        e.code === 'ArrowDown' ||
        e.code === 'Backspace' ||
        e.code === 'KeyS'
      ) {
        if (state.phase === 'playing') {
          e.preventDefault();
          actions.triggerPass();
        }
      } else if (e.code === 'Escape') {
        if (state.phase === 'playing' || state.phase === 'penalty' || state.phase === 'paused') {
          e.preventDefault();
          actions.togglePause();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.phase, actions, confirmExitOpen]);

  const activeName =
    state.activePlayer === 'challenger' ? players.challengerName : players.challengedName;

  const penaltyTotalMs = Math.max(1, settings.penaltySec * 1000);
  const penaltyProgress = (state.penaltyRemainingMs / penaltyTotalMs) * 100;
  const penaltySecsDisplay = Math.ceil(state.penaltyRemainingMs / 1000);

  const shouldMaskTop =
    (state.phase === 'playing' || state.phase === 'paused') &&
    Boolean(category.maskTop || state.currentCard?.maskTop);

  const stageBorder =
    state.feedbackFlash === 'correct'
      ? 'border-emerald-400 shadow-[0_0_40px_rgba(52,211,153,0.45)]'
      : state.feedbackFlash === 'penalty' || state.phase === 'penalty'
        ? 'border-orange-500 shadow-[0_0_36px_rgba(249,115,22,0.38)]'
        : state.phase === 'verifying'
          ? 'border-indigo-400 shadow-[0_0_32px_rgba(129,140,248,0.35)]'
          : state.activePlayer === 'challenger'
            ? 'border-cyan-500/60 shadow-[0_0_32px_rgba(34,211,238,0.18)]'
            : 'border-amber-500/60 shadow-[0_0_32px_rgba(251,191,36,0.18)]';

  // Finished / Summary screen
  if (state.phase === 'finished') {
    const isDraw = state.winner === 'draw';
    const winnerName =
      state.winner === 'challenger'
        ? players.challengerName
        : state.winner === 'challenged'
          ? players.challengedName
          : 'Remis';
    const challengerCorrect = state.history.filter(
      (h) => h.player === 'challenger' && h.outcome === 'correct'
    ).length;
    const challengedCorrect = state.history.filter(
      (h) => h.player === 'challenged' && h.outcome === 'correct'
    ).length;
    const totalPasses = state.history.filter(
      (h) => h.outcome === 'pass' || h.outcome === 'wrong'
    ).length;
    const isDeckExhausted = state.finishReason === 'deck_exhausted';
    const timeoutEntry = [...state.history].reverse().find((h) => h.outcome === 'timeout');
    const lastShownCard = timeoutEntry?.card ?? state.currentCard;

    return (
      <div className="floor-grid-bg flex h-[100dvh] flex-col overflow-hidden">
        <div className="mx-auto flex h-full w-full max-w-4xl flex-col p-3.5 sm:p-6">
          <div className="animate-pop-in rounded-3xl border border-amber-400/40 bg-slate-900/90 p-4 sm:p-6 text-center shadow-[0_0_50px_rgba(251,191,36,0.2)]">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40">
              <Trophy className="h-7 w-7" />
            </div>
            <div className="text-xs font-bold tracking-widest uppercase text-amber-300">
              {isDeckExhausted
                ? `Koniec obrazków w kategorii • ${category.name}`
                : `Koniec czasu • ${category.name}`}
            </div>
            <h1 className="mt-0.5 text-2xl sm:text-4xl font-black text-white">
              {isDraw ? 'Idealny remis!' : `Wygrywa ${winnerName}!`}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {isDeckExhausted
                ? 'Wykorzystano wszystkie obrazki — decyduje większa liczba pozostałych sekund!'
                : 'Zwycięzca przejmuje pole przeciwnika na fizycznej planszy.'}
            </p>

            {/* Prominent last answer callout when time ran out */}
            {!isDeckExhausted && lastShownCard && (
              <div className="mt-3.5 flex items-center gap-3 rounded-2xl border border-red-500/40 bg-red-950/45 p-3 text-left">
                {lastShownCard.imageUrl ? (
                  <img
                    src={lastShownCard.imageUrl}
                    alt={lastShownCard.answer}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-xl bg-slate-950/80 object-contain p-1"
                  />
                ) : (
                  <span className="text-4xl">{lastShownCard.fallbackEmoji || '🖼️'}</span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-extrabold tracking-widest text-red-300 uppercase">
                    Ostatnie hasło (koniec czasu)
                  </div>
                  <div className="mt-0.5 text-xl sm:text-2xl font-black text-white leading-tight">
                    {lastShownCard.answer}
                  </div>
                  {lastShownCard.aliases && lastShownCard.aliases.length > 0 && (
                    <div className="mt-0.5 text-xs text-slate-300">
                      Też: {lastShownCard.aliases.join(', ')}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Remaining times comparison */}
            <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:gap-3">
              <div
                className={`rounded-2xl border p-2.5 sm:p-3 ${
                  state.winner === 'challenger'
                    ? 'border-cyan-400 bg-cyan-950/50'
                    : 'border-slate-800 bg-slate-800/50'
                }`}
              >
                <div className="text-xs font-bold text-cyan-300 truncate">
                  {players.challengerName}
                </div>
                <div className="mt-0.5 font-mono text-2xl font-black text-white">
                  {formatTime(state.timesMs.challenger)}
                </div>
                <div className="text-[11px] text-slate-400">
                  {challengerCorrect} odgadniętych
                </div>
              </div>

              <div
                className={`rounded-2xl border p-2.5 sm:p-3 ${
                  state.winner === 'challenged'
                    ? 'border-amber-400 bg-amber-950/50'
                    : 'border-slate-800 bg-slate-800/50'
                }`}
              >
                <div className="text-xs font-bold text-amber-300 truncate">
                  {players.challengedName}
                </div>
                <div className="mt-0.5 font-mono text-2xl font-black text-white">
                  {formatTime(state.timesMs.challenged)}
                </div>
                <div className="text-[11px] text-slate-400">
                  {challengedCorrect} odgadniętych • {totalPasses} pas/błąd
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-2.5 justify-center">
              <button
                type="button"
                onClick={() => onExit(true)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-6 py-3 text-sm sm:text-base font-extrabold text-slate-950 shadow-lg hover:bg-cyan-400 active:scale-[0.98]"
              >
                <Check className="h-5 w-5" />
                Kolejna kategoria (oznacz jako użytą)
              </button>
              <button
                type="button"
                onClick={onRematch}
                className="flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm sm:text-base font-bold text-white hover:bg-slate-700 active:scale-[0.98]"
              >
                <RotateCcw className="h-5 w-5" />
                Rewanż
              </button>
            </div>
          </div>

          {/* Review of cards shown during the duel */}
          <div className="mt-3.5 flex min-h-0 flex-1 flex-col rounded-3xl border border-slate-800 bg-slate-900/70 p-3.5 sm:p-4">
            <h3 className="mb-2.5 text-xs font-bold tracking-widest uppercase text-slate-400">
              Przegląd haseł z pojedynku ({state.history.length})
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 overflow-y-auto pr-1">
              {state.history.map((entry, idx) => (
                <div
                  key={`${entry.card.id}-${idx}`}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70"
                >
                  <div className="relative flex h-24 items-center justify-center bg-slate-900 p-1.5">
                    {entry.card.imageUrl ? (
                      <img
                        src={entry.card.imageUrl}
                        alt={entry.card.answer}
                        referrerPolicy="no-referrer"
                        className={`rounded object-contain ${
                          entry.card.imageUrl.startsWith('data:image/svg+xml') ||
                          entry.card.imageUrl.includes('cdn.simpleicons.org')
                            ? 'h-16 w-16'
                            : 'max-h-full max-w-full'
                        } ${category.lightSurface ? 'bg-white/95 p-1.5' : ''}`}
                      />
                    ) : (
                      <span className="text-4xl">{entry.card.fallbackEmoji || '❓'}</span>
                    )}
                    <span
                      className={`absolute top-1.5 right-1.5 rounded-md px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                        entry.outcome === 'correct'
                          ? 'bg-emerald-500/90 text-slate-950'
                          : entry.outcome === 'timeout'
                            ? 'bg-red-500/90 text-white'
                            : 'bg-orange-500/90 text-slate-950'
                      }`}
                    >
                      {entry.outcome === 'correct'
                        ? 'OK'
                        : entry.outcome === 'timeout'
                          ? 'CZAS'
                          : entry.outcome === 'pass'
                            ? 'PAS'
                            : 'BŁĄD'}
                    </span>
                  </div>
                  <div className="p-2 text-center">
                    <div className="truncate text-xs font-bold text-white">
                      {entry.card.answer}
                    </div>
                    <div className="truncate text-[10px] text-slate-400">
                      {entry.player === 'challenger'
                        ? players.challengerName
                        : players.challengedName}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="floor-grid-bg relative flex h-[100dvh] flex-col overflow-hidden">
      {/* Hidden pre-decode for next card */}
      {state.nextCard?.imageUrl && (
        <img
          src={state.nextCard.imageUrl}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none fixed h-0 w-0 opacity-0"
        />
      )}

      {/* Top Bar */}
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-950/75 px-3 py-2 sm:px-5 sm:py-2.5 backdrop-blur-md">
        <button
          type="button"
          onClick={requestExit}
          className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
          <span className="hidden sm:inline">Wyjdź</span>
        </button>

        <div className="flex min-w-0 items-center gap-2 text-center">
          <span className="text-lg sm:text-xl">{category.icon}</span>
          <div className="min-w-0">
            <div className="truncate text-sm sm:text-base font-extrabold tracking-wide text-white uppercase">
              {category.name}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleSound}
            title={settings.soundEnabled ? 'Wycisz dźwięk' : 'Włącz dźwięk'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            {settings.soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={actions.togglePause}
            disabled={state.phase === 'loading' || state.phase === 'countdown' || state.phase === 'verifying'}
            title="Pauza (Esc)"
            className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-2.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40"
          >
            {state.phase === 'paused' ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            <span className="hidden sm:inline">Pauza</span>
          </button>
        </div>
      </header>

      {/* Mobile Portrait Compact Timers Strip (< md) */}
      <div className="grid shrink-0 grid-cols-2 gap-2 px-3 pt-2.5 md:hidden">
        <PlayerClock
          side="challenger"
          name={players.challengerName}
          timeMs={state.timesMs.challenger}
          initialMs={challengerInitialMs}
          isActive={state.activePlayer === 'challenger'}
          phase={state.phase}
          compact
        />
        <PlayerClock
          side="challenged"
          name={players.challengedName}
          timeMs={state.timesMs.challenged}
          initialMs={challengedInitialMs}
          isActive={state.activePlayer === 'challenged'}
          phase={state.phase}
          compact
        />
      </div>

      {/* Main Stage (3-column on Fold unfolded / Tablet / Laptop, single center on phone) */}
      <main className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 items-stretch gap-3 sm:gap-5 px-3 py-2.5 sm:px-5 sm:py-4">
        {/* Left Clock (md+) */}
        <div className="hidden md:block md:w-48 lg:w-60 shrink-0">
          <PlayerClock
            side="challenger"
            name={players.challengerName}
            timeMs={state.timesMs.challenger}
            initialMs={challengerInitialMs}
            isActive={state.activePlayer === 'challenger'}
            phase={state.phase}
          />
        </div>

        {/* Center Image Card */}
        <div
          onContextMenu={(e) => {
            if (state.phase === 'playing') {
              e.preventDefault();
              actions.triggerPass();
            }
          }}
          className={`relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden rounded-3xl border-2 bg-slate-950/85 p-3 sm:p-5 transition-all duration-200 ${stageBorder}`}
        >
          {/* Active player banner inside card */}
          <div className="absolute top-2.5 left-3 right-3 z-10 flex items-center justify-between text-[11px] font-bold text-slate-400">
            <span
              className={`rounded-full px-2.5 py-0.5 ${
                state.activePlayer === 'challenger'
                  ? 'bg-cyan-500/20 text-cyan-300'
                  : 'bg-amber-500/20 text-amber-300'
              }`}
            >
              Kolej: {activeName}
            </span>
            <span className="rounded-full bg-slate-900/80 px-2.5 py-0.5 font-mono text-slate-400">
              {state.cardNumber} / {state.totalCards}
            </span>
          </div>

          {/* Picture */}
          {state.currentCard && (
            <div className="flex h-full w-full items-center justify-center px-3 pt-7 pb-3 sm:px-6 sm:pt-8 sm:pb-4">
              {!imgFailed && state.currentCard.imageUrl ? (
                <div
                  className={`relative flex max-h-full max-w-full items-center justify-center overflow-hidden rounded-2xl ${
                    category.lightSurface ? 'bg-white/95 p-4 sm:p-6 shadow-lg' : ''
                  }`}
                >
                  <img
                    key={state.currentCard.id}
                    src={state.currentCard.imageUrl}
                    alt="Zagadka obrazkowa"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className={`max-h-[60dvh] md:max-h-[68dvh] max-w-full rounded-2xl object-contain transition-all duration-150 select-none ${
                      state.currentCard.imageUrl.startsWith('data:image/svg+xml') ||
                      state.currentCard.imageUrl.includes('cdn.simpleicons.org')
                        ? 'h-44 w-44 sm:h-60 sm:w-60 md:h-72 md:w-72'
                        : ''
                    } ${state.phase === 'penalty' ? 'brightness-75 scale-[0.98]' : ''}`}
                  />
                  {/* Masthead censor bar for magazine/newspaper covers while guessing */}
                  {shouldMaskTop && (
                    <div className="pointer-events-none absolute top-0 left-0 right-0 flex h-[34%] items-center justify-center bg-slate-950/98 backdrop-blur-md border-b-2 border-cyan-500/50">
                      <span className="font-mono text-base sm:text-lg font-black tracking-[0.35em] text-cyan-300/90">
                        ? ? ?
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <span className="text-[8rem] sm:text-[11rem] leading-none select-none">
                    {state.currentCard.fallbackEmoji || '🖼️'}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Answer Reveal Overlay (during 'verifying' OR 'penalty') */}
          {(state.phase === 'verifying' || state.phase === 'penalty') && state.currentCard && (
            <div
              className={`animate-pop-in absolute inset-x-3 bottom-3 z-20 rounded-2xl border p-3.5 sm:p-5 text-center shadow-2xl backdrop-blur-md ${
                state.phase === 'penalty'
                  ? 'border-orange-400/70 bg-orange-950/92'
                  : 'border-indigo-400/70 bg-slate-900/94'
              }`}
            >
              <div
                className={`text-[11px] font-extrabold tracking-widest uppercase ${
                  state.phase === 'penalty' ? 'text-orange-300' : 'text-indigo-300'
                }`}
              >
                {state.phase === 'penalty'
                  ? `ZAMROŻENIE • KARA ${settings.penaltySec}s (CZAS DALEJ LECI!)`
                  : 'PRAWIDŁOWA ODPOWIEDŹ • ZEGAR ZATRZYMANY'}
              </div>
              <div className="mt-1 text-2xl sm:text-4xl font-black text-white tracking-tight">
                {state.currentCard.answer}
              </div>
              {state.currentCard.aliases && state.currentCard.aliases.length > 0 && (
                <div className="mt-1 text-xs sm:text-sm text-slate-300">
                  Akceptowane też:{' '}
                  <span className="font-semibold text-white">
                    {state.currentCard.aliases.join(', ')}
                  </span>
                </div>
              )}

              {state.phase === 'penalty' && (
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-orange-200">
                    <span>Nowy obrazek dla: {activeName}</span>
                    <span className="font-mono text-base font-black text-orange-300">
                      {penaltySecsDisplay}s
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-orange-950">
                    <div
                      className="h-full bg-gradient-to-r from-red-500 to-orange-400 transition-[width] duration-75"
                      style={{ width: `${penaltyProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Clock (md+) */}
        <div className="hidden md:block md:w-48 lg:w-60 shrink-0">
          <PlayerClock
            side="challenged"
            name={players.challengedName}
            timeMs={state.timesMs.challenged}
            initialMs={challengedInitialMs}
            isActive={state.activePlayer === 'challenged'}
            phase={state.phase}
          />
        </div>
      </main>

      {/* Bottom Thumb-Friendly Action Dock */}
      <footer className="shrink-0 border-t border-slate-800/80 bg-slate-950/90 px-3 py-3 sm:px-5 sm:py-4 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-3xl">
          {state.phase === 'playing' && (
            <div className="flex items-stretch gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={actions.revealAnswer}
                className="flex min-h-[64px] sm:min-h-[72px] flex-1 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 text-base sm:text-xl font-black text-white shadow-[0_0_24px_rgba(56,189,248,0.3)] hover:brightness-110 active:scale-[0.98]"
              >
                <Eye className="h-6 w-6 shrink-0" />
                <span>POKAŻ ODPOWIEDŹ</span>
                <kbd className="hidden md:inline-block rounded-lg bg-slate-950/40 px-2 py-0.5 font-mono text-xs font-bold text-cyan-100">
                  Spacja
                </kbd>
              </button>

              <button
                type="button"
                onClick={actions.triggerPass}
                className="flex min-h-[64px] sm:min-h-[72px] w-32 sm:w-44 flex-col items-center justify-center rounded-2xl border-2 border-orange-500/70 bg-orange-950/70 px-3 text-orange-100 hover:bg-orange-900/80 active:scale-[0.98]"
              >
                <div className="flex items-center gap-1.5 text-sm sm:text-base font-extrabold">
                  <SkipForward className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>PAS / SKIP</span>
                </div>
                <span className="text-[11px] font-semibold text-orange-300/90">
                  {settings.penaltySec > 0 ? `Kara -${settings.penaltySec}s` : 'Nowe hasło'}
                  <span className="hidden md:inline"> (P / ↓ / PPM)</span>
                </span>
              </button>
            </div>
          )}

          {state.phase === 'verifying' && (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={actions.markWrong}
                className="flex min-h-[68px] sm:min-h-[76px] flex-col items-center justify-center rounded-2xl border-2 border-red-500 bg-red-600/90 px-3 text-white shadow-[0_0_24px_rgba(239,68,68,0.35)] hover:bg-red-500 active:scale-[0.98]"
              >
                <div className="flex items-center gap-2 text-base sm:text-xl font-black">
                  <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span>NIEPOPRAWNA</span>
                </div>
                <span className="mt-0.5 text-[11px] sm:text-xs font-semibold text-red-100">
                  {settings.penaltySec > 0
                    ? `Zamrożenie -${settings.penaltySec}s • ten sam gracz`
                    : 'Nowe hasło • ten sam gracz'}
                  <span className="hidden md:inline"> (←)</span>
                </span>
              </button>

              <button
                type="button"
                onClick={actions.markCorrect}
                className="flex min-h-[68px] sm:min-h-[76px] flex-col items-center justify-center rounded-2xl border-2 border-emerald-400 bg-emerald-500 px-3 text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.4)] hover:bg-emerald-400 active:scale-[0.98]"
              >
                <div className="flex items-center gap-2 text-base sm:text-xl font-black">
                  <span>POPRAWNA</span>
                  <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="mt-0.5 text-[11px] sm:text-xs font-bold text-emerald-950/80">
                  Brak kary • zmiana gracza
                  <span className="hidden md:inline"> (→)</span>
                </span>
              </button>
            </div>
          )}

          {state.phase === 'penalty' && (
            <div className="flex min-h-[64px] sm:min-h-[72px] items-center justify-center gap-3 rounded-2xl border border-orange-500/50 bg-orange-950/50 px-4 text-center">
              <span className="text-sm sm:text-base font-extrabold tracking-wide text-orange-200 uppercase">
                🔒 Kara {settings.penaltySec}s — nowy obrazek dla {activeName} za {penaltySecsDisplay}s...
              </span>
            </div>
          )}

          {(state.phase === 'loading' || state.phase === 'countdown' || state.phase === 'paused') && (
            <div className="flex min-h-[64px] sm:min-h-[72px] items-center justify-center text-xs sm:text-sm font-medium text-slate-500">
              Spacja = Pokaż odpowiedź • ← Niepoprawna • → Poprawna • P / ↓ / PPM = PAS • Esc = Pauza
            </div>
          )}
        </div>
      </footer>

      {/* Loading Preloader Overlay */}
      {state.phase === 'loading' && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/92 p-6 text-center backdrop-blur-md">
          <div className="text-5xl mb-4">{category.icon}</div>
          <h2 className="text-2xl font-black text-white">{category.name}</h2>
          <p className="mt-1 text-sm text-slate-400">
            Ładowanie obrazków do pamięci (0 ms opóźnienia w grze)...
          </p>
          <div className="mt-5 h-3 w-64 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-[width] duration-150"
              style={{
                width: `${
                  state.loadProgress.total > 0
                    ? (state.loadProgress.loaded / state.loadProgress.total) * 100
                    : 0
                }%`,
              }}
            />
          </div>
          <div className="mt-2 font-mono text-xs text-slate-400">
            {state.loadProgress.loaded} / {state.loadProgress.total}
          </div>
        </div>
      )}

      {/* Countdown Overlay (3 -> 2 -> 1 -> START!) */}
      {state.phase === 'countdown' && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/88 p-6 text-center backdrop-blur-md">
          <div className="rounded-full bg-cyan-500/20 px-4 py-1 text-xs font-extrabold tracking-widest text-cyan-300 uppercase ring-1 ring-cyan-400/40">
            Zaczyna Wyzywający: {players.challengerName}
          </div>
          <div
            key={state.countdownValue}
            className="animate-pop-in mt-6 font-mono text-8xl sm:text-9xl font-black text-white drop-shadow-[0_0_40px_rgba(56,189,248,0.7)]"
          >
            {state.countdownValue > 0 ? state.countdownValue : 'START!'}
          </div>
          <div className="mt-4 text-base font-bold text-slate-300">
            {category.icon} {category.name}
          </div>
        </div>
      )}

      {/* Pause Overlay */}
      {state.phase === 'paused' && !confirmExitOpen && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/88 p-4 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-3xl border border-slate-700 bg-slate-900 p-6 text-center shadow-2xl">
            <h2 className="text-2xl font-black text-white">Pauza</h2>
            <p className="mt-1 text-sm text-slate-400">Zegary zostały zatrzymane</p>

            {state.pauseRevealAnswer && state.currentCard && (
              <div className="mt-4 rounded-2xl border border-indigo-500/40 bg-indigo-950/40 p-3">
                <div className="text-[10px] font-bold tracking-widest text-indigo-300 uppercase">
                  Aktualne hasło
                </div>
                <div className="mt-1 text-lg font-extrabold text-white">
                  {state.currentCard.answer}
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={actions.togglePause}
                className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-500 py-3.5 text-base font-black text-slate-950 hover:bg-cyan-400"
              >
                <Play className="h-5 w-5" />
                Wznów pojedynek
              </button>
              <button
                type="button"
                onClick={actions.togglePauseReveal}
                className="flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800 py-3 text-sm font-bold text-slate-200 hover:bg-slate-700"
              >
                <Eye className="h-4 w-4" />
                {state.pauseRevealAnswer ? 'Ukryj hasło' : 'Podejrzyj aktualne hasło'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmExitOpen(true)}
                className="rounded-2xl border border-red-500/30 bg-red-950/40 py-3 text-sm font-bold text-red-300 hover:bg-red-900/50"
              >
                Zakończ i wróć do kategorii
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Exit Modal */}
      {confirmExitOpen && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-3xl border border-red-500/40 bg-slate-900 p-6 text-center shadow-2xl">
            <h2 className="text-xl font-black text-white">Przerwać pojedynek?</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Obecny postęp tej rundy zostanie utracony.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setConfirmExitOpen(false);
                  if (state.phase === 'paused') actions.togglePause();
                }}
                className="rounded-2xl border border-slate-700 bg-slate-800 py-3 text-sm font-bold text-white hover:bg-slate-700"
              >
                Zostań w grze
              </button>
              <button
                type="button"
                onClick={() => onExit(false)}
                className="rounded-2xl bg-red-600 py-3 text-sm font-black text-white hover:bg-red-500"
              >
                Tak, wyjdź
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
