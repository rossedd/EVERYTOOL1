import React from 'react';
import { ShieldCheck, X } from 'lucide-react';
import type { ConsentChoice, Language } from '../types';
import { getTabPath } from '../data/seoRoutes';

interface PrivacyConsentBannerProps {
  lang: Language;
  visible: boolean;
  onSelect: (choice: ConsentChoice) => void;
  onDismiss: () => void;
  onOpenCookies: () => void;
  onOpenPrivacy: () => void;
}

export const PrivacyConsentBanner: React.FC<PrivacyConsentBannerProps> = ({
  lang,
  visible,
  onSelect,
  onDismiss,
  onOpenCookies,
  onOpenPrivacy,
}) => {
  if (!visible) return null;

  const isEs = lang === 'es';

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      fn();
    }
  };

  return (
    <div
      role="dialog"
      aria-label={isEs ? 'Preferencias de privacidad y cookies' : 'Privacy and cookie preferences'}
      className="fixed bottom-20 md:bottom-5 left-4 right-4 md:left-auto md:right-6 md:max-w-lg z-40 rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_14px_40px_-10px_rgba(36,35,54,0.22)] dark:shadow-[0_14px_40px_-10px_rgba(0,0,0,0.65)] p-4 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#43C6B7]/15 dark:bg-[#5EEAD4]/15 text-[#0F8C7E] dark:text-[#5EEAD4] flex items-center justify-center shrink-0 mt-0.5">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-sm font-extrabold text-[#242336] dark:text-white">
              {isEs ? 'Tu privacidad en Zyvoria' : 'Your privacy on Zyvoria'}
            </h2>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={isEs ? 'Cerrar aviso' : 'Close notice'}
              className="min-w-[32px] min-h-[32px] -mr-1 -mt-1 rounded-lg flex items-center justify-center text-[#626477] dark:text-[#C4C4D0] hover:bg-[#F8F9FC] dark:hover:bg-[#272731]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
            {isEs
              ? 'Tus archivos y cálculos se procesan en tu navegador. Si eliges "Aceptar todo", habilitas futuras solicitudes de Google AdSense (ca-pub-1164659683908154) e historial local reciente. Si eliges "Solo esenciales", pausamos las solicitudes de anuncios y el historial local manteniendo tus ajustes básicos y las 48 herramientas activas.'
              : 'Your files and calculations run inside your browser. Choosing "Accept all" enables future Google AdSense requests (ca-pub-1164659683908154) and recent local history. Choosing "Essential only" pauses ad requests and local history while keeping essential settings and all 48 tools working.'}
          </p>
          <p className="text-[11px] text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
            {isEs
              ? 'Para visitantes en el EEE, Reino Unido y Suiza, la gestión certificada TCF se muestra a través de Privacidad y mensajes de Google AdSense.'
              : 'For visitors in the EEA, UK, and Switzerland, certified TCF consent messaging is delivered through Google AdSense Privacy & Messaging.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
            <a
              href={getTabPath('privacy', lang)}
              onClick={(e) => handleLink(e, onOpenPrivacy)}
              className="text-[#7652D6] dark:text-[#A78BFA] hover:underline"
            >
              {isEs ? 'Política de privacidad' : 'Privacy Policy'}
            </a>
            <a
              href={getTabPath('cookies', lang)}
              onClick={(e) => handleLink(e, onOpenCookies)}
              className="text-[#7652D6] dark:text-[#A78BFA] hover:underline"
            >
              {isEs ? 'Política de cookies' : 'Cookie Policy'}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSelect('accepted')}
              className="flex-1 min-h-[40px] px-4 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-bold transition-colors"
            >
              {isEs ? 'Aceptar todo' : 'Accept all'}
            </button>
            <button
              type="button"
              onClick={() => onSelect('essential-only')}
              className="flex-1 min-h-[40px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] hover:border-[#7652D6] dark:hover:border-[#A78BFA] text-xs font-bold text-[#242336] dark:text-white transition-colors"
            >
              {isEs ? 'Solo esenciales' : 'Essential only'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
