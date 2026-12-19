import { useCallback, useEffect, useState } from 'react';
import type {
  AdPreferences,
  ConsentChoice,
  HistoryItem,
  Language,
  OptionalUserProfile,
  ThemeMode,
  ToolId,
} from '../types';
import { syncAdSenseConsentSignals } from '../utils/consentSignals';

const STORAGE_KEYS = {
  lang: 'everytool_lang',
  theme: 'everytool_theme',
  favorites: 'everytool_favorites',
  recent: 'everytool_recent',
  history: 'everytool_history',
  profile: 'everytool_profile',
  ads: 'everytool_ads',
  consent: 'everytool_consent',
};

function readStorage<T>(
  key: string,
  fallback: T,
  validator?: (val: unknown) => val is T
): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (validator && !validator(parsed)) return fallback;
    return parsed as T;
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

function removeStorage(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors
  }
}

const isStringArray = (val: unknown): val is ToolId[] =>
  Array.isArray(val) && val.every((item) => typeof item === 'string');

const isHistoryArray = (val: unknown): val is HistoryItem[] =>
  Array.isArray(val) &&
  val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as HistoryItem).id === 'string' &&
      typeof (item as HistoryItem).toolId === 'string' &&
      typeof (item as HistoryItem).actionSummary === 'string' &&
      typeof (item as HistoryItem).timestamp === 'number'
  );

const isProfileOrNull = (val: unknown): val is OptionalUserProfile | null => {
  if (val === null) return true;
  if (typeof val !== 'object') return false;
  const p = val as OptionalUserProfile;
  return typeof p.name === 'string' && typeof p.email === 'string' && typeof p.createdAt === 'number';
};

const isAdPrefs = (val: unknown): val is AdPreferences =>
  typeof val === 'object' &&
  val !== null &&
  typeof (val as AdPreferences).allowDiscreetAds === 'boolean';

const isConsentChoice = (val: unknown): val is ConsentChoice =>
  val === 'unset' || val === 'accepted' || val === 'essential-only';

const isThemeMode = (val: unknown): val is ThemeMode =>
  val === 'light' || val === 'dark' || val === 'system';

function detectInitialLang(initialRouteLang?: Language): Language {
  if (initialRouteLang === 'es' || initialRouteLang === 'en') {
    return initialRouteLang;
  }
  const saved = readStorage<Language | null>(
    STORAGE_KEYS.lang,
    null,
    (v): v is Language | null => v === null || v === 'es' || v === 'en'
  );
  if (saved === 'es' || saved === 'en') return saved;
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('es')) {
    return 'es';
  }
  return 'es';
}

export function useAppState(initialRouteLang?: Language) {
  const [lang, setLangState] = useState<Language>(() => detectInitialLang(initialRouteLang));
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(STORAGE_KEYS.theme, 'system', isThemeMode)
  );
  const [consent, setConsentState] = useState<ConsentChoice>(() =>
    readStorage<ConsentChoice>(STORAGE_KEYS.consent, 'unset', isConsentChoice)
  );
  const [favorites, setFavorites] = useState<ToolId[]>(() =>
    readStorage<ToolId[]>(
      STORAGE_KEYS.favorites,
      ['pdf-merge', 'img-compress', 'dig-qr-gen', 'conv-currency'],
      isStringArray
    )
  );
  const [recentTools, setRecentTools] = useState<ToolId[]>(() =>
    consent === 'essential-only'
      ? []
      : readStorage<ToolId[]>(STORAGE_KEYS.recent, [], isStringArray)
  );
  const [history, setHistory] = useState<HistoryItem[]>(() =>
    consent === 'essential-only'
      ? []
      : readStorage<HistoryItem[]>(STORAGE_KEYS.history, [], isHistoryArray)
  );
  const [profile, setProfileState] = useState<OptionalUserProfile | null>(() =>
    readStorage<OptionalUserProfile | null>(STORAGE_KEYS.profile, null, isProfileOrNull)
  );
  const [adPrefs, setAdPrefsState] = useState<AdPreferences>(() => {
    const savedConsent = readStorage<ConsentChoice>(STORAGE_KEYS.consent, 'unset', isConsentChoice);
    const saved = readStorage<AdPreferences>(
      STORAGE_KEYS.ads,
      {
        allowDiscreetAds: savedConsent === 'accepted',
        unlockedProTheme: false,
      },
      isAdPrefs
    );
    return {
      ...saved,
      allowDiscreetAds: savedConsent === 'accepted' ? saved.allowDiscreetAds : false,
    };
  });

  // Synchronize Google AdSense pause/personalization signals with consent & adPrefs
  useEffect(() => {
    syncAdSenseConsentSignals(consent, adPrefs.allowDiscreetAds);
  }, [consent, adPrefs.allowDiscreetAds]);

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

  const recordToolOpen = useCallback(
    (id: ToolId) => {
      if (consent === 'essential-only') return;
      setRecentTools((prev) => {
        const next = [id, ...prev.filter((item) => item !== id)].slice(0, 8);
        writeStorage(STORAGE_KEYS.recent, next);
        return next;
      });
    },
    [consent]
  );

  const recordHistoryAction = useCallback(
    (toolId: ToolId, actionSummary: string) => {
      if (consent === 'essential-only') return;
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
    },
    [consent]
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    setRecentTools([]);
    removeStorage(STORAGE_KEYS.history);
    removeStorage(STORAGE_KEYS.recent);
  }, []);

  const saveProfile = useCallback((next: OptionalUserProfile | null) => {
    setProfileState(next);
    if (next === null) {
      removeStorage(STORAGE_KEYS.profile);
    } else {
      writeStorage(STORAGE_KEYS.profile, next);
    }
  }, []);

  const updateAdPrefs = useCallback(
    (patch: Partial<AdPreferences>) => {
      setAdPrefsState((prev) => {
        const next = {
          ...prev,
          ...patch,
          allowDiscreetAds:
            consent === 'accepted' ? (patch.allowDiscreetAds ?? prev.allowDiscreetAds) : false,
        };
        writeStorage(STORAGE_KEYS.ads, next);
        syncAdSenseConsentSignals(consent, next.allowDiscreetAds);
        return next;
      });
    },
    [consent]
  );

  const setConsent = useCallback((choice: ConsentChoice) => {
    setConsentState(choice);
    writeStorage(STORAGE_KEYS.consent, choice);

    const allowAds = choice === 'accepted';
    setAdPrefsState((prev) => {
      const next = { ...prev, allowDiscreetAds: allowAds };
      writeStorage(STORAGE_KEYS.ads, next);
      syncAdSenseConsentSignals(choice, allowAds);
      return next;
    });

    if (choice === 'essential-only') {
      setRecentTools([]);
      setHistory([]);
      removeStorage(STORAGE_KEYS.recent);
      removeStorage(STORAGE_KEYS.history);
    }
  }, []);

  const clearAllLocalData = useCallback(() => {
    setFavorites([]);
    setRecentTools([]);
    setHistory([]);
    setProfileState(null);
    setConsentState('unset');
    setAdPrefsState({ allowDiscreetAds: false, unlockedProTheme: false });
    syncAdSenseConsentSignals('unset', false);
    [...Object.values(STORAGE_KEYS), 'everytool_fx_cache'].forEach((k) => {
      removeStorage(k);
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
    consent,
    setConsent,
    clearAllLocalData,
  };
}
