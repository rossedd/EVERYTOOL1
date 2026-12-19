import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Grid,
  Heart,
  HelpCircle,
  History,
  Home,
  Layers,
  Monitor,
  Moon,
  Search,
  Settings,
  Shield,
  Sparkles,
  Sun,
  Trash2,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import { CATEGORIES, TOOLS, getCategoryById, getToolById, searchTools } from './data/tools';
import {
  getCategoriesPath,
  getHomePath,
  getTabPath,
  getToolPath,
  parseRoute,
} from './data/seoRoutes';
import { CATEGORY_GUIDES, HOME_FAQS } from './data/seoGuides';
import { translations } from './i18n/translations';
import { useAppState } from './hooks/useAppState';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import type { CategoryId, Language, NavTab, ThemeMode, ToolId } from './types';
import { ZyvoriaLogo } from './components/Logo';
import { ToolIcon } from './components/IconMap';
import { ToolCard } from './components/ToolCard';
import { PWAInstallButton } from './components/PWAInstallButton';
import { AdSlot } from './components/AdSlot';
import { SeoHead } from './components/SeoHead';
import { PrivacyConsentBanner } from './components/PrivacyConsentBanner';

const ToolWorkspace = lazy(() =>
  import('./components/ToolWorkspace').then((m) => ({ default: m.ToolWorkspace }))
);
const SettingsView = lazy(() =>
  import('./components/SettingsView').then((m) => ({ default: m.SettingsView }))
);
const LegalPageView = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.LegalPageView }))
);

const QUICK_SEARCH_EXAMPLES = {
  es: ['Word a PDF', 'Reducir peso de foto', 'Convertir dólares', 'Unir documentos', 'Crear QR'],
  en: ['Word to PDF', 'Compress photo', 'Convert dollars', 'Merge documents', 'Create QR'],
};

