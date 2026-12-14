import React, { Suspense, lazy } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Heart,
  HelpCircle,
  Lightbulb,
  Shield,
} from 'lucide-react';
import type { CategoryId, Language, ToolId } from '../types';
import { getCategoryById, getToolById } from '../data/tools';
import { getCategoriesPath, getHomePath, getToolPath } from '../data/seoRoutes';
import { getToolGuide } from '../data/seoGuides';
import { translations } from '../i18n/translations';
import { ToolIcon } from './IconMap';
import { AdSlot } from './AdSlot';

const DocumentTools = lazy(() =>
  import('../tools/DocumentTools').then((m) => ({ default: m.DocumentTools }))
);
const PdfTools = lazy(() => import('../tools/PdfTools').then((m) => ({ default: m.PdfTools })));
const ImageTools = lazy(() =>
  import('../tools/ImageTools').then((m) => ({ default: m.ImageTools }))
);
const TextTools = lazy(() => import('../tools/TextTools').then((m) => ({ default: m.TextTools })));
const CalculatorTools = lazy(() =>
  import('../tools/CalculatorTools').then((m) => ({ default: m.CalculatorTools }))
);
const ConverterTools = lazy(() =>
  import('../tools/ConverterTools').then((m) => ({ default: m.ConverterTools }))
);
const DigitalTools = lazy(() =>
  import('../tools/DigitalTools').then((m) => ({ default: m.DigitalTools }))
);
const ProductivityTools = lazy(() =>
  import('../tools/ProductivityTools').then((m) => ({ default: m.ProductivityTools }))
);

interface ToolWorkspaceProps {
  toolId: ToolId;
  lang: Language;
  isFavorite: boolean;
  adsEnabled: boolean;
  onBack: () => void;
  onToggleFavorite: (id: ToolId) => void;
  onAction: (summary: string) => void;
  onOpenSettings: () => void;
  onOpenTool: (id: ToolId) => void;
  onOpenCategory: (cat: CategoryId) => void;
  onGoHome: () => void;
}

