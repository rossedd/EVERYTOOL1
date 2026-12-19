import React, { useState } from 'react';
import { Check, Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Language } from '../types';
import { translations } from '../i18n/translations';

interface PWAInstallButtonProps {
  lang: Language;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ lang, compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const t = translations[lang].settings;

  if (isInstalled) {
    if (compact) return null;
    return (
      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F8C7E] dark:text-[#5EEAD4]">
        <Check className="w-4 h-4" />
        <span>{t.installedLabel}</span>
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] dark:bg-[#A78BFA] dark:text-[#111114] dark:hover:bg-[#B89EFF] text-white font-semibold transition-colors whitespace-nowrap shrink-0 ${
          compact ? 'px-3.5 py-2 text-xs min-h-[40px]' : 'px-5 py-3 text-sm min-h-[44px]'
        }`}
      >
        <Download className="w-4 h-4" />
        <span>{compact ? (lang === 'es' ? 'Instalar' : 'Install') : t.installButton}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-white dark:bg-[#272731] text-[#242336] dark:text-white font-semibold transition-colors whitespace-nowrap shrink-0 ${
            compact ? 'px-3 py-2 text-xs min-h-[40px]' : 'px-4 py-2.5 text-sm min-h-[44px]'
          }`}
        >
          <Share className="w-4 h-4" />
          <span>{compact ? (lang === 'es' ? 'Instalar' : 'Install') : t.installButton}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] p-6 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-[#242336] dark:text-white">
                  {t.installTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#626477] dark:text-[#C4C4D0] hover:bg-[#F8F9FC] dark:hover:bg-[#272731]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
                {t.iosInstallHint}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
