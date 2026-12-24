import { CardItem } from '../types/game';

export function shuffleCards<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadSingleImage(url: string, timeoutMs: number): Promise<boolean> {
  return new Promise((resolve) => {
    if (!url || url.startsWith('data:')) {
      resolve(true);
      return;
    }
    let done = false;
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';

    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      resolve(ok);
    };

    const timer = window.setTimeout(() => finish(false), timeoutMs);
    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    img.src = url;
  });
}

async function preloadBatchWithConcurrency(
  cards: CardItem[],
  concurrency: number,
  timeoutMs: number,
  onEach?: (card: CardItem, ok: boolean) => void,
  isCancelled?: () => boolean
): Promise<Set<string>> {
  const okSet = new Set<string>();
  let cursor = 0;

  const worker = async () => {
    while (cursor < cards.length) {
      if (isCancelled?.()) return;
      const idx = cursor++;
      const card = cards[idx];
      const ok = await loadSingleImage(card.imageUrl, timeoutMs);
      if (ok) okSet.add(card.id);
      onEach?.(card, ok);
    }
  };

  const workers = Array.from({ length: Math.min(concurrency, cards.length) }, () => worker());
  await Promise.all(workers);
  return okSet;
}

export interface PreloadResult {
  readyCards: CardItem[];
  failedCount: number;
}

/**
 * Fast startup preloader:
 * Loads the first `initialCount` cards (max 4 concurrent requests to be CDN-friendly),
 * resolves immediately so the duel starts in <1s, and continues warming up the rest
 * of the deck silently in the background.
 */
export async function preloadCategoryImages(
  cards: CardItem[],
  onProgress: (loaded: number, total: number) => void,
  options?: { initialCount?: number; concurrency?: number; timeoutMs?: number; isCancelled?: () => boolean }
): Promise<PreloadResult> {
  const initialCount = Math.min(options?.initialCount ?? 8, cards.length);
  const concurrency = options?.concurrency ?? 4;
  const timeoutMs = options?.timeoutMs ?? 5500;
  const isCancelled = options?.isCancelled;

  if (cards.length === 0) {
    return { readyCards: [], failedCount: 0 };
  }

  const head = cards.slice(0, initialCount);
  const tail = cards.slice(initialCount);

  let settled = 0;
  let failed = 0;
  onProgress(0, head.length);

  const okHead = await preloadBatchWithConcurrency(
    head,
    concurrency,
    timeoutMs,
    (_card, ok) => {
      settled += 1;
      if (!ok) failed += 1;
      if (!isCancelled?.()) onProgress(settled, head.length);
    },
    isCancelled
  );

  // Put verified loaded head cards first, followed by tail (which warms in background)
  const verifiedHead = head.filter((c) => okHead.has(c.id) || Boolean(c.fallbackEmoji));
  const readyCards = [...verifiedHead, ...tail];

  // Warm up remaining cards silently in the background (2 concurrent)
  if (tail.length > 0 && !isCancelled?.()) {
    void preloadBatchWithConcurrency(tail, 2, timeoutMs, undefined, isCancelled);
  }

  return {
    readyCards: readyCards.length > 0 ? readyCards : cards,
    failedCount: failed,
  };
}

export function formatTime(ms: number): string {
  const clamped = Math.max(0, ms);
  const totalSeconds = Math.ceil(clamped / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins > 0) {
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  return `0:${secs.toString().padStart(2, '0')}`;
}

export function formatPreciseTime(ms: number): string {
  const clamped = Math.max(0, ms);
  const secs = Math.floor(clamped / 1000);
  const tenths = Math.floor((clamped % 1000) / 100);
  if (clamped < 10000 && clamped > 0) {
    return `${secs}.${tenths}`;
  }
  return `${secs}`;
}
