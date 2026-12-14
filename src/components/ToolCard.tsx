import React from 'react';
import { ChevronRight, Heart } from 'lucide-react';
import type { Language, ToolId, ToolMeta } from '../types';
import { getCategoryById } from '../data/tools';
import { getToolPath } from '../data/seoRoutes';
import { ToolIcon } from './IconMap';

interface ToolCardProps {
  tool: ToolMeta;
  lang: Language;
  isFavorite: boolean;
  onOpen: (id: ToolId) => void;
  onToggleFavorite: (id: ToolId) => void;
  compact?: boolean;
  showCategory?: boolean;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  lang,
  isFavorite,
  onOpen,
  onToggleFavorite,
  compact = false,
  showCategory = true,
}) => {
  const cat = getCategoryById(tool.category);
  const href = getToolPath(tool.id, lang);

  return (
    <div className="group relative flex items-stretch rounded-2xl bg-white dark:bg-[#1D2942] border border-slate-200/90 dark:border-[#2F4164] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.06)] hover:shadow-[0_8px_20px_-6px_rgba(121,87,232,0.18)] hover:border-[#7957E8]/50 dark:hover:border-[#20C9C3]/60 active:scale-[0.99] transition-all duration-150">
      <a
        href={href}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
            e.preventDefault();
            onOpen(tool.id);
          }
        }}
        className={`flex-1 flex items-center gap-3.5 text-left min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7957E8] rounded-2xl ${
          compact ? 'p-3.5' : 'p-4'
        }`}
      >
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${
            cat
              ? `${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`
              : 'bg-[#7957E8]/12 text-[#7957E8]'
          }`}
        >
          <ToolIcon name={tool.iconName} className="w-5 h-5" />
        </div>

        <div className="min-w-0 flex-1">
          {/* Primary visual anchor: Tool Name FIRST */}
          <h3 className="text-[15px] font-bold text-[#263653] dark:text-white truncate leading-snug">
            {tool.name[lang]}
          </h3>

          {/* Secondary subtle metadata: Category + optional New label */}
          {(showCategory || tool.isNew) && (
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
              {showCategory && <span className="truncate">{cat?.title[lang]}</span>}
              {showCategory && tool.isNew && <span aria-hidden="true">·</span>}
              {tool.isNew && (
                <span className="text-[#20C9C3] font-semibold">
                  {lang === 'es' ? 'Nuevo' : 'New'}
                </span>
              )}
            </div>
          )}

          {!compact && (
            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1.5 leading-relaxed">
              {tool.shortDesc[lang]}
            </p>
          )}
        </div>

        <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0 group-hover:translate-x-0.5 group-hover:text-[#7957E8] dark:group-hover:text-[#20C9C3] transition-all" />
      </a>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(tool.id);
        }}
        aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
        className="min-w-[44px] min-h-[44px] flex items-center justify-center pr-2.5 text-slate-400 hover:text-[#FF718B] dark:text-slate-500 dark:hover:text-[#FF718B] transition-colors shrink-0"
      >
        <Heart
          className={`w-4 h-4 transition-transform ${
            isFavorite ? 'fill-[#FF718B] text-[#FF718B] scale-110' : ''
          }`}
        />
      </button>
    </div>
  );
};
