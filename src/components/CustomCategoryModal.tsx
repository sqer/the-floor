import { ChangeEvent, useState } from 'react';
import { Download, ImagePlus, Plus, Trash2, Upload, X } from 'lucide-react';
import { CardItem, Category } from '../types/game';

interface CustomCategoryModalProps {
  initialCategory?: Category | null;
  onSave: (category: Category) => void;
  onClose: () => void;
}

function resizeImageFile(file: File, maxDim = 800): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', 0.82));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function CustomCategoryModal({
  initialCategory,
  onSave,
  onClose,
}: CustomCategoryModalProps) {
  const [name, setName] = useState(initialCategory?.name ?? '');
  const [icon, setIcon] = useState(initialCategory?.icon ?? '🎯');
  const [description, setDescription] = useState(
    initialCategory?.description ?? 'Własna kategoria obrazkowa'
  );
  const [cards, setCards] = useState<CardItem[]>(initialCategory?.cards ?? []);

  // New card form
  const [newAnswer, setNewAnswer] = useState('');
  const [newAliases, setNewAliases] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [error, setError] = useState('');

  const addSingleCard = () => {
    const ans = newAnswer.trim();
    const url = newUrl.trim();
    if (!ans) {
      setError('Podaj nazwę odpowiedzi dla obrazka.');
      return;
    }
    if (!url) {
      setError('Wklej link do obrazka lub wgraj plik z urządzenia.');
      return;
    }
    setError('');
    const aliases = newAliases
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setCards((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        answer: ans,
        aliases: aliases.length > 0 ? aliases : undefined,
        imageUrl: url,
      },
    ]);
    setNewAnswer('');
    setNewAliases('');
    setNewUrl('');
  };

  const handleBulkFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setError('');
    const added: CardItem[] = [];
    for (const file of Array.from(files)) {
      try {
        const dataUrl = await resizeImageFile(file);
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
        added.push({
          id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          answer: cleanName || 'Hasło',
          imageUrl: dataUrl,
        });
      } catch {
        // skip unreadable image
      }
    }
    setCards((prev) => [...prev, ...added]);
    e.target.value = '';
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<Category>;
      if (parsed.name) setName(parsed.name);
      if (parsed.icon) setIcon(parsed.icon);
      if (parsed.description) setDescription(parsed.description);
      if (Array.isArray(parsed.cards)) {
        setCards(
          parsed.cards.map((c, idx) => ({
            id: c.id || `imp-${Date.now()}-${idx}`,
            answer: c.answer || 'Hasło',
            aliases: c.aliases,
            imageUrl: c.imageUrl || '',
            fallbackEmoji: c.fallbackEmoji,
          }))
        );
      }
      setError('');
    } catch {
      setError('Nie udało się wczytać pliku JSON.');
    }
    e.target.value = '';
  };

  const handleExportJson = () => {
    const payload: Category = {
      id: initialCategory?.id ?? `custom-${Date.now()}`,
      name: name.trim() || 'Własna kategoria',
      icon: icon.trim() || '🎯',
      description: description.trim() || 'Własna kategoria obrazkowa',
      isCustom: true,
      cards,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${payload.name.toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]+/gi, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = () => {
    if (!name.trim()) {
      setError('Podaj nazwę kategorii.');
      return;
    }
    if (cards.length < 3) {
      setError('Dodaj przynajmniej 3 obrazki do kategorii.');
      return;
    }
    onSave({
      id: initialCategory?.id ?? `custom-${Date.now()}`,
      name: name.trim(),
      icon: icon.trim() || '🎯',
      description: description.trim() || 'Własna kategoria obrazkowa',
      isCustom: true,
      cards,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 sm:p-5 backdrop-blur-md">
      <div className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <h2 className="text-lg font-black text-white">
            {initialCategory ? 'Edytuj kategorię' : 'Nowa własna kategoria'}
          </h2>
          <div className="flex items-center gap-2">
            <label className="flex cursor-pointer items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700">
              <Upload className="h-3.5 w-3.5" />
              Import JSON
              <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
            </label>
            {cards.length > 0 && (
              <button
                onClick={handleExportJson}
                className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700"
              >
                <Download className="h-3.5 w-3.5" />
                Eksport
              </button>
            )}
            <button
              onClick={onClose}
              className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {error && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/50 px-3.5 py-2.5 text-xs font-bold text-red-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-[72px_1fr] gap-3">
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase">Ikona</label>
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                maxLength={4}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-center text-xl text-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase">
                Nazwa kategorii (z planszy)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="np. Polskie filmy, Marki aut..."
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm font-bold text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-400 uppercase">Opis</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-200 outline-none focus:border-cyan-400"
            />
          </div>

          {/* Add multiple photos from device */}
          <div className="rounded-2xl border border-dashed border-cyan-500/40 bg-cyan-950/20 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-bold text-cyan-200">
                  Szybkie dodanie zdjęć z telefonu / dysku
                </div>
                <div className="text-xs text-slate-400">
                  Nazwy plików automatycznie staną się odpowiedziami (możesz je edytować poniżej).
                </div>
              </div>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-cyan-400">
                <ImagePlus className="h-4 w-4" />
                Wybierz zdjęcia
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleBulkFiles}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Add by URL */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-2.5">
            <div className="text-xs font-bold text-slate-300">Lub dodaj obrazek z linku URL:</div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                placeholder="Odpowiedź (np. Wieża Eiffla)"
                className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
              />
              <input
                type="text"
                value={newAliases}
                onChange={(e) => setNewAliases(e.target.value)}
                placeholder="Synonimy po przecinku (opcjonalnie)"
                className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
              />
              <button
                onClick={addSingleCard}
                className="flex items-center gap-1 rounded-xl bg-indigo-500 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-indigo-400"
              >
                <Plus className="h-4 w-4" /> Dodaj
              </button>
            </div>
          </div>

          {/* Cards list */}
          <div>
            <div className="mb-2 text-xs font-bold text-slate-400 uppercase">
              Obrazki w kategorii ({cards.length})
            </div>
            {cards.length === 0 ? (
              <div className="rounded-xl border border-slate-800 p-4 text-center text-xs text-slate-500">
                Brak dodanych obrazków.
              </div>
            ) : (
              <div className="space-y-2">
                {cards.map((card, index) => (
                  <div
                    key={card.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-2"
                  >
                    <img
                      src={card.imageUrl}
                      alt={card.answer}
                      className="h-12 w-12 shrink-0 rounded-lg bg-slate-900 object-contain"
                    />
                    <input
                      type="text"
                      value={card.answer}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCards((prev) =>
                          prev.map((c, i) => (i === index ? { ...c, answer: val } : c))
                        );
                      }}
                      className="flex-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-white outline-none focus:border-cyan-400"
                    />
                    <button
                      onClick={() => setCards((prev) => prev.filter((_, i) => i !== index))}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-950 hover:text-red-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-800 px-5 py-3.5">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-bold text-slate-300 hover:bg-slate-700"
          >
            Anuluj
          </button>
          <button
            onClick={handleSave}
            className="rounded-xl bg-cyan-500 px-5 py-2 text-sm font-black text-slate-950 hover:bg-cyan-400"
          >
            Zapisz kategorię
          </button>
        </div>
      </div>
    </div>
  );
}
