import { useMemo, useState } from 'react';
import { Check, Dices, LayoutGrid, Search, Trash2, X } from 'lucide-react';
import { Category } from '../types/game';

interface BoardSetupModalProps {
  categories: Category[];
  initialSelectedIds: string[];
  onSave: (selectedIds: string[], resetUsed: boolean) => void;
  onClose: () => void;
}

export function BoardSetupModal({
  categories,
  initialSelectedIds,
  onSave,
  onClose,
}: BoardSetupModalProps) {
  const [selected, setSelected] = useState<Set<string>>(() => new Set(initialSelectedIds));
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');
  const [resetUsed, setResetUsed] = useState(initialSelectedIds.length === 0);

  const groups = useMemo(() => {
    const set = new Set<string>();
    for (const c of categories) {
      if (!c.isCustom) set.add(c.group || 'Inne');
    }
    return Array.from(set).sort();
  }, [categories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories.filter((c) => {
      if (selectedGroup === 'SELECTED' && !selected.has(c.id)) return false;
      if (
        selectedGroup !== 'ALL' &&
        selectedGroup !== 'SELECTED' &&
        (c.group || 'Inne') !== selectedGroup
      ) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        (c.group || '').toLowerCase().includes(q)
      );
    });
  }, [categories, query, selectedGroup, selected]);

  const toggleId = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const randomDeal = (count: number) => {
    const copy = [...categories];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setSelected(new Set(copy.slice(0, Math.min(count, copy.length)).map((c) => c.id)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-2.5 sm:p-5 backdrop-blur-md">
      <div className="flex h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/30">
              <LayoutGrid className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-base sm:text-lg font-black text-white">
                Wybierz kategorie na planszę
              </h2>
              <p className="truncate text-xs text-slate-400">
                Zaznacz kategorie wylosowane w obecnej partii ({selected.size} wybranych)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search & Quick Actions */}
        <div className="space-y-2.5 border-b border-slate-800/80 bg-slate-950/40 px-4 py-3 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Szybkie szukanie (np. siłownia, waluty, pokemony)..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2 pr-3 pl-9 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
                <Dices className="h-3.5 w-3.5 text-amber-400" /> Losuj:
              </span>
              {[12, 16, 20, 25].map((n) => (
                <button
                  key={n}
                  onClick={() => randomDeal(n)}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-extrabold text-amber-300 hover:bg-slate-700"
                >
                  {n}
                </button>
              ))}
              {selected.size > 0 && (
                <button
                  onClick={() => setSelected(new Set())}
                  className="flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-950/40 px-2.5 py-1.5 text-xs font-bold text-red-300 hover:bg-red-900/50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Wyczyść
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              onClick={() => setSelectedGroup('ALL')}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                selectedGroup === 'ALL'
                  ? 'bg-slate-100 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Wszystkie ({categories.length})
            </button>
            <button
              onClick={() => setSelectedGroup('SELECTED')}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                selectedGroup === 'SELECTED'
                  ? 'bg-cyan-400 text-slate-950'
                  : 'bg-slate-800 text-cyan-300 hover:bg-slate-700'
              }`}
            >
              ✓ Wybrane ({selected.size})
            </button>
            {groups.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGroup(g)}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                  selectedGroup === g
                    ? 'bg-indigo-400 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              Brak kategorii w tym widoku.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((cat) => {
                const isSelected = selected.has(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleId(cat.id)}
                    className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all active:scale-[0.98] ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-950/45 shadow-[0_0_16px_rgba(34,211,238,0.18)]'
                        : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
                        isSelected
                          ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                          : 'border-slate-600 bg-slate-900 text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4 stroke-[3]" />
                    </span>
                    <span className="text-xl shrink-0">{cat.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-bold text-white">{cat.name}</div>
                      <div className="text-[11px] text-slate-400">
                        {cat.cards.length} obrazków
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-slate-800 bg-slate-950/80 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-300">
            <input
              type="checkbox"
              checked={resetUsed}
              onChange={(e) => setResetUsed(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 accent-cyan-400"
            />
            Wyzeruj status „rozegranych” (nowa partia)
          </label>

          <div className="flex items-center justify-end gap-2">
            <button
              onClick={onClose}
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-bold text-slate-300 hover:bg-slate-700"
            >
              Anuluj
            </button>
            <button
              onClick={() => onSave(Array.from(selected), resetUsed)}
              className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-black text-slate-950 shadow-lg hover:bg-cyan-400 active:scale-[0.98]"
            >
              {selected.size > 0
                ? `Zatwierdź planszę (${selected.size})`
                : 'Pokaż wszystkie kategorie'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
