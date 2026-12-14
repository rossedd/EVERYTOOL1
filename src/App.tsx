import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Grid,
  Heart,
  HelpCircle,
  History,
  Home,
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
import { EverytoolLogo } from './components/Logo';
import { ToolIcon } from './components/IconMap';
import { ToolCard } from './components/ToolCard';
import { PWAInstallButton } from './components/PWAInstallButton';
import { AdSlot } from './components/AdSlot';
import { SeoHead } from './components/SeoHead';

const ToolWorkspace = lazy(() =>
  import('./components/ToolWorkspace').then((m) => ({ default: m.ToolWorkspace }))
);
const SettingsView = lazy(() =>
  import('./components/SettingsView').then((m) => ({ default: m.SettingsView }))
);

const QUICK_SEARCH_EXAMPLES = {
  es: ['Word a PDF', 'Reducir peso de foto', 'Convertir dólares', 'Unir documentos', 'Crear QR'],
  en: ['Word to PDF', 'Compress photo', 'Convert dollars', 'Merge documents', 'Create QR'],
};

export default function App() {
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
    clearAllLocalData,
  } = useAppState();

  const isOnline = useOnlineStatus();

  const initialRoute = useMemo(() => {
    if (typeof window === 'undefined') {
      return { lang, tab: 'home' as NavTab, category: 'all' as const, toolId: null, isMatched: true };
    }
    return parseRoute(window.location.pathname, lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialRoute.category
  );
  const [activeToolId, setActiveToolId] = useState<ToolId | null>(initialRoute.toolId);
  const [searchQuery, setSearchQuery] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') || '';
  });

  // Ensure URL-defined language wins on direct deep-link visit
  useEffect(() => {
    if (initialRoute.isMatched && initialRoute.lang !== lang) {
      setLang(initialRoute.lang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Support browser Back/Forward navigation across all routes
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
    } else {
      pushPath(getTabPath(activeTab, nextLang, selectedCategory));
    }
  };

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
    <div className="min-h-screen flex flex-col bg-[#F7F8FC] text-[#263653] dark:bg-[#121A2B] dark:text-white transition-colors duration-150">
      <SeoHead lang={lang} tab={activeTab} category={selectedCategory} toolId={activeToolId} />

      {/* Header with EVERYTOOL Logo, Nav Links (Desktop), Language & Theme */}
      <header className="sticky top-0 z-30 h-14 md:h-16 border-b border-slate-200/80 dark:border-[#2F4164] bg-white/92 dark:bg-[#1D2942]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand Wordmark + Custom Geometric Logo */}
          <a
            href={getHomePath(lang)}
            onClick={(e) => handleLinkClick(e, () => navigateTab('home'))}
            className="text-lg font-extrabold tracking-tight font-display text-[#263653] dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <EverytoolLogo size={30} className="shrink-0 shadow-sm rounded-lg" />
            <span>EVERYTOOL</span>
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 text-sm font-medium">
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
                      ? 'border-[#7957E8] text-[#7957E8] dark:border-[#20C9C3] dark:text-[#20C9C3] font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#263653] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher, Convenient Theme Quick-Switch & Install */}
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
              className="min-w-[40px] min-h-[40px] rounded-xl border border-slate-200 dark:border-[#2F4164] bg-white dark:bg-[#263653] text-[#263653] dark:text-white hover:border-[#7957E8] dark:hover:border-[#20C9C3] flex items-center justify-center transition-colors shrink-0"
            >
              {theme === 'light' ? (
                <Sun className="w-4 h-4 text-[#7957E8]" />
              ) : theme === 'dark' ? (
                <Moon className="w-4 h-4 text-[#20C9C3]" />
              ) : (
                <Monitor className="w-4 h-4 text-[#7957E8] dark:text-[#20C9C3]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => switchLanguage(lang === 'es' ? 'en' : 'es')}
              className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-[#2F4164] bg-white dark:bg-[#263653] text-xs font-bold text-[#263653] dark:text-white hover:border-[#7957E8] dark:hover:border-[#20C9C3] whitespace-nowrap shrink-0 transition-colors"
              aria-label="Switch language"
            >
              {lang === 'es' ? 'ES · EN' : 'EN · ES'}
            </button>
          </div>
        </div>
      </header>

      {/* Real Connectivity Offline Banner */}
      {!isOnline && (
        <div className="bg-[#FF718B] text-white text-xs font-medium px-4 py-2 flex items-center justify-center gap-2">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>{t.common.offlineBanner}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12">
        {activeToolId ? (
          <Suspense
            fallback={
              <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                {t.common.processing}
              </div>
            }
          >
            <ToolWorkspace
              toolId={activeToolId}
              lang={lang}
              isFavorite={favorites.includes(activeToolId)}
              adsEnabled={adPrefs.allowDiscreetAds}
              onBack={handleBackFromTool}
              onToggleFavorite={toggleFavorite}
              onAction={(summary) => recordHistoryAction(activeToolId, summary)}
              onOpenSettings={() => navigateTab('settings')}
              onOpenTool={openTool}
              onOpenCategory={(cat) => navigateTab('categories', cat)}
              onGoHome={() => navigateTab('home')}
            />
          </Suspense>
        ) : activeTab === 'home' ? (
          <div className="space-y-8">
            {/* 4 & 5 & 6: Welcome Message, Main Headline & Prominent Search */}
            <section className="relative overflow-hidden rounded-3xl bg-white dark:bg-[#1D2942] border border-slate-200/80 dark:border-[#2F4164] shadow-[0_6px_24px_-8px_rgba(38,54,83,0.08)] p-5 sm:p-8 space-y-5">
              {/* Subtle brand accent bar at top */}
              <div
                aria-hidden="true"
                className="h-1 w-24 rounded-full bg-gradient-to-r from-[#7957E8] via-[#20C9C3] to-[#FF718B]"
              />

              <div className="max-w-2xl space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-[#7957E8] dark:text-[#20C9C3]">
                  {welcomeMessage}
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#263653] dark:text-white [text-wrap:balance]">
                  {t.home.heroTitle}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.home.heroSubtitle}
                </p>
              </div>

              {/* Prominent Search Bar */}
              <div className="space-y-3">
                <div className="relative">
                  <Search className="w-5 h-5 text-[#7957E8] dark:text-[#20C9C3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.home.searchPlaceholder}
                    className="w-full min-h-[52px] pl-12 pr-11 rounded-2xl border border-slate-200 dark:border-[#344970] bg-[#F7F8FC] dark:bg-[#131C2F] text-sm text-[#263653] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7957E8] dark:focus:ring-[#20C9C3]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-[#FF718B]"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Quick search intent examples */}
                {!searchQuery && (
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SEARCH_EXAMPLES[lang].map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => setSearchQuery(ex)}
                        className="px-3 py-1.5 min-h-[36px] rounded-xl bg-[#F7F8FC] dark:bg-[#263653] border border-slate-200/80 dark:border-[#344970] hover:border-[#7957E8] dark:hover:border-[#20C9C3] text-xs font-medium text-[#263653] dark:text-slate-200 transition-colors"
                      >
                        {ex}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Live Search Results */}
              {searchQuery.trim() && (
                <div className="pt-2 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#263653] dark:text-white">
                      {t.home.searchResults} ({searchResults.length})
                    </span>
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="rounded-2xl bg-[#F7F8FC] dark:bg-[#131C2F] p-5 text-center space-y-1">
                      <p className="text-sm font-medium text-[#263653] dark:text-white">
                        {t.home.noResults}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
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

            {/* 7. Quick Access to Popular Tools */}
            {!searchQuery.trim() && (
              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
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
                        className="group rounded-2xl bg-white dark:bg-[#1D2942] border border-slate-200/80 dark:border-[#2F4164] shadow-[0_2px_8px_-2px_rgba(38,54,83,0.05)] hover:border-[#7957E8]/50 dark:hover:border-[#20C9C3]/60 active:scale-[0.98] p-3.5 flex flex-col items-start gap-2.5 text-left transition-all"
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-150 group-hover:scale-105 ${
                            cat
                              ? `${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`
                              : 'bg-[#7957E8]/12 text-[#7957E8]'
                          }`}
                        >
                          <ToolIcon name={tool.iconName} className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-[#263653] dark:text-white line-clamp-2 leading-snug">
                          {tool.name[lang]}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 8. Favorites Section */}
            {!searchQuery.trim() && favoriteToolItems.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
                    {t.home.favoritesSection}
                  </h2>
                  <a
                    href={getTabPath('favorites', lang)}
                    onClick={(e) => handleLinkClick(e, () => navigateTab('favorites'))}
                    className="text-xs font-semibold text-[#7957E8] dark:text-[#20C9C3] hover:underline min-h-[36px] inline-flex items-center"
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

            {/* 9. Recently Used Section */}
            {!searchQuery.trim() && recentToolItems.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
                    {t.home.recentSection}
                  </h2>
                  <a
                    href={getTabPath('history', lang)}
                    onClick={(e) => handleLinkClick(e, () => navigateTab('history'))}
                    className="text-xs font-semibold text-[#7957E8] dark:text-[#20C9C3] hover:underline min-h-[36px] inline-flex items-center"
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

            {/* 10. Main Categories Grid */}
            {!searchQuery.trim() && (
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
                    {t.home.categoriesSection}
                  </h2>
                  <a
                    href={getCategoriesPath(lang, 'all')}
                    onClick={(e) => handleLinkClick(e, () => navigateTab('categories', 'all'))}
                    className="text-xs font-semibold text-[#7957E8] dark:text-[#20C9C3] hover:underline min-h-[36px] inline-flex items-center"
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
                        className="group text-left rounded-2xl bg-white dark:bg-[#1D2942] border border-slate-200/90 dark:border-[#2F4164] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.06)] hover:shadow-[0_8px_20px_-6px_rgba(121,87,232,0.16)] hover:border-[#7957E8]/50 dark:hover:border-[#20C9C3]/60 active:scale-[0.99] p-4 transition-all flex items-start gap-3.5"
                      >
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`}
                        >
                          <ToolIcon name={cat.iconName} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-[15px] font-bold text-[#263653] dark:text-white truncate">
                              {cat.title[lang]}
                            </h3>
                            <span className="text-xs font-mono text-slate-400 dark:text-slate-400 tabular-nums shrink-0">
                              {count}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                            {cat.description[lang]}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 11. Popular Tools */}
            {!searchQuery.trim() && (
              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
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

            {/* 12. What's New Section */}
            {!searchQuery.trim() && (
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#7957E8] dark:text-[#F3B7FF]" />
                  <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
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

            {/* Helpful Home FAQ Section for Visitors & Search Clarity */}
            {!searchQuery.trim() && (
              <section className="rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.05)] p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#7957E8] dark:text-[#20C9C3] shrink-0" />
                  <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
                    {lang === 'es'
                      ? 'Preguntas frecuentes sobre EVERYTOOL'
                      : 'Frequently Asked Questions about EVERYTOOL'}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                  {HOME_FAQS.map((faq, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#F7F8FC] dark:bg-[#131C2F] border border-slate-200/70 dark:border-[#2F4164] p-4 space-y-1.5"
                    >
                      <h3 className="text-xs sm:text-sm font-bold text-[#263653] dark:text-white leading-snug">
                        {faq.q[lang]}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {faq.a[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Privacy Footer Strip + Non-intrusive AdMob slot */}
            <div className="space-y-4 pt-2">
              <div className="rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] px-5 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                  <Shield className="w-4 h-4 text-[#20C9C3] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? `${TOOLS.length} herramientas gratuitas · Procesamiento local en tu dispositivo`
                      : `${TOOLS.length} free tools · On-device local processing`}
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
                  {TOOLS.length} / {TOOLS.length}
                </span>
              </div>

              <AdSlot
                lang={lang}
                enabled={adPrefs.allowDiscreetAds}
                onOpenSettings={() => navigateTab('settings')}
              />
            </div>
          </div>
        ) : activeTab === 'categories' ? (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-[#263653] dark:text-white">
                {activeCategoryMeta ? activeCategoryMeta.title[lang] : t.categories.title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {activeCategoryMeta ? activeCategoryMeta.description[lang] : t.categories.subtitle}
              </p>
            </div>

            {/* Category Filter Tabs (Crawlable Anchor Links) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <a
                href={getCategoriesPath(lang, 'all')}
                onClick={(e) => handleLinkClick(e, () => selectCategory('all'))}
                className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border inline-flex items-center transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#7957E8] text-white border-[#7957E8]'
                    : 'bg-white dark:bg-[#1D2942] border-slate-200 dark:border-[#2F4164] text-[#263653] dark:text-slate-200'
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
                      ? 'bg-[#7957E8] text-white border-[#7957E8]'
                      : 'bg-white dark:bg-[#1D2942] border-slate-200 dark:border-[#2F4164] text-[#263653] dark:text-slate-200'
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
              <section className="rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] p-5 sm:p-6 space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
                  {lang === 'es'
                    ? `Sobre ${activeCategoryMeta?.title.es}`
                    : `About ${activeCategoryMeta?.title.en}`}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {CATEGORY_GUIDES[selectedCategory].intro[lang]}
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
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
              <h1 className="text-2xl font-extrabold text-[#263653] dark:text-white">
                {t.favorites.title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {t.favorites.subtitle}
              </p>
            </div>

            {favoriteToolItems.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] p-10 text-center space-y-3">
                <Heart className="w-10 h-10 text-[#FF718B]/50 mx-auto" />
                <h2 className="text-base font-bold">{t.favorites.emptyTitle}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  {t.favorites.emptyDesc}
                </p>
                <a
                  href={getCategoriesPath(lang, 'all')}
                  onClick={(e) => handleLinkClick(e, () => navigateTab('categories', 'all'))}
                  className="mt-2 min-h-[44px] px-5 rounded-xl bg-[#7957E8] hover:bg-[#6745D6] text-white text-sm font-semibold inline-flex items-center"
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
                <h1 className="text-2xl font-extrabold text-[#263653] dark:text-white">
                  {t.history.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {t.history.subtitle}
                </p>
              </div>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={clearHistory}
                  className="min-h-[40px] px-3.5 rounded-xl border border-slate-200 dark:border-[#2F4164] text-xs font-semibold text-[#FF718B] inline-flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.history.clearAll}</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] p-10 text-center space-y-2">
                <Clock className="w-10 h-10 text-[#20C9C3]/60 mx-auto" />
                <h2 className="text-base font-bold">{t.history.emptyTitle}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  {t.history.emptyDesc}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] divide-y divide-slate-100 dark:divide-[#2F4164]">
                {history.map((entry) => {
                  const tool = getToolById(entry.toolId);
                  if (!tool) return null;
                  const cat = getCategoryById(tool.category);
                  return (
                    <a
                      key={entry.id}
                      href={getToolPath(tool.id, lang)}
                      onClick={(e) => handleLinkClick(e, () => openTool(tool.id))}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F7F8FC] dark:hover:bg-[#263653] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            cat
                              ? `${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`
                              : 'bg-[#7957E8]/12 text-[#7957E8]'
                          }`}
                        >
                          <ToolIcon name={tool.iconName} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#263653] dark:text-white truncate">
                            {tool.name[lang]}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {entry.actionSummary}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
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
        ) : (
          <Suspense
            fallback={
              <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                {t.common.processing}
              </div>
            }
          >
            <SettingsView
              lang={lang}
              theme={theme}
              profile={profile}
              adPrefs={adPrefs}
              onSetLang={switchLanguage}
              onSetTheme={setTheme}
              onSaveProfile={saveProfile}
              onUpdateAdPrefs={updateAdPrefs}
              onClearLocalData={clearAllLocalData}
            />
          </Suspense>
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (5 destinations) */}
      <nav
        aria-label="Primary Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#1D2942]/95 backdrop-blur-md border-t border-slate-200 dark:border-[#2F4164] pb-safe"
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
                    ? 'text-[#7957E8] dark:text-[#20C9C3]'
                    : 'text-slate-500 dark:text-slate-400'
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
