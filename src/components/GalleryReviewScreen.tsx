import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Flag,
  Search,
  Trash2,
} from 'lucide-react';
import { Category } from '../types/game';

export interface FlaggedCardNote {
  categoryId: string;
  categoryName: string;
  cardId: string;
  answer: string;
  note: string;
}

const FLAGS_STORAGE_KEY = 'thefloor_flagged_cards_v1';

function loadFlags(): Record<string, FlaggedCardNote> {
  try {
    const raw = localStorage.getItem(FLAGS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveFlags(flags: Record<string, FlaggedCardNote>) {
  try {
    localStorage.setItem(FLAGS_STORAGE_KEY, JSON.stringify(flags));
  } catch {
    // ignore
  }
}

interface GalleryReviewScreenProps {
  categories: Category[];
  onClose: () => void;
}

export function GalleryReviewScreen({ categories, onClose }: GalleryReviewScreenProps) {
  const [selectedCatId, setSelectedCatId] = useState<string>(categories[0]?.id ?? '');
  const [catQuery, setCatQuery] = useState('');
  const [cardQuery, setCardQuery] = useState('');
  const [showOnlyFlagged, setShowOnlyFlagged] = useState(false);
  const [flags, setFlags] = useState<Record<string, FlaggedCardNote>>(() => loadFlags());
  const [copied, setCopied] = useState(false);

  const flaggedList = useMemo(() => Object.values(flags), [flags]);

  const filteredCategories = useMemo(() => {
    const q = catQuery.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.group || '').toLowerCase().includes(q)
    );
  }, [categories, catQuery]);

  const currentIndex = useMemo(
    () => categories.findIndex((c) => c.id === selectedCatId),
    [categories, selectedCatId]
  );

  const currentCategory = categories[currentIndex] ?? categories[0] ?? null;

  const flaggedByCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const f of flaggedList) {
      map.set(f.categoryId, (map.get(f.categoryId) || 0) + 1);
    }
    return map;
  }, [flaggedList]);

  const visibleEntries = useMemo(() => {
    const q = cardQuery.trim().toLowerCase();

    if (showOnlyFlagged) {
      const result: { category: Category; card: Category['cards'][number] }[] = [];
      for (const cat of categories) {
        for (const card of cat.cards) {
          if (!flags[card.id]) continue;
          if (
            q &&
            !card.answer.toLowerCase().includes(q) &&
            !cat.name.toLowerCase().includes(q)
          ) {
            continue;
          }
          result.push({ category: cat, card });
        }
      }
      return result;
    }

    if (!currentCategory) return [];
    return currentCategory.cards
      .filter((card) => !q || card.answer.toLowerCase().includes(q))
      .map((card) => ({ category: currentCategory, card }));
  }, [categories, currentCategory, cardQuery, showOnlyFlagged, flags]);

  const toggleFlag = (cat: Category, cardId: string, answer: string) => {
    setFlags((prev) => {
      const next = { ...prev };
      if (next[cardId]) {
        delete next[cardId];
      } else {
        next[cardId] = {
          categoryId: cat.id,
          categoryName: cat.name,
          cardId,
          answer,
          note: '',
        };
      }
      saveFlags(next);
      return next;
    });
  };

  const updateNote = (cardId: string, note: string) => {
    setFlags((prev) => {
      const existing = prev[cardId];
      if (!existing) return prev;
      const next = { ...prev, [cardId]: { ...existing, note } };
      saveFlags(next);
      return next;
    });
  };

  const clearAllFlags = () => {
    if (flaggedList.length === 0) return;
    if (!window.confirm(`Wyczyścić wszystkie ${flaggedList.length} zgłoszeń?`)) return;
    setFlags({});
    saveFlags({});
    setShowOnlyFlagged(false);
  };

  const copyReport = async () => {
    if (flaggedList.length === 0) return;
    const grouped = new Map<string, FlaggedCardNote[]>();
    for (const item of flaggedList) {
      const list = grouped.get(item.categoryName) ?? [];
      list.push(item);
      grouped.set(item.categoryName, list);
    }

    const lines: string[] = [];
    for (const [catName, items] of grouped.entries()) {
      lines.push(`### ${catName}`);
      for (const it of items) {
        const suffix = it.note.trim() ? ` — ${it.note.trim()}` : ' — do wymiany';
        lines.push(`- ${it.answer}${suffix}`);
      }
    }
    const text = lines.join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Skopiuj listę zgłoszeń:', text);
    }
  };

  const goPrev = () => {
    if (categories.length === 0) return;
    const prevIdx = (currentIndex - 1 + categories.length) % categories.length;
    setSelectedCatId(categories[prevIdx].id);
    setShowOnlyFlagged(false);
  };

  const goNext = () => {
    if (categories.length === 0) return;
    const nextIdx = (currentIndex + 1) % categories.length;
    setSelectedCatId(categories[nextIdx].id);
    setShowOnlyFlagged(false);
  };

  return (
    <div className="floor-grid-bg min-h-[100dvh] pb-12">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/90 px-3.5 py-3 sm:px-6 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 text-xs sm:text-sm font-bold text-slate-200 hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Wróć</span>
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-base sm:text-xl font-black text-white">
                Przegląd i weryfikacja obrazków
              </h1>
              <p className="hidden sm:block text-xs text-slate-400">
                Kliknij dowolny obrazek, aby oznaczyć go do poprawy, a potem skopiuj całą listę.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowOnlyFlagged((v) => !v)}
              className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs sm:text-sm font-extrabold transition ${
                showOnlyFlagged
                  ? 'bg-red-500 text-white shadow'
                  : 'border border-red-500/40 bg-red-950/40 text-red-200 hover:bg-red-900/50'
              }`}
            >
              <Flag className="h-4 w-4" />
              <span>Zgłoszone ({flaggedList.length})</span>
            </button>

            <button
              type="button"
              disabled={flaggedList.length === 0}
              onClick={copyReport}
              className="flex h-10 items-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 text-xs sm:text-sm font-black text-slate-950 shadow hover:bg-cyan-400 disabled:opacity-40 active:scale-[0.98]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Skopiowano!' : 'Kopiuj listę'}</span>
            </button>

            {flaggedList.length > 0 && (
              <button
                type="button"
                onClick={clearAllFlags}
                title="Wyczyść wszystkie zgłoszenia"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-400 hover:bg-red-950 hover:text-red-300"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-3.5 pt-4 sm:px-6">
        {/* Category Selector & Navigation */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-3.5 sm:p-4 backdrop-blur-md">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-[1fr_auto_1fr] md:items-center">
            {/* Category Dropdown + Prev/Next */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                title="Poprzednia kategoria"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <select
                value={selectedCatId}
                onChange={(e) => {
                  setSelectedCatId(e.target.value);
                  setShowOnlyFlagged(false);
                }}
                className="h-10 min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 text-sm font-bold text-white outline-none focus:border-cyan-400"
              >
                {filteredCategories.map((c) => {
                  const flagCount = flaggedByCategory.get(c.id) || 0;
                  return (
                    <option key={c.id} value={c.id}>
                      {c.icon} {c.name} ({c.cards.length})
                      {flagCount > 0 ? ` [🚩 ${flagCount}]` : ''}
                    </option>
                  );
                })}
              </select>

              <button
                type="button"
                onClick={goNext}
                title="Następna kategoria"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="hidden md:block text-xs font-mono text-slate-500">
              {currentIndex + 1} / {categories.length}
            </div>

            {/* Search cards or filter category dropdown */}
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={catQuery}
                  onChange={(e) => setCatQuery(e.target.value)}
                  placeholder="Filtruj kategorie..."
                  className="h-10 w-full rounded-xl border border-slate-700 bg-slate-950 pr-3 pl-9 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400"
                />
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={cardQuery}
                  onChange={(e) => setCardQuery(e.target.value)}
                  placeholder="Szukaj hasła..."
                  className="h-10 w-full rounded-xl border border-slate-700 bg-slate-950 pr-3 pl-9 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>

          {/* Quick Category Pills Row */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
            {filteredCategories.map((c) => {
              const active = !showOnlyFlagged && c.id === currentCategory?.id;
              const fCount = flaggedByCategory.get(c.id) || 0;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedCatId(c.id);
                    setShowOnlyFlagged(false);
                  }}
                  className={`shrink-0 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-slate-800 bg-slate-950/70 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {c.icon} {c.name}
                  {fCount > 0 && (
                    <span className="ml-1 rounded bg-red-500 px-1 text-[10px] text-white">
                      {fCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Section Header */}
        <div className="mt-4 flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-black text-white">
            {showOnlyFlagged
              ? `Wszystkie zgłoszone obrazki (${visibleEntries.length})`
              : currentCategory
                ? `${currentCategory.icon} ${currentCategory.name} (${visibleEntries.length} obrazków)`
                : 'Brak kategorii'}
          </h2>
          {!showOnlyFlagged && currentCategory?.maskTop && (
            <span className="rounded-lg bg-cyan-500/20 px-2.5 py-1 text-[11px] font-bold text-cyan-300">
              W grze górne 34% okładki jest zasłonięte (? ? ?)
            </span>
          )}
        </div>

        {/* Cards Grid */}
        {visibleEntries.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-slate-800 p-10 text-center text-sm text-slate-400">
            {showOnlyFlagged
              ? 'Nie zgłoszono jeszcze żadnych obrazków. Kliknij obrazek w dowolnej kategorii, aby dodać go do listy.'
              : 'Brak obrazków pasujących do filtra.'}
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {visibleEntries.map(({ category, card }) => {
              const flagEntry = flags[card.id];
              const isFlagged = Boolean(flagEntry);
              const isSvg =
                card.imageUrl.startsWith('data:image/svg+xml') ||
                card.imageUrl.includes('cdn.simpleicons.org');

              return (
                <div
                  key={card.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border-2 transition-all ${
                    isFlagged
                      ? 'border-red-500 bg-red-950/35 shadow-[0_0_20px_rgba(239,68,68,0.28)]'
                      : 'border-slate-800 bg-slate-900/80 hover:border-slate-600'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFlag(category, card.id, card.answer)}
                    className="group relative flex h-40 sm:h-44 w-full items-center justify-center bg-slate-950/90 p-2 focus:outline-none"
                  >
                    <img
                      src={card.imageUrl}
                      alt={card.answer}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`rounded-lg object-contain transition-transform group-hover:scale-[1.03] ${
                        isSvg ? 'h-24 w-24' : 'max-h-full max-w-full'
                      } ${category.lightSurface ? 'bg-white/95 p-2' : ''}`}
                    />
                    <span
                      className={`absolute top-2 right-2 flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-black uppercase transition ${
                        isFlagged
                          ? 'bg-red-500 text-white'
                          : 'bg-slate-900/85 text-slate-400 opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      <Flag className="h-3 w-3" />
                      {isFlagged ? 'Zgłoszony' : 'Zgłoś'}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-2.5">
                    <div>
                      {showOnlyFlagged && (
                        <div className="truncate text-[10px] font-bold uppercase text-cyan-400">
                          {category.name}
                        </div>
                      )}
                      <div className="text-sm font-extrabold leading-tight text-white">
                        {card.answer}
                      </div>
                      {card.aliases && card.aliases.length > 0 && (
                        <div className="mt-0.5 truncate text-[11px] text-slate-400">
                          {card.aliases.join(', ')}
                        </div>
                      )}
                    </div>

                    {isFlagged && (
                      <input
                        type="text"
                        value={flagEntry.note}
                        onChange={(e) => updateNote(card.id, e.target.value)}
                        placeholder="Uwaga (np. zły obiekt, napis)..."
                        className="mt-2 w-full rounded-lg border border-red-500/40 bg-slate-950 px-2 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-red-400"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