export const ToolWorkspace: React.FC<ToolWorkspaceProps> = ({
  toolId,
  lang,
  isFavorite,
  adsEnabled,
  onBack,
  onToggleFavorite,
  onAction,
  onOpenSettings,
  onOpenTool,
  onOpenCategory,
  onGoHome,
}) => {
  const tool = getToolById(toolId);
  const t = translations[lang];

  if (!tool) return null;
  const cat = getCategoryById(tool.category);
  const guide = getToolGuide(toolId);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      fn();
    }
  };

  const renderToolBody = () => {
    if (toolId.startsWith('doc-')) {
      return <DocumentTools toolId={toolId} lang={lang} onAction={onAction} />;
    }
    switch (tool.category) {
      case 'pdf':
        return <PdfTools toolId={toolId} lang={lang} onAction={onAction} />;
      case 'images':
        return <ImageTools toolId={toolId} lang={lang} onAction={onAction} />;
      case 'text':
        return <TextTools toolId={toolId} lang={lang} onAction={onAction} />;
      case 'calculators':
        return <CalculatorTools toolId={toolId} lang={lang} onAction={onAction} />;
      case 'converters':
        return <ConverterTools toolId={toolId} lang={lang} onAction={onAction} />;
      case 'digital':
        return <DigitalTools toolId={toolId} lang={lang} onAction={onAction} />;
      case 'productivity':
        return <ProductivityTools toolId={toolId} lang={lang} onAction={onAction} />;
      default:
        return null;
    }
  };

  const relatedTools = guide
    ? guide.relatedIds
        .map((id) => getToolById(id))
        .filter((x): x is NonNullable<typeof x> => !!x)
    : [];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Uniform Tool Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3.5 -ml-1 rounded-xl inline-flex items-center gap-2 text-sm font-semibold text-[#263653] dark:text-white bg-white dark:bg-[#1D2942] border border-slate-200/80 dark:border-[#2F4164] hover:border-[#7957E8] dark:hover:border-[#20C9C3] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.common.back}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(toolId)}
          aria-label={isFavorite ? t.favorites.removeFavorite : t.favorites.addFavorite}
          className={`min-h-[44px] px-3.5 rounded-xl border inline-flex items-center gap-2 text-xs font-semibold transition-colors ${
            isFavorite
              ? 'border-[#FF718B]/50 bg-[#FF718B]/10 text-[#E14A68] dark:text-[#FF8FA4]'
              : 'border-slate-200 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] text-[#263653] dark:text-slate-200 hover:border-[#FF718B]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#FF718B] text-[#FF718B]' : ''}`} />
          <span className="hidden sm:inline">
            {isFavorite ? t.favorites.removeFavorite : t.favorites.addFavorite}
          </span>
        </button>
      </div>

      {/* Semantic Crawl-Friendly Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 px-1"
      >
        <a
          href={getHomePath(lang)}
          onClick={(e) => handleLinkClick(e, onGoHome)}
          className="hover:text-[#7957E8] dark:hover:text-[#20C9C3] font-medium transition-colors"
        >
          {t.nav.home}
        </a>
        {cat && (
          <>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
            <a
              href={getCategoriesPath(lang, cat.id)}
              onClick={(e) => handleLinkClick(e, () => onOpenCategory(cat.id))}
              className="hover:text-[#7957E8] dark:hover:text-[#20C9C3] font-medium transition-colors"
            >
              {cat.title[lang]}
            </a>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
        <span className="font-semibold text-[#263653] dark:text-slate-200 truncate">
          {tool.name[lang]}
        </span>
      </nav>

      {/* Tool Identity Card: Tool Name FIRST, Category secondary */}
      <div className="rounded-3xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_4px_16px_-4px_rgba(38,54,83,0.07)] p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
              cat
                ? `${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`
                : 'bg-[#7957E8]/12 text-[#7957E8]'
            }`}
          >
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#263653] dark:text-white leading-snug">
              {tool.name[lang]}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1">
              <span className="font-medium">{cat?.title[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#20C9C3] font-medium">
                <Shield className="w-3 h-3" />
                {t.home.localProcessingNote}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
              {tool.instructions[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Tool Body (Lazy-Loaded for Fast Initial Page Speed) */}
      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.common.processing}
          </div>
        }
      >
        <div>{renderToolBody()}</div>
      </Suspense>

      {/* Non-intrusive post-tool sponsor placement */}
      <AdSlot
        lang={lang}
        enabled={adsEnabled}
        onOpenSettings={onOpenSettings}
        variant="post-result"
      />

      {/* Helpful Original Editorial Guide, Steps, FAQs & Related Tools */}
      {guide && (
        <article className="space-y-4 pt-2">
          {/* Overview & How-To */}
          <section className="rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.05)] p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#7957E8] dark:text-[#20C9C3] shrink-0" />
                <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
                  {lang === 'es'
                    ? `¿Qué es y para qué sirve ${tool.name.es}?`
                    : `What ${tool.name.en} Does`}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {guide.overview[lang]}
              </p>
            </div>

            <div className="space-y-2.5 pt-1 border-t border-slate-100 dark:border-[#2F4164]">
              <div className="flex items-center gap-2 pt-3">
                <CheckCircle2 className="w-4 h-4 text-[#20C9C3] shrink-0" />
                <h2 className="text-base font-bold text-[#263653] dark:text-white">
                  {lang === 'es' ? 'Cómo utilizarla paso a paso' : 'How to Use It Step by Step'}
                </h2>
              </div>
              <ol className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                {guide.steps[lang].map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            {guide.tips[lang].length > 0 && (
              <div className="rounded-xl bg-[#F7F8FC] dark:bg-[#131C2F] border border-slate-200/70 dark:border-[#2F4164] p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#7957E8] dark:text-[#20C9C3]">
                  <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'es' ? 'Consejos prácticos' : 'Practical Tips'}</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {guide.tips[lang].map((tip, i) => (
                    <li key={i}>• {tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* FAQs */}
          <section className="rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.05)] p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#FF718B] shrink-0" />
              <h2 className="text-base sm:text-lg font-bold text-[#263653] dark:text-white">
                {lang === 'es' ? 'Preguntas frecuentes' : 'Frequently Asked Questions'}
              </h2>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-[#2F4164]">
              {guide.faqs.map((faq, idx) => (
                <div key={idx} className="py-3 first:pt-1 last:pb-0 space-y-1">
                  <h3 className="text-sm font-bold text-[#263653] dark:text-white">
                    {faq.q[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {faq.a[lang]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Tools (Internal Linking) */}
          {relatedTools.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-base font-bold text-[#263653] dark:text-white px-1">
                {lang === 'es' ? 'Herramientas relacionadas' : 'Related Tools'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {relatedTools.map((rel) => {
                  const relCat = getCategoryById(rel.category);
                  return (
                    <a
                      key={rel.id}
                      href={getToolPath(rel.id, lang)}
                      onClick={(e) => handleLinkClick(e, () => onOpenTool(rel.id))}
                      className="rounded-2xl bg-white dark:bg-[#1D2942] border border-slate-200/80 dark:border-[#2F4164] hover:border-[#7957E8]/50 dark:hover:border-[#20C9C3]/60 p-3.5 flex items-center gap-3 transition-all"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          relCat
                            ? `${relCat.accentBg} ${relCat.accentText} ${relCat.darkAccentBg} ${relCat.darkAccentText}`
                            : 'bg-[#7957E8]/12 text-[#7957E8]'
                        }`}
                      >
                        <ToolIcon name={rel.iconName} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#263653] dark:text-white truncate">
                          {rel.name[lang]}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {relCat?.title[lang]}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>
          )}
        </article>
      )}
    </div>
  );
};
