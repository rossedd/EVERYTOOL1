import React, { Suspense, lazy } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  Heart,
  HelpCircle,
  Lightbulb,
  Shield,
} from 'lucide-react';
import type { CategoryId, ConsentChoice, Language, ToolId } from '../types';
import { getCategoryById, getToolById } from '../data/tools';
import { getCategoriesPath, getHomePath, getToolPath } from '../data/seoRoutes';
import { getToolGuide } from '../data/seoGuides';
import { translations } from '../i18n/translations';
import { ToolIcon } from './IconMap';
import { AdSlot } from './AdSlot';

const DocumentScannerTool = lazy(() =>
  import('../tools/DocumentScannerTool').then((m) => ({ default: m.DocumentScannerTool }))
);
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
  consent?: ConsentChoice;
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
  consent = 'unset',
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
    if (toolId === 'doc-scanner') {
      return <DocumentScannerTool lang={lang} onAction={onAction} />;
    }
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
          className="min-h-[44px] px-3.5 -ml-1 rounded-xl inline-flex items-center gap-2 text-sm font-semibold text-[#242336] dark:text-white bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#7652D6] dark:hover:border-[#A78BFA] transition-colors"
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
              ? 'border-[#FF8066]/55 bg-[#FF8066]/10 text-[#D64A2E] dark:text-[#FF8066]'
              : 'border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white hover:border-[#FF8066]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#FF8066] text-[#FF8066]' : ''}`} />
          <span className="hidden sm:inline">
            {isFavorite ? t.favorites.removeFavorite : t.favorites.addFavorite}
          </span>
        </button>
      </div>

      {/* Semantic Crawl-Friendly Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#626477] dark:text-[#C4C4D0] px-1"
      >
        <a
          href={getHomePath(lang)}
          onClick={(e) => handleLinkClick(e, onGoHome)}
          className="hover:text-[#7652D6] dark:hover:text-[#A78BFA] font-medium transition-colors"
        >
          {t.nav.home}
        </a>
        {cat && (
          <>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
            <a
              href={getCategoriesPath(lang, cat.id)}
              onClick={(e) => handleLinkClick(e, () => onOpenCategory(cat.id))}
              className="hover:text-[#7652D6] dark:hover:text-[#A78BFA] font-medium transition-colors"
            >
              {cat.title[lang]}
            </a>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
        <span className="font-semibold text-[#242336] dark:text-white truncate">
          {tool.name[lang]}
        </span>
      </nav>

      {/* Tool Identity Card: Tool Name FIRST, Category secondary */}
      <div className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_4px_20px_-4px_rgba(36,35,54,0.06)] p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
              cat
                ? `${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`
                : 'bg-[#7652D6]/12 text-[#7652D6] dark:bg-[#A78BFA]/15 dark:text-[#A78BFA]'
            }`}
          >
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#242336] dark:text-white leading-snug">
              {tool.name[lang]}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#626477] dark:text-[#C4C4D0] mt-1">
              <span className="font-medium">{cat?.title[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#0F8C7E] dark:text-[#5EEAD4] font-medium">
                <Shield className="w-3 h-3" />
                {t.home.localProcessingNote}
              </span>
            </div>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] mt-2.5 leading-relaxed">
              {tool.instructions[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Tool Body */}
      <Suspense
        fallback={
          <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-8 text-center text-sm text-[#626477] dark:text-[#C4C4D0]">
            {t.common.processing}
          </div>
        }
      >
        <div>{renderToolBody()}</div>
      </Suspense>

      {/* Non-intrusive post-tool reserved AdSense container */}
      <AdSlot
        lang={lang}
        enabled={adsEnabled}
        consent={consent}
        onOpenSettings={onOpenSettings}
        variant="post-result"
      />

      {/* Helpful Original Editorial Guide, Steps, FAQs & Related Tools */}
      {guide && (
        <article className="space-y-4 pt-2">
          <section className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.04)] p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#7652D6] dark:text-[#A78BFA] shrink-0" />
                <h2 className="text-base sm:text-lg font-bold text-[#242336] dark:text-white">
                  {lang === 'es'
                    ? `¿Qué es y para qué sirve ${tool.name.es}?`
                    : `What ${tool.name.en} Does`}
                </h2>
              </div>
              <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
                {guide.overview[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F8C7E] dark:text-[#5EEAD4]">
                  <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {lang === 'es' ? 'Formatos admitidos y resultado' : 'Supported Formats & Output'}
                  </span>
                </div>
                <p className="text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
                  {guide.formats[lang]}
                </p>
              </div>
              <div className="rounded-xl bg-[#FFF9F7] dark:bg-[#191418] border border-[#FF8066]/35 dark:border-[#FF8066]/30 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#D64A2E] dark:text-[#FF8066]">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {lang === 'es' ? 'Limitaciones y alcance real' : 'Real Limitations & Scope'}
                  </span>
                </div>
                <p className="text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
                  {guide.limitations[lang]}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-1 border-t border-[#E5E7F0]/70 dark:border-[#2D2D38]">
              <div className="flex items-center gap-2 pt-3">
                <CheckCircle2 className="w-4 h-4 text-[#0F8C7E] dark:text-[#5EEAD4] shrink-0" />
                <h2 className="text-base font-bold text-[#242336] dark:text-white">
                  {lang === 'es' ? 'Cómo utilizarla paso a paso' : 'How to Use It Step by Step'}
                </h2>
              </div>
              <ol className="space-y-2 text-sm text-[#626477] dark:text-[#C4C4D0] list-decimal list-inside leading-relaxed">
                {guide.steps[lang].map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            {guide.tips[lang].length > 0 && (
              <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#7652D6] dark:text-[#5EEAD4]">
                  <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'es' ? 'Consejos prácticos' : 'Practical Tips'}</span>
                </div>
                <ul className="space-y-1 text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
                  {guide.tips[lang].map((tip, i) => (
                    <li key={i}>• {tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.04)] p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#B8327B] dark:text-[#F472B6] shrink-0" />
              <h2 className="text-base sm:text-lg font-bold text-[#242336] dark:text-white">
                {lang === 'es' ? 'Preguntas frecuentes' : 'Frequently Asked Questions'}
              </h2>
            </div>
            <div className="divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
              {guide.faqs.map((faq, idx) => (
                <div key={idx} className="py-3 first:pt-1 last:pb-0 space-y-1">
                  <h3 className="text-sm font-bold text-[#242336] dark:text-white">
                    {faq.q[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
                    {faq.a[lang]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {relatedTools.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-base font-bold text-[#242336] dark:text-white px-1">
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
                      className="rounded-2xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#7652D6]/50 dark:hover:border-[#A78BFA]/55 p-3.5 flex items-center gap-3 transition-all"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          relCat
                            ? `${relCat.accentBg} ${relCat.accentText} ${relCat.darkAccentBg} ${relCat.darkAccentText}`
                            : 'bg-[#7652D6]/12 text-[#7652D6] dark:bg-[#A78BFA]/15 dark:text-[#A78BFA]'
                        }`}
                      >
                        <ToolIcon name={rel.iconName} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#242336] dark:text-white truncate">
                          {rel.name[lang]}
                        </div>
                        <div className="text-[11px] text-[#626477] dark:text-[#C4C4D0] truncate">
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
