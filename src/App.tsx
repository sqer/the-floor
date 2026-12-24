import { useEffect, useMemo, useState } from 'react';
import { Category, GameSettings, PlayerConfig } from './types/game';
import { STARTER_CATEGORIES } from './data/starterCategories';
import {
  deleteCustomCategory,
  loadBoardCategories,
  loadCustomCategories,
  loadPlayerConfig,
  loadSettings,
  loadUsedCategories,
  saveBoardCategories,
  saveCustomCategory,
  savePlayerConfig,
  saveSettings,
  saveUsedCategories,
} from './utils/storage';
import { soundEngine } from './utils/audio';
import { LobbyScreen } from './components/LobbyScreen';
import { DuelScreen } from './components/DuelScreen';
import { CustomCategoryModal } from './components/CustomCategoryModal';
import { BoardSetupModal } from './components/BoardSetupModal';

export function App() {
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [players, setPlayers] = useState<PlayerConfig>(() => loadPlayerConfig());
  const [boardCategoryIds, setBoardCategoryIds] = useState<string[]>(() => loadBoardCategories());
  const [usedCategoryIds, setUsedCategoryIds] = useState<string[]>(() => loadUsedCategories());
  const [builtInCategories, setBuiltInCategories] = useState<Category[]>(STARTER_CATEGORIES);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [customCategories, setCustomCategories] = useState<Category[]>([]);

  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [duelRunId, setDuelRunId] = useState(0);

  const [boardSetupOpen, setBoardSetupOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  useEffect(() => {
    soundEngine.setEnabled(settings.soundEnabled);
  }, [settings.soundEnabled]);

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

  const toggleBoardCategory = (id: string) => {
    setBoardCategoryIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveBoardCategories(next);
      return next;
    });
  };

  const handleSaveBoardSetup = (selectedIds: string[], resetUsed: boolean) => {
    setBoardCategoryIds(selectedIds);
    saveBoardCategories(selectedIds);
    if (resetUsed) {
      setUsedCategoryIds([]);
      saveUsedCategories([]);
    }
    setBoardSetupOpen(false);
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
    setBoardCategoryIds((prev) => {
      const next = prev.filter((x) => x !== id);
      saveBoardCategories(next);
      return next;
    });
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

  return (
    <>
      <LobbyScreen
        categories={allCategories}
        loadingCatalog={loadingCatalog}
        boardCategoryIds={boardCategoryIds}
        usedCategoryIds={usedCategoryIds}
        players={players}
        settings={settings}
        onChangePlayers={updatePlayers}
        onChangeSettings={updateSettings}
        onSelectCategory={startDuel}
        onResetUsed={resetUsedCategories}
        onToggleUsed={toggleCategoryUsed}
        onToggleBoardCategory={toggleBoardCategory}
        onOpenBoardSetup={() => setBoardSetupOpen(true)}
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

      {boardSetupOpen && (
        <BoardSetupModal
          categories={allCategories}
          initialSelectedIds={boardCategoryIds}
          onSave={handleSaveBoardSetup}
          onClose={() => setBoardSetupOpen(false)}
        />
      )}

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
