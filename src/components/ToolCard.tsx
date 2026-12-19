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
    <div className="group relative flex items-stretch rounded-2xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.05)] hover:shadow-[0_12px_28px_-8px_rgba(118,82,214,0.16)] dark:hover:shadow-[0_12px_28px_-8px_rgba(167,139,250,0.14)] hover:-translate-y-0.5 hover:border-[#7652D6]/50 dark:hover:border-[#A78BFA]/55 active:scale-[0.99] transition-all duration-150">
      <a
        href={href}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
            e.preventDefault();
            onOpen(tool.id);
          }
        }}
        className={`flex-1 flex items-center gap-3.5 text-left min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7652D6] dark:focus-visible:ring-[#A78BFA] rounded-2xl ${
          compact ? 'p-3.5' : 'p-4'
        }`}
      >
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${
            cat
              ? `${cat.accentBg} ${cat.accentText} ${cat.darkAccentBg} ${cat.darkAccentText}`
              : 'bg-[#7652D6]/12 text-[#7652D6] dark:bg-[#A78BFA]/15 dark:text-[#A78BFA]'
          }`}
        >
          <ToolIcon name={tool.iconName} className="w-5 h-5" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-bold text-[#242336] dark:text-white truncate leading-snug">
            {tool.name[lang]}
          </h3>

          {(showCategory || tool.isNew) && (
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#626477] dark:text-[#C4C4D0] mt-0.5">
              {showCategory && <span className="truncate">{cat?.title[lang]}</span>}
              {showCategory && tool.isNew && <span aria-hidden="true">·</span>}
              {tool.isNew && (
                <span className="text-[#0F8C7E] dark:text-[#5EEAD4] font-semibold">
                  {lang === 'es' ? 'Nuevo' : 'New'}
                </span>
              )}
            </div>
          )}

          {!compact && (
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0] line-clamp-2 mt-1.5 leading-relaxed">
              {tool.shortDesc[lang]}
            </p>
          )}
        </div>

        <ChevronRight className="w-4 h-4 text-[#626477]/60 dark:text-[#C4C4D0]/60 shrink-0 group-hover:translate-x-0.5 group-hover:text-[#7652D6] dark:group-hover:text-[#A78BFA] transition-all" />
      </a>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(tool.id);
        }}
        aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
        className="min-w-[44px] min-h-[44px] flex items-center justify-center pr-2.5 text-[#626477]/55 hover:text-[#FF8066] dark:text-[#C4C4D0]/55 dark:hover:text-[#FF8066] transition-colors shrink-0"
      >
        <Heart
          className={`w-4 h-4 transition-transform ${
            isFavorite ? 'fill-[#FF8066] text-[#FF8066] scale-110' : ''
          }`}
        />
      </button>
    </div>
  );
};
