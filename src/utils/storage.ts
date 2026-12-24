import { Category, DEFAULT_SETTINGS, GameSettings, PlayerConfig } from '../types/game';

const SETTINGS_KEY = 'thefloor_settings_v1';
const PLAYERS_KEY = 'thefloor_players_v1';
const USED_CATEGORIES_KEY = 'thefloor_used_categories_v1';
const BOARD_CATEGORIES_KEY = 'thefloor_board_categories_v1';

const DB_NAME = 'thefloor_db_v1';
const STORE_NAME = 'custom_categories';

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: GameSettings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

export function loadPlayerConfig(): PlayerConfig {
  try {
    const raw = localStorage.getItem(PLAYERS_KEY);
    if (!raw) {
      return { challengerName: 'Wyzywający', challengedName: 'Wyzwany' };
    }
    const parsed = JSON.parse(raw);
    return {
      challengerName: parsed.challengerName || 'Wyzywający',
      challengedName: parsed.challengedName || 'Wyzwany',
    };
  } catch {
    return { challengerName: 'Wyzywający', challengedName: 'Wyzwany' };
  }
}

export function savePlayerConfig(players: PlayerConfig) {
  try {
    localStorage.setItem(PLAYERS_KEY, JSON.stringify(players));
  } catch {
    // ignore
  }
}

export function loadUsedCategories(): string[] {
  try {
    const raw = localStorage.getItem(USED_CATEGORIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUsedCategories(ids: string[]) {
  try {
    localStorage.setItem(USED_CATEGORIES_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function loadBoardCategories(): string[] {
  try {
    const raw = localStorage.getItem(BOARD_CATEGORIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBoardCategories(ids: string[]) {
  try {
    localStorage.setItem(BOARD_CATEGORIES_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadCustomCategories(): Promise<Category[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as Category[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveCustomCategory(category: Category): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put({ ...category, isCustom: true });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteCustomCategory(id: string): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
