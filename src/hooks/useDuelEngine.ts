import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CardItem,
  Category,
  DuelHistoryEntry,
  DuelPhase,
  GameSettings,
  PlayerSide,
} from '../types/game';
import { soundEngine } from '../utils/audio';
import { preloadCategoryImages, shuffleCards } from '../utils/preload';

export type FinishReason = 'timeout' | 'deck_exhausted' | null;
export type DuelWinner = PlayerSide | 'draw' | null;

export interface DuelState {
  phase: DuelPhase;
  countdownValue: number; // 3, 2, 1, 0 (START)
  loadProgress: { loaded: number; total: number };
  activePlayer: PlayerSide;
  timesMs: { challenger: number; challenged: number };
  penaltyRemainingMs: number;
  currentCard: CardItem | null;
  nextCard: CardItem | null;
  cardNumber: number;
  totalCards: number;
  winner: DuelWinner;
  finishReason: FinishReason;
  history: DuelHistoryEntry[];
  feedbackFlash: 'correct' | 'penalty' | null;
  pauseRevealAnswer: boolean;
}

export function useDuelEngine(
  category: Category,
  settings: GameSettings,
  onFinished?: () => void
) {
  const initialChallengerMs = (settings.initialTimeSec + settings.challengerBoostSec) * 1000;
  const initialChallengedMs = (settings.initialTimeSec + settings.challengedBoostSec) * 1000;

  const [deck, setDeck] = useState<CardItem[]>([]);
  const [cardIndex, setCardIndex] = useState(0);
  const [phase, setPhase] = useState<DuelPhase>('loading');
  const [countdownValue, setCountdownValue] = useState(3);
  const [loadProgress, setLoadProgress] = useState({ loaded: 0, total: category.cards.length });
  const [activePlayer, setActivePlayer] = useState<PlayerSide>('challenger');
  const [timesMs, setTimesMs] = useState({
    challenger: initialChallengerMs,
    challenged: initialChallengedMs,
  });
  const [penaltyRemainingMs, setPenaltyRemainingMs] = useState(0);
  const [winner, setWinner] = useState<DuelWinner>(null);
  const [finishReason, setFinishReason] = useState<FinishReason>(null);
  const [history, setHistory] = useState<DuelHistoryEntry[]>([]);
  const [feedbackFlash, setFeedbackFlash] = useState<'correct' | 'penalty' | null>(null);
  const [pauseRevealAnswer, setPauseRevealAnswer] = useState(false);

  // Authoritative refs for RAF timer loop
  const phaseRef = useRef<DuelPhase>('loading');
  const pausedFromRef = useRef<'playing' | 'penalty'>('playing');
  const activePlayerRef = useRef<PlayerSide>('challenger');
  const timesRef = useRef({ challenger: initialChallengerMs, challenged: initialChallengedMs });
  const penaltyRef = useRef(0);
  const deckRef = useRef<CardItem[]>([]);
  const cardIndexRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);
  const lastUrgentSecRef = useRef<number | null>(null);
  const lastPenaltySecRef = useRef<number | null>(null);
  const finishedCallbackRef = useRef(onFinished);
  const flashTimeoutRef = useRef<number | null>(null);

  finishedCallbackRef.current = onFinished;

  const setPhaseSynced = useCallback((next: DuelPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const triggerFlash = useCallback((type: 'correct' | 'penalty') => {
    if (flashTimeoutRef.current) window.clearTimeout(flashTimeoutRef.current);
    setFeedbackFlash(type);
    flashTimeoutRef.current = window.setTimeout(() => {
      setFeedbackFlash(null);
    }, 360);
  }, []);

  const finishByDeckExhausted = useCallback(() => {
    const { challenger, challenged } = timesRef.current;
    let winSide: DuelWinner = 'draw';
    if (challenger > challenged) winSide = 'challenger';
    else if (challenged > challenger) winSide = 'challenged';

    setWinner(winSide);
    setFinishReason('deck_exhausted');
    soundEngine.playBuzzer();
    setPhaseSynced('finished');
    finishedCallbackRef.current?.();
  }, [setPhaseSynced]);

  /**
   * Advances to the next card. Returns false if all cards in the category
   * have been used and the duel has ended (winner = player with more time left).
   */
  const advanceCard = useCallback((): boolean => {
    const currentDeck = deckRef.current;
    if (currentDeck.length === 0) {
      finishByDeckExhausted();
      return false;
    }
    const nextIdx = cardIndexRef.current + 1;
    if (nextIdx >= currentDeck.length) {
      finishByDeckExhausted();
      return false;
    }
    cardIndexRef.current = nextIdx;
    setCardIndex(nextIdx);
    return true;
  }, [finishByDeckExhausted]);

  // Preload images on mount (never re-run on soundEnabled toggle!)
  useEffect(() => {
    let cancelled = false;

    // Runtime deduplication by imageUrl and answer as a safety net
    const seenUrls = new Set<string>();
    const seenAnswers = new Set<string>();
    const uniqueCards = category.cards.filter((card) => {
      const urlKey = card.imageUrl.split('?')[0].toLowerCase();
      const ansKey = card.answer.trim().toLowerCase();
      if (seenUrls.has(urlKey) || seenAnswers.has(ansKey)) return false;
      seenUrls.add(urlKey);
      seenAnswers.add(ansKey);
      return true;
    });

    const shuffled = shuffleCards(uniqueCards);
    const initialBatchSize = Math.min(8, shuffled.length);
    setLoadProgress({ loaded: 0, total: initialBatchSize });

    preloadCategoryImages(
      shuffled,
      (loaded, total) => {
        if (!cancelled) {
          setLoadProgress({ loaded, total });
        }
      },
      { initialCount: initialBatchSize, isCancelled: () => cancelled }
    ).then(({ readyCards }) => {
      if (cancelled) return;
      const finalDeck = readyCards.length > 0 ? readyCards : shuffled;
      deckRef.current = finalDeck;
      cardIndexRef.current = 0;
      setDeck(finalDeck);
      setCardIndex(0);
      setCountdownValue(3);
      setPhaseSynced('countdown');
    });

    return () => {
      cancelled = true;
    };
  }, [category, setPhaseSynced]);

  // Countdown sequence: 3 -> 2 -> 1 -> START -> playing
  useEffect(() => {
    if (phase !== 'countdown') return;

    soundEngine.playCountdown(false);
    let step = 3;
    setCountdownValue(3);

    const interval = window.setInterval(() => {
      step -= 1;
      if (step > 0) {
        setCountdownValue(step);
        soundEngine.playCountdown(false);
      } else if (step === 0) {
        setCountdownValue(0);
        soundEngine.playCountdown(true);
      } else {
        window.clearInterval(interval);
        lastTickRef.current = performance.now();
        lastUrgentSecRef.current = null;
        setPhaseSynced('playing');
      }
    }, 780);

    return () => window.clearInterval(interval);
  }, [phase, setPhaseSynced]);

  // Main high-precision RAF timer loop (runs during 'playing' and 'penalty')
  useEffect(() => {
    if (phase !== 'playing' && phase !== 'penalty') {
      lastTickRef.current = null;
      return;
    }

    let rafId = 0;
    lastTickRef.current = performance.now();

    const tick = (now: number) => {
      const currentPhase = phaseRef.current;
      if (currentPhase !== 'playing' && currentPhase !== 'penalty') return;

      const prev = lastTickRef.current ?? now;
      const delta = Math.min(now - prev, 200);
      lastTickRef.current = now;

      const side = activePlayerRef.current;
      const nextTime = Math.max(0, timesRef.current[side] - delta);
      timesRef.current = { ...timesRef.current, [side]: nextTime };
      setTimesMs({ ...timesRef.current });

      // Urgent tick sound below 10s
      const wholeSec = Math.ceil(nextTime / 1000);
      if (nextTime > 0 && wholeSec <= 10 && lastUrgentSecRef.current !== wholeSec) {
        lastUrgentSecRef.current = wholeSec;
        if (currentPhase === 'playing') {
          soundEngine.playUrgentTick();
        }
      }

      // Check timeout (including during 3s penalty!)
      if (nextTime <= 0) {
        const currentCard = deckRef.current[cardIndexRef.current];
        if (currentCard) {
          setHistory((h) => [...h, { card: currentCard, player: side, outcome: 'timeout' }]);
        }
        const winSide: PlayerSide = side === 'challenger' ? 'challenged' : 'challenger';
        setWinner(winSide);
        setFinishReason('timeout');
        soundEngine.playBuzzer();
        setPhaseSynced('finished');
        finishedCallbackRef.current?.();
        return;
      }

      // Handle 3-second penalty freeze countdown
      if (currentPhase === 'penalty') {
        const nextPenalty = Math.max(0, penaltyRef.current - delta);
        penaltyRef.current = nextPenalty;
        setPenaltyRemainingMs(nextPenalty);

        const pSec = Math.ceil(nextPenalty / 1000);
        if (nextPenalty > 0 && lastPenaltySecRef.current !== pSec) {
          lastPenaltySecRef.current = pSec;
          soundEngine.playPenaltyTick();
        }

        if (nextPenalty <= 0) {
          lastPenaltySecRef.current = null;
          if (!advanceCard()) return;
          setPhaseSynced('playing');
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, advanceCard, setPhaseSynced]);

  const revealAnswer = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    soundEngine.unlock();
    soundEngine.playReveal();
    setPhaseSynced('verifying');
  }, [setPhaseSynced]);

  const startPenaltyOrNext = useCallback(
    (outcome: 'wrong' | 'pass') => {
      const currentCard = deckRef.current[cardIndexRef.current];
      const side = activePlayerRef.current;
      if (currentCard) {
        setHistory((h) => [...h, { card: currentCard, player: side, outcome }]);
      }

      soundEngine.unlock();
      soundEngine.playPenalty();
      triggerFlash('penalty');

      if (settings.penaltySec > 0) {
        const ms = settings.penaltySec * 1000;
        penaltyRef.current = ms;
        setPenaltyRemainingMs(ms);
        lastPenaltySecRef.current = settings.penaltySec;
        lastTickRef.current = performance.now();
        setPhaseSynced('penalty');
      } else {
        if (!advanceCard()) return;
        lastTickRef.current = performance.now();
        setPhaseSynced('playing');
      }
    },
    [settings.penaltySec, advanceCard, setPhaseSynced, triggerFlash]
  );

  const markCorrect = useCallback(() => {
    if (phaseRef.current !== 'verifying') return;
    const currentCard = deckRef.current[cardIndexRef.current];
    const side = activePlayerRef.current;
    if (currentCard) {
      setHistory((h) => [...h, { card: currentCard, player: side, outcome: 'correct' }]);
    }

    soundEngine.unlock();
    soundEngine.playCorrect();
    triggerFlash('correct');

    if (!advanceCard()) return;

    const nextPlayer: PlayerSide = side === 'challenger' ? 'challenged' : 'challenger';
    activePlayerRef.current = nextPlayer;
    setActivePlayer(nextPlayer);
    lastUrgentSecRef.current = null;

    lastTickRef.current = performance.now();
    setPhaseSynced('playing');
  }, [advanceCard, setPhaseSynced, triggerFlash]);

  const markWrong = useCallback(() => {
    if (phaseRef.current !== 'verifying') return;
    startPenaltyOrNext('wrong');
  }, [startPenaltyOrNext]);

  const triggerPass = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    startPenaltyOrNext('pass');
  }, [startPenaltyOrNext]);

  const togglePause = useCallback(() => {
    const curr = phaseRef.current;
    if (curr === 'playing' || curr === 'penalty') {
      pausedFromRef.current = curr;
      setPauseRevealAnswer(false);
      setPhaseSynced('paused');
    } else if (curr === 'paused') {
      setPauseRevealAnswer(false);
      lastTickRef.current = performance.now();
      setPhaseSynced(pausedFromRef.current);
    }
  }, [setPhaseSynced]);

  const togglePauseReveal = useCallback(() => {
    setPauseRevealAnswer((prev) => !prev);
  }, []);

  const currentCard = deck[cardIndex] ?? null;
  const nextCard = cardIndex + 1 < deck.length ? deck[cardIndex + 1] : null;

  const state: DuelState = {
    phase,
    countdownValue,
    loadProgress,
    activePlayer,
    timesMs,
    penaltyRemainingMs,
    currentCard,
    nextCard,
    cardNumber: cardIndex + 1,
    totalCards: deck.length,
    winner,
    finishReason,
    history,
    feedbackFlash,
    pauseRevealAnswer,
  };

  return {
    state,
    actions: {
      revealAnswer,
      markCorrect,
      markWrong,
      triggerPass,
      togglePause,
      togglePauseReveal,
    },
  };
}