export default function App() {
  const initialRoute = useMemo(() => {
    if (typeof window === 'undefined') {
      return {
        lang: 'es' as Language,
        tab: 'home' as NavTab,
        category: 'all' as const,
        toolId: null,
        isMatched: true,
      };
    }
    return parseRoute(window.location.pathname, 'es');
  }, []);

  const {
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
  } = useAppState(initialRoute.isMatched ? initialRoute.lang : undefined);

  const [consentDismissed, setConsentDismissed] = useState(false);
  const [consentModalForced, setConsentModalForced] = useState(false);
  const showConsentBanner = consentModalForced || (consent === 'unset' && !consentDismissed);

  const isOnline = useOnlineStatus();

  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialRoute.category
  );
  const [activeToolId, setActiveToolId] = useState<ToolId | null>(initialRoute.toolId);
  const [searchQuery, setSearchQuery] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') || '';
  });

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRoute(window.location.pathname, lang);
      if (parsed.isMatched && parsed.lang !== lang) {
        setLang(parsed.lang);
      }
      setActiveTab(parsed.tab);
      setSelectedCategory(parsed.category);
      setActiveToolId(parsed.toolId);
      const q = new URLSearchParams(window.location.search).get('q') || '';
      setSearchQuery(q);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [lang, setLang]);

  const t = translations[lang];

  const pushPath = useCallback((targetPath: string) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== targetPath || window.location.search) {
      window.history.pushState({}, '', targetPath);
    }
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      fn();
    }
  };

  const openTool = (id: ToolId) => {
    setActiveToolId(id);
    recordToolOpen(id);
    recordHistoryAction(id, t.history.openedTool);
    pushPath(getToolPath(id, lang));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTab = (tab: NavTab, categoryOverride?: CategoryId | 'all') => {
    const nextCat =
      categoryOverride !== undefined
        ? categoryOverride
        : tab === 'categories'
        ? selectedCategory
        : 'all';
    if (categoryOverride !== undefined) {
      setSelectedCategory(categoryOverride);
    }
    setActiveToolId(null);
    setActiveTab(tab);
    pushPath(getTabPath(tab, lang, nextCat));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectCategory = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    setActiveToolId(null);
    setActiveTab('categories');
    pushPath(getCategoriesPath(lang, cat));
  };

  const switchLanguage = (nextLang: Language) => {
    if (nextLang === lang) return;
    setLang(nextLang);
    if (activeToolId) {
      pushPath(getToolPath(activeToolId, nextLang));
    } else if (activeTab === 'not-found') {
      setActiveTab('home');
      pushPath(getHomePath(nextLang));
    } else {
      pushPath(getTabPath(activeTab, nextLang, selectedCategory));
    }
  };

  const handleToolAction = useCallback(
    (summary: string) => {
      if (activeToolId) {
        recordHistoryAction(activeToolId, summary);
      }
    },
    [activeToolId, recordHistoryAction]
  );

  const handleBackFromTool = () => {
    if (activeTab === 'categories') {
      navigateTab('categories', selectedCategory);
    } else if (activeTab === 'favorites' || activeTab === 'history') {
      navigateTab(activeTab);
    } else {
      navigateTab('home');
    }
  };

  const cycleTheme = () => {
    const order: ThemeMode[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  const searchResults = useMemo(() => searchTools(searchQuery), [searchQuery]);
  const favoriteToolItems = useMemo(
    () => favorites.map((id) => getToolById(id)).filter((x): x is NonNullable<typeof x> => !!x),
    [favorites]
  );
  const recentToolItems = useMemo(
    () => recentTools.map((id) => getToolById(id)).filter((x): x is NonNullable<typeof x> => !!x),
    [recentTools]
  );
  const popularTools = useMemo(() => TOOLS.filter((tool) => tool.popular), []);
  const newTools = useMemo(() => TOOLS.filter((tool) => tool.isNew), []);

  const filteredCategoryTools = useMemo(() => {
    if (selectedCategory === 'all') return TOOLS;
    return TOOLS.filter((tool) => tool.category === selectedCategory);
  }, [selectedCategory]);

  const activeCategoryMeta =
    selectedCategory !== 'all' ? getCategoryById(selectedCategory) : undefined;

  const welcomeMessage = profile?.name
    ? lang === 'es'
      ? `¡Hola, ${profile.name}! ${t.home.welcomePrefix}`
      : `Hi, ${profile.name}! ${t.home.welcomePrefix}`
    : t.home.welcomePrefix;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-[#242336] dark:bg-[#111114] dark:text-white transition-colors duration-150">
      <SeoHead lang={lang} tab={activeTab} category={selectedCategory} toolId={activeToolId} />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 h-14 md:h-16 border-b border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF]/92 dark:bg-[#1D1D24]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 md:gap-8">
          <a
            href={getHomePath(lang)}
            onClick={(e) => handleLinkClick(e, () => navigateTab('home'))}
            className="text-lg font-extrabold tracking-tight font-display text-[#242336] dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <ZyvoriaLogo size={32} className="shrink-0 shadow-sm rounded-lg" />
            <span>Zyvoria</span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {(
              [
                { id: 'home', label: t.nav.home },
                { id: 'categories', label: t.nav.categories },
                { id: 'favorites', label: t.nav.favorites },
                { id: 'history', label: t.nav.history },
                { id: 'settings', label: t.nav.settings },
              ] as const
            ).map((item) => {
              const active = !activeToolId && activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={getTabPath(item.id, lang, item.id === 'categories' ? selectedCategory : 'all')}
                  onClick={(e) => handleLinkClick(e, () => navigateTab(item.id))}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'border-[#7652D6] text-[#7652D6] dark:border-[#A78BFA] dark:text-[#A78BFA] font-semibold'
                      : 'border-transparent text-[#626477] dark:text-[#C4C4D0] hover:text-[#242336] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton lang={lang} compact />
            <button
              type="button"
              onClick={cycleTheme}
              title={
                theme === 'light'
                  ? t.settings.themeLight
                  : theme === 'dark'
                  ? t.settings.themeDark
                  : t.settings.themeSystem
              }
              aria-label={t.settings.themeLabel}
              className="min-w-[40px] min-h-[40px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#272731] text-[#242336] dark:text-white hover:border-[#7652D6] dark:hover:border-[#A78BFA] flex items-center justify-center transition-colors shrink-0"
            >
              {theme === 'light' ? (
                <Sun className="w-4 h-4 text-[#7652D6]" />
              ) : theme === 'dark' ? (
                <Moon className="w-4 h-4 text-[#5EEAD4]" />
              ) : (
                <Monitor className="w-4 h-4 text-[#397BFA] dark:text-[#60A5FA]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => switchLanguage(lang === 'es' ? 'en' : 'es')}
              className="min-h-[40px] px-3 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#272731] text-xs font-bold text-[#242336] dark:text-white hover:border-[#7652D6] dark:hover:border-[#A78BFA] whitespace-nowrap shrink-0 transition-colors"
              aria-label="Switch language"
            >
              {lang === 'es' ? 'ES · EN' : 'EN · ES'}
            </button>
          </div>
        </div>
      </header>

      {/* Offline Banner */}
      {!isOnline && (
        <div className="bg-[#FF8066] text-[#242336] text-xs font-semibold px-4 py-2 flex items-center justify-center gap-2">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>{t.common.offlineBanner}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
        {activeToolId ? (
          <Suspense
            fallback={
              <div className="max-w-3xl mx-auto rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-8 text-center text-sm text-[#626477] dark:text-[#C4C4D0]">
                {t.common.processing}
              </div>
            }
          >
            <ToolWorkspace
              toolId={activeToolId}
              lang={lang}
              isFavorite={favorites.includes(activeToolId)}
              adsEnabled={adPrefs.allowDiscreetAds && consent === 'accepted'}
              consent={consent}
              onBack={handleBackFromTool}
              onToggleFavorite={toggleFavorite}
              onAction={handleToolAction}
              onOpenSettings={() => navigateTab('settings')}
              onOpenTool={openTool}
              onOpenCategory={(cat) => navigateTab('categories', cat)}
              onGoHome={() => navigateTab('home')}
            />
          </Suspense>
        ) : activeTab === 'home' ? (
          <div className="space-y-9">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] shadow-[0_10px_36px_-12px_rgba(36,35,54,0.08)] dark:shadow-[0_10px_36px_-12px_rgba(0,0,0,0.45)] p-5 sm:p-8 lg:p-9">
              {/* Subtle Multi-Color Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-gradient-to-br from-[#7652D6]/14 via-[#397BFA]/12 to-[#43C6B7]/14 dark:from-[#A78BFA]/12 dark:via-[#60A5FA]/10 dark:to-[#5EEAD4]/12 blur-2xl"
              />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-8 space-y-5">
                  {/* Balanced 4-Segment Geometric Accent Bar */}
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-1.5 w-10 rounded-full bg-[#7652D6] dark:bg-[#A78BFA]" />
                    <span className="h-1.5 w-6 rounded-full bg-[#397BFA] dark:bg-[#60A5FA]" />
                    <span className="h-1.5 w-4 rounded-full bg-[#43C6B7] dark:bg-[#5EEAD4]" />
                    <span className="h-1.5 w-3 rounded-full bg-[#EF75B5] dark:bg-[#F472B6]" />
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs sm:text-sm font-bold text-[#7652D6] dark:text-[#A78BFA]">
                      {welcomeMessage}
                    </p>
                    <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-[#242336] dark:text-white leading-[1.12] [text-wrap:balance]">
                      {t.home.heroTitle}
                    </h1>
                    <p className="text-sm sm:text-base text-[#626477] dark:text-[#C4C4D0] leading-relaxed max-w-2xl">
                      {t.home.heroSubtitle}
                    </p>
                  </div>

                  {/* Prominent Search Bar */}
                  <div className="space-y-3">
                    <div className="relative">
                      <Search className="w-5 h-5 text-[#7652D6] dark:text-[#A78BFA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.home.searchPlaceholder}
                        className="w-full min-h-[54px] pl-12 pr-11 rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] text-sm text-[#242336] dark:text-white placeholder:text-[#626477]/70 dark:placeholder:text-[#C4C4D0]/60 focus:outline-none focus:ring-2 focus:ring-[#7652D6] dark:focus:ring-[#A78BFA] transition-shadow"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#626477] hover:text-[#D64A2E] dark:text-[#C4C4D0] dark:hover:text-[#FF8066]"
                          aria-label="Clear search"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {!searchQuery && (
                      <div className="flex flex-wrap gap-2">
                        {QUICK_SEARCH_EXAMPLES[lang].map((ex) => (
                          <button
                            key={ex}
                            type="button"
                            onClick={() => setSearchQuery(ex)}
                            className="px-3 py-1.5 min-h-[36px] rounded-xl bg-[#F8F9FC] dark:bg-[#272731] border border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#7652D6] dark:hover:border-[#A78BFA] text-xs font-medium text-[#242336] dark:text-[#C4C4D0] hover:text-[#7652D6] dark:hover:text-white transition-colors"
                          >
                            {ex}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Highlight Panel (Platform Overview) */}
                {!searchQuery && (
                  <div className="lg:col-span-4 rounded-2xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4 sm:p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] p-3.5">
                        <div className="text-2xl font-extrabold font-display text-[#7652D6] dark:text-[#A78BFA] tabular-nums">
                          {TOOLS.length}
                        </div>
                        <div className="text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mt-0.5">
                          {lang === 'es' ? 'Herramientas gratis' : 'Free tools'}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] p-3.5">
                        <div className="text-2xl font-extrabold font-display text-[#397BFA] dark:text-[#60A5FA] tabular-nums">
                          {CATEGORIES.length}
                        </div>
                        <div className="text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mt-0.5">
                          {lang === 'es' ? 'Categorías útiles' : 'Core categories'}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5 text-xs text-[#626477] dark:text-[#C4C4D0]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-[#43C6B7]/15 dark:bg-[#5EEAD4]/15 text-[#0F8C7E] dark:text-[#5EEAD4] flex items-center justify-center shrink-0">
                          <Shield className="w-3.5 h-3.5" />
                        </span>
                        <span className="font-medium text-[#242336] dark:text-white">
                          {t.home.localProcessingNote}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-[#FFD166]/25 dark:bg-[#FFD166]/15 text-[#8A5A00] dark:text-[#FFD166] flex items-center justify-center shrink-0">
                          <Zap className="w-3.5 h-3.5" />
                        </span>
                        <span className="font-medium text-[#242336] dark:text-white">
                          {lang === 'es'
                            ? 'Sin cuentas ni límites artificiales'
                            : 'No sign-ups or artificial limits'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-[#EF75B5]/15 dark:bg-[#F472B6]/15 text-[#B8327B] dark:text-[#F472B6] flex items-center justify-center shrink-0">
                          <Layers className="w-3.5 h-3.5" />
                        </span>
                        <span className="font-medium text-[#242336] dark:text-white">
                          {lang === 'es'
                            ? 'PDF, Office, fotos, cálculo y más'
                            : 'PDF, Office, images, math & more'}
                        </span>
                      </div>
                    </div>

                    <a
                      href={getCategoriesPath(lang, 'all')}
                      onClick={(e) => handleLinkClick(e, () => navigateTab('categories', 'all'))}
                      className="w-full min-h-[44px] px-4 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <span>{lang === 'es' ? 'Explorar catálogo completo' : 'Explore full catalog'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>

              {/* Live Search Results */}
              {searchQuery.trim() && (
                <div className="relative pt-6 mt-6 border-t border-[#E5E7F0] dark:border-[#2D2D38] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#242336] dark:text-white">
                      {t.home.searchResults} ({searchResults.length})
                    </span>
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="rounded-2xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-5 text-center space-y-1">
                      <p className="text-sm font-semibold text-[#242336] dark:text-white">
                        {t.home.noResults}
                      </p>
                      <p className="text-xs text-[#626477] dark:text-[#C4C4D0]">
                        {t.home.trySearching}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {searchResults.map((tool) => (
                        <ToolCard
                          key={tool.id}
                          tool={tool}
                          lang={lang}
                          isFavorite={favorites.includes(tool.id)}
                          onOpen={openTool}
                          onToggleFavorite={toggleFavorite}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Quick Access */}
            {!searchQuery.trim() && (
              <section className="space-y-3.5">
                <h2 className="text-base sm:text-lg font-extrabold text-[#242336] dark:text-white">
                  {t.home.quickAccessSection}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {popularTools.slice(0, 6).map((tool) => {
                    const cat = getCategoryById(tool.category);
                    return (
                      <a
                        key={tool.id}
                        href={getToolPath(tool.id, lang)}
                        onClick={(e) => handleLinkClick(e, () => openTool(tool.id))}
                        className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] shadow-[0_2px_10px_-2px_rgba(36,35,54,0.04)] hover:shadow-[0_10px_24px_-8px_rgba(118,82,214,0.16)] hover:-translate-y-0.5 hover:border-[#7652D6]/50 dark:hover:border-[#A78BFA]/55 active:scale-[0.98] p-4 flex flex-col items-start gap-3 text-left transition-all"
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-150 group-hover:scale-105 ${
                            cat
                              ? `${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`
                              : 'bg-[#7652D6]/12 text-[#7652D6] dark:bg-[#A78BFA]/15 dark:text-[#A78BFA]'
                          }`}
                        >
                          <ToolIcon name={tool.iconName} className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-[#242336] dark:text-white line-clamp-2 leading-snug">
                          {tool.name[lang]}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Favorites */}
            {!searchQuery.trim() && favoriteToolItems.length > 0 && (
              <section className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#242336] dark:text-white">
                    {t.home.favoritesSection}
                  </h2>
                  <a
                    href={getTabPath('favorites', lang)}
                    onClick={(e) => handleLinkClick(e, () => navigateTab('favorites'))}
                    className="text-xs font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline min-h-[36px] inline-flex items-center"
                  >
                    {t.home.viewAll}
                  </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {favoriteToolItems.slice(0, 4).map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      lang={lang}
                      isFavorite={true}
                      onOpen={openTool}
                      onToggleFavorite={toggleFavorite}
                      compact
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Recently Used */}
            {!searchQuery.trim() && recentToolItems.length > 0 && (
              <section className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#242336] dark:text-white">
                    {t.home.recentSection}
                  </h2>
                  <a
                    href={getTabPath('history', lang)}
                    onClick={(e) => handleLinkClick(e, () => navigateTab('history'))}
                    className="text-xs font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline min-h-[36px] inline-flex items-center"
                  >
                    {t.home.viewAll}
                  </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {recentToolItems.slice(0, 4).map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      lang={lang}
                      isFavorite={favorites.includes(tool.id)}
                      onOpen={openTool}
                      onToggleFavorite={toggleFavorite}
                      compact
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Categories Grid */}
            {!searchQuery.trim() && (
              <section className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#242336] dark:text-white">
                    {t.home.categoriesSection}
                  </h2>
                  <a
                    href={getCategoriesPath(lang, 'all')}
                    onClick={(e) => handleLinkClick(e, () => navigateTab('categories', 'all'))}
                    className="text-xs font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline min-h-[36px] inline-flex items-center"
                  >
                    {t.home.viewAll}
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                  {CATEGORIES.map((cat) => {
                    const count = TOOLS.filter((tool) => tool.category === cat.id).length;
                    return (
                      <a
                        key={cat.id}
                        href={getCategoriesPath(lang, cat.id)}
                        onClick={(e) =>
                          handleLinkClick(e, () => navigateTab('categories', cat.id))
                        }
                        className="group text-left rounded-2xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.05)] hover:shadow-[0_12px_28px_-8px_rgba(57,123,250,0.16)] hover:-translate-y-0.5 hover:border-[#397BFA]/55 dark:hover:border-[#60A5FA]/55 active:scale-[0.99] p-4 transition-all flex items-start gap-3.5"
                      >
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`}
                        >
                          <ToolIcon name={cat.iconName} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-[15px] font-bold text-[#242336] dark:text-white truncate">
                              {cat.title[lang]}
                            </h3>
                            <span className="text-xs font-mono font-semibold text-[#626477] dark:text-[#C4C4D0] tabular-nums shrink-0">
                              {count}
                            </span>
                          </div>
                          <p className="text-xs text-[#626477] dark:text-[#C4C4D0] mt-1 line-clamp-2 leading-relaxed">
                            {cat.description[lang]}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Popular Tools */}
            {!searchQuery.trim() && (
              <section className="space-y-3.5">
                <h2 className="text-base sm:text-lg font-extrabold text-[#242336] dark:text-white">
                  {t.home.popularSection}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {popularTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      lang={lang}
                      isFavorite={favorites.includes(tool.id)}
                      onOpen={openTool}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* What's New */}
            {!searchQuery.trim() && (
              <section className="space-y-3.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#B8327B] dark:text-[#F472B6]" />
                  <h2 className="text-base sm:text-lg font-extrabold text-[#242336] dark:text-white">
                    {t.home.whatsNewSection}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {newTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      lang={lang}
                      isFavorite={favorites.includes(tool.id)}
                      onOpen={openTool}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Home FAQs */}
            {!searchQuery.trim() && (
              <section className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.04)] p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#397BFA] dark:text-[#60A5FA] shrink-0" />
                  <h2 className="text-base sm:text-lg font-extrabold text-[#242336] dark:text-white">
                    {lang === 'es'
                      ? 'Preguntas frecuentes sobre Zyvoria'
                      : 'Frequently Asked Questions about Zyvoria'}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                  {HOME_FAQS.map((faq, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4 space-y-1.5"
                    >
                      <h3 className="text-xs sm:text-sm font-bold text-[#242336] dark:text-white leading-snug">
                        {faq.q[lang]}
                      </h3>
                      <p className="text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
                        {faq.a[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Privacy Footer Strip + Non-intrusive Reserved AdSense Container */}
            <div className="space-y-4 pt-2">
              <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] px-5 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-[#626477] dark:text-[#C4C4D0]">
                  <Shield className="w-4 h-4 text-[#0F8C7E] dark:text-[#5EEAD4] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? `${TOOLS.length} herramientas gratuitas · Procesamiento local en tu dispositivo`
                      : `${TOOLS.length} free tools · On-device local processing`}
                  </span>
                </div>
                <span className="text-xs font-mono font-semibold text-[#626477] dark:text-[#C4C4D0] tabular-nums shrink-0">
                  {TOOLS.length} / {TOOLS.length}
                </span>
              </div>

              <AdSlot
                lang={lang}
                enabled={adPrefs.allowDiscreetAds && consent === 'accepted'}
                consent={consent}
                onOpenSettings={() => navigateTab('settings')}
              />
            </div>
          </div>
        ) : activeTab === 'categories' ? (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-[#242336] dark:text-white">
                {activeCategoryMeta ? activeCategoryMeta.title[lang] : t.categories.title}
              </h1>
              <p className="text-sm text-[#626477] dark:text-[#C4C4D0] mt-1">
                {activeCategoryMeta ? activeCategoryMeta.description[lang] : t.categories.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <a
                href={getCategoriesPath(lang, 'all')}
                onClick={(e) => handleLinkClick(e, () => selectCategory('all'))}
                className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border inline-flex items-center transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#7652D6] text-white border-[#7652D6]'
                    : 'bg-[#FFFFFF] dark:bg-[#1D1D24] border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0] hover:border-[#7652D6]/50'
                }`}
              >
                {t.categories.all} ({TOOLS.length})
              </a>
              {CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={getCategoriesPath(lang, cat.id)}
                  onClick={(e) => handleLinkClick(e, () => selectCategory(cat.id))}
                  className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border inline-flex items-center transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#7652D6] text-white border-[#7652D6]'
                      : 'bg-[#FFFFFF] dark:bg-[#1D1D24] border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0] hover:border-[#7652D6]/50'
                  }`}
                >
                  {cat.title[lang]}
                </a>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredCategoryTools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  lang={lang}
                  isFavorite={favorites.includes(tool.id)}
                  onOpen={openTool}
                  onToggleFavorite={toggleFavorite}
                  showCategory={selectedCategory === 'all'}
                />
              ))}
            </div>

            {selectedCategory !== 'all' && CATEGORY_GUIDES[selectedCategory] && (
              <section className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-5 sm:p-6 space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-[#242336] dark:text-white">
                  {lang === 'es'
                    ? `Sobre ${activeCategoryMeta?.title.es}`
                    : `About ${activeCategoryMeta?.title.en}`}
                </h2>
                <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
                  {CATEGORY_GUIDES[selectedCategory].intro[lang]}
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-[#626477] dark:text-[#C4C4D0]">
                  {CATEGORY_GUIDES[selectedCategory].highlights[lang].map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        ) : activeTab === 'favorites' ? (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-[#242336] dark:text-white">
                {t.favorites.title}
              </h1>
              <p className="text-sm text-[#626477] dark:text-[#C4C4D0] mt-1">
                {t.favorites.subtitle}
              </p>
            </div>

            {favoriteToolItems.length === 0 ? (
              <div className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-10 text-center space-y-3">
                <Heart className="w-10 h-10 text-[#FF8066]/65 mx-auto" />
                <h2 className="text-base font-bold text-[#242336] dark:text-white">
                  {t.favorites.emptyTitle}
                </h2>
                <p className="text-xs text-[#626477] dark:text-[#C4C4D0] max-w-sm mx-auto">
                  {t.favorites.emptyDesc}
                </p>
                <a
                  href={getCategoriesPath(lang, 'all')}
                  onClick={(e) => handleLinkClick(e, () => navigateTab('categories', 'all'))}
                  className="mt-2 min-h-[44px] px-5 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold inline-flex items-center transition-colors"
                >
                  {t.favorites.browseTools}
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {favoriteToolItems.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    lang={lang}
                    isFavorite={true}
                    onOpen={openTool}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'history' ? (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-[#242336] dark:text-white">
                  {t.history.title}
                </h1>
                <p className="text-sm text-[#626477] dark:text-[#C4C4D0] mt-1">
                  {t.history.subtitle}
                </p>
              </div>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={clearHistory}
                  className="min-h-[40px] px-3.5 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-semibold text-[#D64A2E] dark:text-[#FF8066] hover:bg-[#FF8066]/10 inline-flex items-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.history.clearAll}</span>
                </button>
              )}
            </div>

            {consent === 'essential-only' && (
              <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#626477] dark:text-[#C4C4D0]">
                  {lang === 'es'
                    ? 'El historial local está en pausa porque elegiste "Solo esenciales".'
                    : 'Local usage history is paused while "Essential only" privacy mode is active.'}
                </p>
                <button
                  type="button"
                  onClick={() => setConsentModalForced(true)}
                  className="text-xs font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline"
                >
                  {lang === 'es' ? 'Preferencias de privacidad' : 'Privacy preferences'}
                </button>
              </div>
            )}

            {history.length === 0 ? (
              <div className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-10 text-center space-y-2">
                <Clock className="w-10 h-10 text-[#0F8C7E]/65 dark:text-[#5EEAD4]/65 mx-auto" />
                <h2 className="text-base font-bold text-[#242336] dark:text-white">
                  {t.history.emptyTitle}
                </h2>
                <p className="text-xs text-[#626477] dark:text-[#C4C4D0] max-w-sm mx-auto">
                  {t.history.emptyDesc}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
                {history.map((entry) => {
                  const tool = getToolById(entry.toolId);
                  if (!tool) return null;
                  const cat = getCategoryById(tool.category);
                  return (
                    <a
                      key={entry.id}
                      href={getToolPath(tool.id, lang)}
                      onClick={(e) => handleLinkClick(e, () => openTool(tool.id))}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8F9FC] dark:hover:bg-[#272731] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            cat
                              ? `${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`
                              : 'bg-[#7652D6]/12 text-[#7652D6] dark:bg-[#A78BFA]/15 dark:text-[#A78BFA]'
                          }`}
                        >
                          <ToolIcon name={tool.iconName} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#242336] dark:text-white truncate">
                            {tool.name[lang]}
                          </p>
                          <p className="text-xs text-[#626477] dark:text-[#C4C4D0] truncate">
                            {entry.actionSummary}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] text-[#626477] dark:text-[#C4C4D0] tabular-nums shrink-0">
                        {new Date(entry.timestamp).toLocaleTimeString(
                          lang === 'es' ? 'es-ES' : 'en-US',
                          { hour: '2-digit', minute: '2-digit' }
                        )}
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        ) : activeTab === 'privacy' ||
          activeTab === 'cookies' ||
          activeTab === 'terms' ||
          activeTab === 'about' ||
          activeTab === 'contact' ||
          activeTab === 'not-found' ? (
          <Suspense
            fallback={
              <div className="max-w-3xl mx-auto rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-8 text-center text-sm text-[#626477] dark:text-[#C4C4D0]">
                {t.common.processing}
              </div>
            }
          >
            <LegalPageView
              tab={activeTab}
              lang={lang}
              onNavigateTab={navigateTab}
              onOpenConsentPreferences={() => setConsentModalForced(true)}
            />
          </Suspense>
        ) : (
          <Suspense
            fallback={
              <div className="max-w-3xl mx-auto rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-8 text-center text-sm text-[#626477] dark:text-[#C4C4D0]">
                {t.common.processing}
              </div>
            }
          >
            <SettingsView
              lang={lang}
              theme={theme}
              profile={profile}
              adPrefs={adPrefs}
              consent={consent}
              onSetLang={switchLanguage}
              onSetTheme={setTheme}
              onSaveProfile={saveProfile}
              onUpdateAdPrefs={updateAdPrefs}
              onOpenConsentPreferences={() => setConsentModalForced(true)}
              onClearLocalData={clearAllLocalData}
            />
          </Suspense>
        )}
      </main>

      {/* Permanent Global Accessible Footer */}
      <footer className="border-t border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] pb-20 md:pb-8 pt-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <ZyvoriaLogo size={28} className="rounded-lg shrink-0" />
                <span className="text-base font-extrabold tracking-tight font-display text-[#242336] dark:text-white">
                  Zyvoria
                </span>
              </div>
              <p className="text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed max-w-md">
                {lang === 'es'
                  ? 'Tus herramientas digitales, todo en un solo lugar: 48 utilidades para documentos, PDF, imágenes, texto, cálculo y productividad directamente en tu navegador.'
                  : 'Your digital tools, all in one place: 48 utilities for documents, PDF, images, text, math, and productivity running locally in your browser.'}
              </p>
              <p className="text-xs text-[#626477] dark:text-[#C4C4D0]">
                {lang === 'es' ? 'Contacto:' : 'Contact:'}{' '}
                <a
                  href="mailto:rossed.art@gmail.com"
                  className="font-semibold text-[#7652D6] dark:text-[#A78BFA] hover:underline"
                >
                  rossed.art@gmail.com
                </a>
              </p>
            </div>

            <div className="md:col-span-4 space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#242336] dark:text-white">
                {lang === 'es' ? 'Categorías' : 'Categories'}
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                {CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <a
                      href={getCategoriesPath(lang, cat.id)}
                      onClick={(e) => handleLinkClick(e, () => navigateTab('categories', cat.id))}
                      className="text-[#626477] dark:text-[#C4C4D0] hover:text-[#7652D6] dark:hover:text-[#A78BFA] transition-colors"
                    >
                      {cat.title[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#242336] dark:text-white">
                {lang === 'es' ? 'Información legal' : 'Legal & Info'}
              </h2>
              <ul className="space-y-1.5 text-xs">
                {(
                  [
                    { id: 'about', label: lang === 'es' ? 'Acerca de Zyvoria' : 'About Zyvoria' },
                    { id: 'contact', label: lang === 'es' ? 'Contacto' : 'Contact' },
                    { id: 'privacy', label: lang === 'es' ? 'Política de privacidad' : 'Privacy Policy' },
                    { id: 'cookies', label: lang === 'es' ? 'Política de cookies' : 'Cookie Policy' },
                    { id: 'terms', label: lang === 'es' ? 'Condiciones de uso' : 'Terms of Use' },
                  ] as const
                ).map((item) => (
                  <li key={item.id}>
                    <a
                      href={getTabPath(item.id, lang)}
                      onClick={(e) => handleLinkClick(e, () => navigateTab(item.id))}
                      className="text-[#626477] dark:text-[#C4C4D0] hover:text-[#7652D6] dark:hover:text-[#A78BFA] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setConsentModalForced(true)}
                    className="text-[#7652D6] dark:text-[#A78BFA] font-semibold hover:underline text-left"
                  >
                    {lang === 'es' ? 'Preferencias de privacidad' : 'Privacy preferences'}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E7F0]/70 dark:border-[#2D2D38] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#626477] dark:text-[#C4C4D0]">
            <span>
              © {new Date().getFullYear()} Zyvoria · https://zyvoria.ai.studio/
            </span>
            <span>
              {lang === 'es'
                ? '48 herramientas digitales gratuitas · Sin registro'
                : '48 free digital tools · No sign-up required'}
            </span>
          </div>
        </div>
      </footer>

      <PrivacyConsentBanner
        lang={lang}
        visible={showConsentBanner}
        onSelect={(choice) => {
          setConsent(choice);
          setConsentModalForced(false);
          setConsentDismissed(true);
        }}
        onDismiss={() => {
          setConsentDismissed(true);
          setConsentModalForced(false);
        }}
        onOpenCookies={() => {
          setConsentModalForced(false);
          navigateTab('cookies');
        }}
        onOpenPrivacy={() => {
          setConsentModalForced(false);
          navigateTab('privacy');
        }}
      />

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Primary Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 dark:bg-[#1D1D24]/95 backdrop-blur-md border-t border-[#E5E7F0] dark:border-[#2D2D38] pb-safe"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {(
            [
              { id: 'home', label: t.nav.home, Icon: Home },
              { id: 'categories', label: t.nav.categories, Icon: Grid },
              { id: 'favorites', label: t.nav.favorites, Icon: Heart },
              { id: 'history', label: t.nav.history, Icon: History },
              { id: 'settings', label: t.nav.settings, Icon: Settings },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = !activeToolId && activeTab === id;
            return (
              <a
                key={id}
                href={getTabPath(id, lang, id === 'categories' ? selectedCategory : 'all')}
                onClick={(e) => handleLinkClick(e, () => navigateTab(id))}
                className={`h-full flex flex-col items-center justify-center gap-1 transition-colors ${
                  active
                    ? 'text-[#7652D6] dark:text-[#A78BFA]'
                    : 'text-[#626477] dark:text-[#C4C4D0]'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'scale-105' : ''}`} />
                <span className="text-[10px] font-semibold tracking-tight truncate max-w-[68px]">
                  {label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
