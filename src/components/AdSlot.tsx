import React from 'react';
import { Megaphone } from 'lucide-react';
import type { Language } from '../types';
import { translations } from '../i18n/translations';

interface AdSlotProps {
  lang: Language;
  enabled: boolean;
  onOpenSettings?: () => void;
  variant?: 'home' | 'post-result';
}

export const AdSlot: React.FC<AdSlotProps> = ({
  lang,
  enabled,
  onOpenSettings,
  variant = 'home',
}) => {
  if (!enabled) return null;
  const t = translations[lang].common;

  return (
    <aside
      aria-label={t.adLabel}
      className={`rounded-2xl border border-slate-200/80 dark:border-[#2F4164] bg-white/75 dark:bg-[#1D2942]/70 px-4 py-3.5 ${
        variant === 'post-result' ? 'mt-5' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#7957E8]/10 dark:bg-[#7957E8]/20 text-[#7957E8] dark:text-[#F3B7FF] flex items-center justify-center shrink-0">
            <Megaphone className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span>{t.adLabel}</span>
              <span aria-hidden="true">·</span>
              <span>AdMob Banner Slot</span>
            </div>
            <p className="text-xs font-semibold text-[#263653] dark:text-white truncate">
              {t.adPlaceholderTitle}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {t.adPlaceholderDesc}
            </p>
          </div>
        </div>
        {onOpenSettings && (
          <button
            type="button"
            onClick={onOpenSettings}
            className="min-h-[40px] px-3 py-1.5 text-xs font-semibold text-[#263653] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#263653] rounded-xl border border-slate-200 dark:border-[#2F4164] transition-colors whitespace-nowrap shrink-0"
          >
            {t.learnMore}
          </button>
        )}
      </div>
    </aside>
  );
};
