import { useEffect, useMemo, useState } from 'react';
import { Category, GameSettings, PlayerConfig } from './types/game';
import { STARTER_CATEGORIES } from './data/starterCategories';
import {
  deleteCustomCategory,
  loadCustomCategories,
  loadPlayerConfig,
  loadSettings,
  loadUsedCategories,
  saveCustomCategory,
  savePlayerConfig,
  saveSettings,
  saveUsedCategories,
} from './utils/storage';
import { soundEngine } from './utils/audio';
import { LobbyScreen } from './components/LobbyScreen';
import { DuelScreen } from './components/DuelScreen';
import { CustomCategoryModal } from './components/CustomCategoryModal';
import { GalleryReviewScreen } from './components/GalleryReviewScreen';

export function App() {
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [players, setPlayers] = useState<PlayerConfig>(() => loadPlayerConfig());
  const [usedCategoryIds, setUsedCategoryIds] = useState<string[]>(() => loadUsedCategories());
  const [builtInCategories, setBuiltInCategories] = useState<Category[]>(STARTER_CATEGORIES);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [customCategories, setCustomCategories] = useState<Category[]>([]);

  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [duelRunId, setDuelRunId] = useState(0);
  const [reviewOpen, setReviewOpen] = useState(false);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  useEffect(() => {
    soundEngine.setEnabled(settings.soundEnabled);
  }, [settings.soundEnabled]);

  // Warn before accidental tab close / page reload when a duel is active or progress exists
  useEffect(() => {
    const shouldWarn = activeCategory !== null || usedCategoryIds.length > 0;
    if (!shouldWarn) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [activeCategory, usedCategoryIds.length]);

  useEffect(() => {
    let cancelled = false;
    fetch('./data/categories.json')
      .then((res) => {
        if (!res.ok) throw new Error('Catalog load failed');
        return res.json();
      })
      .then((data: Category[]) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setBuiltInCategories(data);
        }
      })
      .catch(() => {
        // Fallback to STARTER_CATEGORIES if JSON missing
      })
      .finally(() => {
        if (!cancelled) setLoadingCatalog(false);
      });

    loadCustomCategories()
      .then((cats) => {
        if (!cancelled) setCustomCategories(cats);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const allCategories = useMemo(
    () => [...customCategories, ...builtInCategories],
    [customCategories, builtInCategories]
  );

  const updateSettings = (next: GameSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const updatePlayers = (next: PlayerConfig) => {
    setPlayers(next);
    savePlayerConfig(next);
  };

  const markCategoryUsed = (id: string) => {
    setUsedCategoryIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveUsedCategories(next);
      return next;
    });
  };

  const toggleCategoryUsed = (id: string) => {
    setUsedCategoryIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveUsedCategories(next);
      return next;
    });
  };

  const resetUsedCategories = () => {
    setUsedCategoryIds([]);
    saveUsedCategories([]);
  };

  const startDuel = (category: Category) => {
    soundEngine.unlock();
    setActiveCategory(category);
    setDuelRunId((n) => n + 1);
  };

  const handleSaveCustom = async (category: Category) => {
    await saveCustomCategory(category);
    setCustomCategories((prev) => {
      const exists = prev.some((c) => c.id === category.id);
      return exists ? prev.map((c) => (c.id === category.id ? category : c)) : [category, ...prev];
    });
    setEditorOpen(false);
    setEditingCategory(null);
  };

  const handleDeleteCustom = async (id: string) => {
    await deleteCustomCategory(id);
    setCustomCategories((prev) => prev.filter((c) => c.id !== id));
  };

  if (activeCategory) {
    return (
      <DuelScreen
        key={`${activeCategory.id}-${duelRunId}`}
        category={activeCategory}
        players={{
          challengerName: players.challengerName.trim() || 'Wyzywający',
          challengedName: players.challengedName.trim() || 'Wyzwany',
        }}
        settings={settings}
        onToggleSound={() =>
          updateSettings({ ...settings, soundEnabled: !settings.soundEnabled })
        }
        onExit={(markUsed) => {
          if (markUsed) markCategoryUsed(activeCategory.id);
          setActiveCategory(null);
        }}
        onRematch={() => {
          setDuelRunId((n) => n + 1);
        }}
      />
    );
  }

  if (reviewOpen) {
    return (
      <GalleryReviewScreen
        categories={allCategories}
        onClose={() => setReviewOpen(false)}
      />
    );
  }

  return (
    <>
      <LobbyScreen
        categories={allCategories}
        loadingCatalog={loadingCatalog}
        usedCategoryIds={usedCategoryIds}
        players={players}
        settings={settings}
        onChangePlayers={updatePlayers}
        onChangeSettings={updateSettings}
        onSelectCategory={startDuel}
        onResetUsed={resetUsedCategories}
        onToggleUsed={toggleCategoryUsed}
        onOpenReview={() => setReviewOpen(true)}
        onOpenNewCategory={() => {
          setEditingCategory(null);
          setEditorOpen(true);
        }}
        onEditCategory={(cat) => {
          setEditingCategory(cat);
          setEditorOpen(true);
        }}
        onDeleteCategory={handleDeleteCustom}
      />

      {editorOpen && (
        <CustomCategoryModal
          initialCategory={editingCategory}
          onSave={handleSaveCustom}
          onClose={() => {
            setEditorOpen(false);
            setEditingCategory(null);
          }}
        />
      )}
    </>
  );
}

export default App;
