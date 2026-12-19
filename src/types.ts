export type Language = 'es' | 'en';

export type ThemeMode = 'light' | 'dark' | 'system';

export type NavTab =
  | 'home'
  | 'categories'
  | 'favorites'
  | 'history'
  | 'settings'
  | 'privacy'
  | 'cookies'
  | 'terms'
  | 'about'
  | 'contact'
  | 'not-found';

export type ConsentChoice = 'unset' | 'accepted' | 'essential-only';

export type CategoryId =
  | 'pdf'
  | 'images'
  | 'text'
  | 'calculators'
  | 'converters'
  | 'digital'
  | 'productivity';

export type ToolId =
  | 'doc-scanner'
  | 'doc-convert'
  | 'doc-merge'
  | 'doc-extract'
  | 'doc-inspect'
  | 'pdf-merge'
  | 'pdf-split'
  | 'pdf-compress'
  | 'img-to-pdf'
  | 'pdf-to-img'
  | 'pdf-extract'
  | 'pdf-rotate'
  | 'img-compress'
  | 'img-resize'
  | 'img-crop'
  | 'img-convert'
  | 'img-presets'
  | 'img-strip-exif'
  | 'text-words'
  | 'text-chars'
  | 'text-spell'
  | 'text-case'
  | 'text-clean'
  | 'text-random'
  | 'calc-basic'
  | 'calc-scientific'
  | 'calc-percent'
  | 'calc-discount'
  | 'calc-tip'
  | 'calc-bmi'
  | 'conv-units'
  | 'conv-temp'
  | 'conv-length'
  | 'conv-weight'
  | 'conv-storage'
  | 'conv-currency'
  | 'dig-qr-gen'
  | 'dig-qr-read'
  | 'dig-password'
  | 'dig-random'
  | 'dig-stopwatch'
  | 'dig-timer'
  | 'dig-calendar'
  | 'prod-todo'
  | 'prod-notes'
  | 'prod-listgen'
  | 'prod-ideas'
  | 'prod-pomodoro';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface CategoryMeta {
  id: CategoryId;
  title: LocalizedText;
  description: LocalizedText;
  accentBg: string;
  accentText: string;
  darkAccentBg: string;
  darkAccentText: string;
  iconName: string;
}

export interface ToolMeta {
  id: ToolId;
  category: CategoryId;
  name: LocalizedText;
  shortDesc: LocalizedText;
  instructions: LocalizedText;
  keywords: string[];
  popular?: boolean;
  isNew?: boolean;
  iconName: string;
}

export interface HistoryItem {
  id: string;
  toolId: ToolId;
  actionSummary: string;
  timestamp: number;
}

export interface OptionalUserProfile {
  name: string;
  email: string;
  createdAt: number;
  syncPreference: 'local-only' | 'cloud-ready';
}

export interface AdPreferences {
  allowDiscreetAds: boolean;
  unlockedProTheme: boolean;
}
