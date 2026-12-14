import { useCallback, useEffect, useState } from 'react';
import type {
  AdPreferences,
  HistoryItem,
  Language,
  OptionalUserProfile,
  ThemeMode,
  ToolId,
} from '../types';

const STORAGE_KEYS = {
  lang: 'everytool_lang',
  theme: 'everytool_theme',
  favorites: 'everytool_favorites',
  recent: 'everytool_recent',
  history: 'everytool_history',
  profile: 'everytool_profile',
  ads: 'everytool_ads',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

function detectInitialLang(): Language {
  const saved = readStorage<Language | null>(STORAGE_KEYS.lang, null);
  if (saved === 'es' || saved === 'en') return saved;
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('es')) {
    return 'es';
  }
  return 'es';
}

export function useAppState() {
  const [lang, setLangState] = useState<Language>(detectInitialLang);
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(STORAGE_KEYS.theme, 'system')
  );
  const [favorites, setFavorites] = useState<ToolId[]>(() =>
    readStorage<ToolId[]>(STORAGE_KEYS.favorites, ['pdf-merge', 'img-compress', 'dig-qr-gen', 'conv-currency'])
  );
  const [recentTools, setRecentTools] = useState<ToolId[]>(() =>
    readStorage<ToolId[]>(STORAGE_KEYS.recent, [])
  );
  const [history, setHistory] = useState<HistoryItem[]>(() =>
    readStorage<HistoryItem[]>(STORAGE_KEYS.history, [])
  );
  const [profile, setProfileState] = useState<OptionalUserProfile | null>(() =>
    readStorage<OptionalUserProfile | null>(STORAGE_KEYS.profile, null)
  );
  const [adPrefs, setAdPrefsState] = useState<AdPreferences>(() =>
    readStorage<AdPreferences>(STORAGE_KEYS.ads, {
      allowDiscreetAds: true,
      unlockedProTheme: false,
    })
  );

  // Sync theme class on document.documentElement
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && media.matches);
      root.classList.toggle('dark', isDark);
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [theme]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    writeStorage(STORAGE_KEYS.lang, next);
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    writeStorage(STORAGE_KEYS.theme, next);
  }, []);

  const toggleFavorite = useCallback((id: ToolId) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      writeStorage(STORAGE_KEYS.favorites, next);
      return next;
    });
  }, []);

  const recordToolOpen = useCallback((id: ToolId) => {
    setRecentTools((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, 8);
      writeStorage(STORAGE_KEYS.recent, next);
      return next;
    });
  }, []);

  const recordHistoryAction = useCallback((toolId: ToolId, actionSummary: string) => {
    setHistory((prev) => {
      const entry: HistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        toolId,
        actionSummary,
        timestamp: Date.now(),
      };
      const next = [entry, ...prev].slice(0, 50);
      writeStorage(STORAGE_KEYS.history, next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    setRecentTools([]);
    writeStorage(STORAGE_KEYS.history, []);
    writeStorage(STORAGE_KEYS.recent, []);
  }, []);

  const saveProfile = useCallback((next: OptionalUserProfile | null) => {
    setProfileState(next);
    writeStorage(STORAGE_KEYS.profile, next);
  }, []);

  const updateAdPrefs = useCallback((patch: Partial<AdPreferences>) => {
    setAdPrefsState((prev) => {
      const next = { ...prev, ...patch };
      writeStorage(STORAGE_KEYS.ads, next);
      return next;
    });
  }, []);

  const clearAllLocalData = useCallback(() => {
    setFavorites([]);
    setRecentTools([]);
    setHistory([]);
    setProfileState(null);
    Object.values(STORAGE_KEYS).forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {
        // Ignore
      }
    });
  }, []);

  return {
    lang,
    setLang,
    theme,
    setTheme,
    favorites,
    toggleFavorite,
    recentTools,
    recordToolOpen,
    history,
    recordHistoryAction,
    clearHistory,
    profile,
    saveProfile,
    adPrefs,
    updateAdPrefs,
    clearAllLocalData,
  };
}
