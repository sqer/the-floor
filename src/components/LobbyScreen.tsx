import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  CheckCircle2,
  Clock,
  Dices,
  Download,
  LayoutGrid,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { Category, GameSettings, PlayerConfig } from '../types/game';
import { usePwaInstall } from '../hooks/usePwaInstall';

interface LobbyScreenProps {
  categories: Category[];
  loadingCatalog?: boolean;
  boardCategoryIds: string[];
  usedCategoryIds: string[];
  players: PlayerConfig;
  settings: GameSettings;
  onChangePlayers: (next: PlayerConfig) => void;
  onChangeSettings: (next: GameSettings) => void;
  onSelectCategory: (cat: Category) => void;
  onResetUsed: () => void;
  onToggleUsed: (id: string) => void;
  onToggleBoardCategory: (id: string) => void;
  onOpenBoardSetup: () => void;
  onOpenNewCategory: () => void;
  onEditCategory: (cat: Category) => void;
  onDeleteCategory: (id: string) => void;
}

export function LobbyScreen({
  categories,
  loadingCatalog = false,
  boardCategoryIds,
  usedCategoryIds,
  players,
  settings,
  onChangePlayers,
  onChangeSettings,
  onSelectCategory,
  onResetUsed,
  onToggleUsed,
  onToggleBoardCategory,
  onOpenBoardSetup,
  onOpenNewCategory,
  onEditCategory,
  onDeleteCategory,
}: LobbyScreenProps) {
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'board' | 'all'>(() =>
    boardCategoryIds.length > 0 ? 'board' : 'all'
  );
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');
  const [hideUsed, setHideUsed] = useState(false);
  const { canInstall, triggerInstall } = usePwaInstall();

  const boardSet = useMemo(() => new Set(boardCategoryIds), [boardCategoryIds]);
  const usedSet = useMemo(() => new Set(usedCategoryIds), [usedCategoryIds]);

  // Switch automatically when board selection transitions between empty and non-empty
  useEffect(() => {
    if (boardCategoryIds.length > 0) {
      setViewMode('board');
    } else {
      setViewMode('all');
    }
  }, [boardCategoryIds.length]);

  const baseList = useMemo(() => {
    if (viewMode === 'board' && boardCategoryIds.length > 0) {
      return categories.filter((c) => boardSet.has(c.id));
    }
    return categories;
  }, [categories, viewMode, boardCategoryIds.length, boardSet]);

  const groups = useMemo(() => {
    const counts = new Map<string, number>();
    let customCount = 0;
    for (const cat of baseList) {
      if (cat.isCustom) {
        customCount += 1;
      } else {
        const g = cat.group || 'Inne';
        counts.set(g, (counts.get(g) || 0) + 1);
      }
    }
    const ordered = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    return { ordered, customCount };
  }, [baseList]);

  const totalCardsCount = useMemo(
    () => categories.reduce((sum, c) => sum + c.cards.length, 0),
    [categories]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return baseList.filter((cat) => {
      if (hideUsed && usedSet.has(cat.id)) return false;
      if (selectedGroup === 'CUSTOM' && !cat.isCustom) return false;
      if (selectedGroup !== 'ALL' && selectedGroup !== 'CUSTOM') {
        if (cat.isCustom || (cat.group || 'Inne') !== selectedGroup) return false;
      }
      if (!q) return true;
      return (
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        (cat.group || '').toLowerCase().includes(q)
      );
    });
  }, [baseList, hideUsed, selectedGroup, query, usedSet]);

  const remainingOnBoard = useMemo(() => {
    if (boardCategoryIds.length === 0) return 0;
    return boardCategoryIds.filter((id) => !usedSet.has(id)).length;
  }, [boardCategoryIds, usedSet]);

  const swapPlayers = () => {
    onChangePlayers({
      challengerName: players.challengedName,
      challengedName: players.challengerName,
    });
    onChangeSettings({
      ...settings,
      challengerBoostSec: settings.challengedBoostSec,
      challengedBoostSec: settings.challengerBoostSec,
    });
  };

  const pickRandomCategory = () => {
    const pool = filtered.filter((c) => !usedSet.has(c.id));
    const list = pool.length > 0 ? pool : filtered.length > 0 ? filtered : baseList;
    if (list.length === 0) return;
    const chosen = list[Math.floor(Math.random() * list.length)];
    onSelectCategory(chosen);
  };

  return (
    <div className="floor-grid-bg min-h-[100dvh] pb-12">
      <div className="mx-auto max-w-6xl px-3.5 pt-4 sm:px-6 sm:pt-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 text-lg font-black text-slate-950 shadow-lg">
                TF
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                THE <span className="text-cyan-400">FLOOR</span>
              </h1>
            </div>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-400">
              {categories.length} kategorii • {totalCardsCount} obrazków do fizycznej planszy
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canInstall && (
              <button
                onClick={triggerInstall}
                className="flex h-10 items-center gap-1.5 rounded-xl bg-emerald-500 px-3 text-xs sm:text-sm font-black text-slate-950 shadow-md hover:bg-emerald-400 active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                <span>Zainstaluj</span>
              </button>
            )}
            <button
              onClick={() =>
                onChangeSettings({ ...settings, soundEnabled: !settings.soundEnabled })
              }
              className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 text-xs font-bold text-slate-200 hover:bg-slate-800"
            >
              {settings.soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-cyan-400" />
                  <span className="hidden sm:inline">Dźwięk</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-slate-500" />
                  <span className="hidden sm:inline">Wyciszony</span>
                </>
              )}
            </button>
            <button
              onClick={onOpenBoardSetup}
              className="flex h-10 items-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 text-xs sm:text-sm font-black text-slate-950 shadow-md hover:bg-cyan-400 active:scale-[0.98]"
            >
              <LayoutGrid className="h-4 w-4" />
              <span>
                {boardCategoryIds.length > 0
                  ? `Plansza (${boardCategoryIds.length})`
                  : 'Wybierz planszę'}
              </span>
            </button>
            <button
              onClick={onOpenNewCategory}
              className="flex h-10 items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/20 px-3 text-xs sm:text-sm font-extrabold text-indigo-200 hover:bg-indigo-500/30 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Własna</span>
            </button>
          </div>
        </header>

        {/* Players & Duel Rules Card */}
        <section className="mt-4 rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4 sm:p-5 backdrop-blur-md">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr] md:items-end">
            {/* Challenger */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-[11px] font-extrabold tracking-widest text-cyan-300 uppercase">
                  Wyzywający (zaczyna)
                </label>
                <button
                  onClick={() =>
                    onChangeSettings({
                      ...settings,
                      challengerBoostSec: settings.challengerBoostSec === 5 ? 0 : 5,
                    })
                  }
                  className={`flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold transition ${
                    settings.challengerBoostSec === 5
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Zap className="h-3 w-3" /> +5s
                </button>
              </div>
              <input
                type="text"
                value={players.challengerName}
                onChange={(e) =>
                  onChangePlayers({ ...players, challengerName: e.target.value })
                }
                placeholder="Imię wyzywającego"
                className="w-full rounded-xl border border-cyan-500/40 bg-slate-950/90 px-3.5 py-2.5 text-sm font-bold text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={swapPlayers}
                title="Zamień miejscami"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white active:scale-95"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            {/* Challenged */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-[11px] font-extrabold tracking-widest text-amber-300 uppercase">
                  Wyzwany (jego kategoria)
                </label>
                <button
                  onClick={() =>
                    onChangeSettings({
                      ...settings,
                      challengedBoostSec: settings.challengedBoostSec === 5 ? 0 : 5,
                    })
                  }
                  className={`flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold transition ${
                    settings.challengedBoostSec === 5
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Zap className="h-3 w-3" /> +5s
                </button>
              </div>
              <input
                type="text"
                value={players.challengedName}
                onChange={(e) =>
                  onChangePlayers({ ...players, challengedName: e.target.value })
                }
                placeholder="Imię wyzwanego"
                className="w-full rounded-xl border border-amber-500/40 bg-slate-950/90 px-3.5 py-2.5 text-sm font-bold text-white outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
              />
            </div>
          </div>

          {/* Quick Time & Penalty Settings */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
                <Clock className="h-3.5 w-3.5" /> Czas:
              </span>
              {[30, 45, 60].map((sec) => (
                <button
                  key={sec}
                  onClick={() => onChangeSettings({ ...settings, initialTimeSec: sec })}
                  className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                    settings.initialTimeSec === sec
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400">Kara (błąd/PAS):</span>
              {[3, 2, 0].map((sec) => (
                <button
                  key={sec}
                  onClick={() => onChangeSettings({ ...settings, penaltySec: sec })}
                  className={`rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                    settings.penaltySec === sec
                      ? 'bg-orange-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {sec === 0 ? 'Brak (0s)' : `${sec}s zamrożenia`}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Active Board Mode Banner / Tabs */}
        <section className="mt-4">
          {boardCategoryIds.length === 0 ? (
            <button
              onClick={onOpenBoardSetup}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-cyan-500/35 bg-cyan-950/30 px-4 py-3 text-left transition hover:border-cyan-400 hover:bg-cyan-950/50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                  <LayoutGrid className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-extrabold text-white">
                    Wybierz kategorie biorące udział w obecnej partii
                  </div>
                  <div className="text-xs text-slate-400">
                    Zaznacz karty wylosowane na fizycznej planszy, żeby mieć je pod ręką na jednym ekranie.
                  </div>
                </div>
              </div>
              <span className="shrink-0 rounded-xl bg-cyan-500 px-3 py-1.5 text-xs font-black text-slate-950">
                Wybierz
              </span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-cyan-500/35 bg-slate-900/85 p-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setViewMode('board');
                    setSelectedGroup('ALL');
                  }}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold transition ${
                    viewMode === 'board'
                      ? 'bg-cyan-500 text-slate-950 shadow'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span>
                    Na planszy ({remainingOnBoard}/{boardCategoryIds.length})
                  </span>
                </button>
                <button
                  onClick={() => {
                    setViewMode('all');
                    setSelectedGroup('ALL');
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition ${
                    viewMode === 'all'
                      ? 'bg-slate-100 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Wszystkie ({categories.length})
                </button>
              </div>

              <button
                onClick={onOpenBoardSetup}
                className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-bold text-cyan-300 hover:bg-slate-700"
              >
                Zmień skład planszy
              </button>
            </div>
          )}
        </section>

        {/* Controls Quick Guide */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-2xl border border-slate-800/70 bg-slate-950/60 px-3 py-2 text-[11px] sm:text-xs text-slate-400">
          <span>
            <strong className="text-cyan-300">Spacja / Przycisk</strong> = Pokaż odpowiedź (pauza)
          </span>
          <span>•</span>
          <span>
            <strong className="text-emerald-300">→ Poprawna</strong> = zmiana gracza
          </span>
          <span>•</span>
          <span>
            <strong className="text-red-300">← Niepoprawna</strong> = kara {settings.penaltySec}s
          </span>
          <span>•</span>
          <span>
            <strong className="text-amber-300">Koniec kart</strong> = wygrywa większy czas
          </span>
        </div>

        {/* Category Search & Actions */}
        <section className="mt-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  viewMode === 'board'
                    ? 'Szukaj wśród kategorii na Twojej planszy...'
                    : 'Wpisz nazwę kategorii z pudełka (np. siłownia, piłkarze, pokemony)...'
                }
                className="w-full rounded-2xl border border-slate-800 bg-slate-900/90 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setHideUsed((v) => !v)}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                  hideUsed
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {hideUsed ? '✓ Tylko nierozegrane' : 'Ukryj rozegrane'}
              </button>

              <button
                onClick={pickRandomCategory}
                className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400 active:scale-95"
              >
                <Dices className="h-4 w-4" />
                Losuj
              </button>

              {usedCategoryIds.length > 0 && (
                <button
                  onClick={onResetUsed}
                  title="Resetuj oznaczenie rozegranych kategorii"
                  className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset ({usedCategoryIds.length})
                </button>
              )}
            </div>
          </div>

          {/* Group Filter Pills */}
          {groups.ordered.length > 1 && (
            <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                onClick={() => setSelectedGroup('ALL')}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  selectedGroup === 'ALL'
                    ? 'bg-slate-100 text-slate-950'
                    : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                Wszystkie ({baseList.length})
              </button>
              {groups.ordered.map(([groupName, count]) => (
                <button
                  key={groupName}
                  onClick={() => setSelectedGroup(groupName)}
                  className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    selectedGroup === groupName
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {groupName} ({count})
                </button>
              ))}
              {groups.customCount > 0 && (
                <button
                  onClick={() => setSelectedGroup('CUSTOM')}
                  className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    selectedGroup === 'CUSTOM'
                      ? 'bg-indigo-400 text-slate-950'
                      : 'border border-slate-800 bg-slate-900/80 text-indigo-300 hover:bg-slate-800'
                  }`}
                >
                  Własne ({groups.customCount})
                </button>
              )}
            </div>
          )}

          {/* Categories Grid */}
          {loadingCatalog ? (
            <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/50 p-8 text-center text-sm text-slate-400">
              Ładowanie bazy kategorii...
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400">
              Brak kategorii pasujących do wyszukiwania.
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((cat) => {
                const isUsed = usedSet.has(cat.id);
                const isOnBoard = boardSet.has(cat.id);
                return (
                  <div
                    key={cat.id}
                    className={`group relative flex flex-col justify-between rounded-2xl border p-4 transition-all ${
                      isUsed
                        ? 'border-slate-800/70 bg-slate-900/40 opacity-60 hover:opacity-95'
                        : 'border-slate-800 bg-slate-900/85 hover:border-cyan-400/60 hover:bg-slate-900 hover:shadow-[0_0_24px_rgba(34,211,238,0.14)]'
                    }`}
                  >
                    <button
                      onClick={() => onSelectCategory(cat)}
                      className="text-left focus:outline-none"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-800/90 text-2xl">
                          {cat.icon}
                        </span>
                        <div className="flex flex-wrap items-center justify-end gap-1">
                          {cat.group && !cat.isCustom && (
                            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-400">
                              {cat.group}
                            </span>
                          )}
                          {cat.isCustom && (
                            <span className="flex items-center gap-0.5 rounded-md bg-indigo-500/20 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
                              <Sparkles className="h-3 w-3" /> Własna
                            </span>
                          )}
                          {isUsed && (
                            <span className="flex items-center gap-0.5 rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                              <CheckCircle2 className="h-3 w-3" /> Rozegrana
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="mt-2.5 text-base font-extrabold leading-snug text-white group-hover:text-cyan-300 transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">
                        {cat.description}
                      </p>
                    </button>

                    <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2.5 text-xs">
                      <span className="font-mono font-bold text-slate-400">
                        {cat.cards.length} obrazków
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onToggleBoardCategory(cat.id)}
                          title={isOnBoard ? 'Usuń z obecnej planszy' : 'Dodaj do obecnej planszy'}
                          className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                            isOnBoard
                              ? 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30'
                              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          {isOnBoard ? (
                            <>
                              <Check className="h-3 w-3" /> Plansza
                            </>
                          ) : (
                            '+ Plansza'
                          )}
                        </button>
                        <button
                          onClick={() => onToggleUsed(cat.id)}
                          title={isUsed ? 'Oznacz jako nierozegraną' : 'Oznacz jako rozegraną'}
                          className="rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-400 hover:bg-slate-800 hover:text-white"
                        >
                          {isUsed ? 'Przywróć' : 'Użyta'}
                        </button>
                        {cat.isCustom && (
                          <>
                            <button
                              onClick={() => onEditCategory(cat)}
                              title="Edytuj"
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-cyan-300"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => onDeleteCategory(cat.id)}
                              title="Usuń"
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-950 hover:text-red-300"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
