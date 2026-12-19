import React, { useState } from 'react';
import {
  CheckCircle2,
  Globe,
  Megaphone,
  Monitor,
  Moon,
  Shield,
  Smartphone,
  Sun,
  Trash2,
  User,
} from 'lucide-react';
import type {
  AdPreferences,
  ConsentChoice,
  Language,
  OptionalUserProfile,
  ThemeMode,
} from '../types';
import { translations } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsViewProps {
  lang: Language;
  theme: ThemeMode;
  profile: OptionalUserProfile | null;
  adPrefs: AdPreferences;
  consent: ConsentChoice;
  onSetLang: (lang: Language) => void;
  onSetTheme: (theme: ThemeMode) => void;
  onSaveProfile: (profile: OptionalUserProfile | null) => void;
  onUpdateAdPrefs: (patch: Partial<AdPreferences>) => void;
  onOpenConsentPreferences: () => void;
  onClearLocalData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  lang,
  theme,
  profile,
  adPrefs,
  consent,
  onSetLang,
  onSetTheme,
  onSaveProfile,
  onUpdateAdPrefs,
  onOpenConsentPreferences,
  onClearLocalData,
}) => {
  const adsAllowedByConsent = consent === 'accepted';
  const consentLabel =
    consent === 'accepted'
      ? lang === 'es'
        ? 'Aceptado (anuncios discretos e historial opcional habilitados)'
        : 'Accepted (discreet ads & optional local history enabled)'
      : consent === 'essential-only'
      ? lang === 'es'
        ? 'Solo esenciales (solicitudes de anuncios pausadas e historial desactivado)'
        : 'Essential only (ad requests paused & local history disabled)'
      : lang === 'es'
      ? 'Pendiente (solicitudes de anuncios pausadas hasta elegir preferencia)'
      : 'Pending (ad requests paused until preference is chosen)';
  const t = translations[lang].settings;
  const [nameInput, setNameInput] = useState(profile?.name || '');
  const [emailInput, setEmailInput] = useState(profile?.email || '');
  const [clearedMsg, setClearedMsg] = useState(false);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onSaveProfile({
      name: nameInput.trim(),
      email: emailInput.trim(),
      createdAt: profile?.createdAt || Date.now(),
      syncPreference: 'local-only',
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#242336] dark:text-white">{t.title}</h1>
        <p className="text-sm text-[#626477] dark:text-[#C4C4D0] mt-1">{t.subtitle}</p>
      </div>

      {/* Language & Theme */}
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.05)] divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-[#7652D6] dark:text-[#A78BFA] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-[#242336] dark:text-white">
                {t.languageLabel}
              </h2>
              <p className="text-xs text-[#626477] dark:text-[#C4C4D0] mt-0.5">{t.languageDesc}</p>
            </div>
          </div>
          <div className="flex gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] shrink-0">
            {(
              [
                { id: 'es', label: 'Español' },
                { id: 'en', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSetLang(opt.id)}
                className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold transition-colors ${
                  lang === opt.id
                    ? 'bg-[#7652D6] text-white shadow-sm'
                    : 'text-[#626477] dark:text-[#C4C4D0] hover:text-[#242336] dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            {theme === 'dark' ? (
              <Moon className="w-5 h-5 text-[#5EEAD4] shrink-0 mt-0.5" />
            ) : theme === 'light' ? (
              <Sun className="w-5 h-5 text-[#7652D6] shrink-0 mt-0.5" />
            ) : (
              <Monitor className="w-5 h-5 text-[#397BFA] dark:text-[#60A5FA] shrink-0 mt-0.5" />
            )}
            <div>
              <h2 className="text-sm font-bold text-[#242336] dark:text-white">
                {t.themeLabel}
              </h2>
            </div>
          </div>
          <div className="flex gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] shrink-0">
            {(
              [
                { id: 'light', label: t.themeLight },
                { id: 'dark', label: t.themeDark },
                { id: 'system', label: t.themeSystem },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSetTheme(opt.id)}
                className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold transition-colors ${
                  theme === opt.id
                    ? 'bg-[#7652D6] text-white shadow-sm'
                    : 'text-[#626477] dark:text-[#C4C4D0] hover:text-[#242336] dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Android & Mobile PWA Installation */}
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.05)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Smartphone className="w-5 h-5 text-[#0F8C7E] dark:text-[#5EEAD4] shrink-0 mt-0.5" />
          <div className="flex-1">
            <h2 className="text-sm font-bold text-[#242336] dark:text-white">
              {t.installTitle}
            </h2>
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0] mt-1 leading-relaxed">
              {t.installDesc}
            </p>
            <div className="mt-3">
              <PWAInstallButton lang={lang} />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4 space-y-2">
          <h3 className="text-xs font-bold text-[#242336] dark:text-white">
            {t.androidGuideTitle}
          </h3>
          <ol className="space-y-1.5 text-xs text-[#626477] dark:text-[#C4C4D0] list-decimal list-inside leading-relaxed">
            {t.androidGuideSteps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Optional Local Profile */}
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.05)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <User className="w-5 h-5 text-[#397BFA] dark:text-[#60A5FA] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#242336] dark:text-white">
              {t.accountTitle}
            </h2>
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0] mt-1 leading-relaxed">
              {t.accountDesc}
            </p>
          </div>
        </div>

        {profile ? (
          <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#626477] dark:text-[#C4C4D0]">{t.signedInAs}</p>
              <p className="text-sm font-bold text-[#242336] dark:text-white">
                {profile.name}
                {profile.email ? ` · ${profile.email}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSaveProfile(null)}
              className="min-h-[40px] px-3.5 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-semibold text-[#D64A2E] dark:text-[#FF8066] hover:bg-[#FF8066]/10 transition-colors"
            >
              {t.signOut}
            </button>
          </div>
        ) : (
          <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={t.nameLabel}
              className="min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] text-[#242336] dark:text-white placeholder:text-[#626477]/70 dark:placeholder:text-[#C4C4D0]/60 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7652D6] dark:focus:ring-[#A78BFA]"
            />
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder={
                lang === 'es' ? `${t.emailLabel} (opcional)` : `${t.emailLabel} (optional)`
              }
              className="min-h-[44px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] text-[#242336] dark:text-white placeholder:text-[#626477]/70 dark:placeholder:text-[#C4C4D0]/60 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7652D6] dark:focus:ring-[#A78BFA]"
            />
            <button
              type="submit"
              className="sm:col-span-2 min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold transition-colors"
            >
              {t.saveProfile}
            </button>
          </form>
        )}

        <p className="text-[11px] text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
          {t.accountOptionalNote}
        </p>
      </div>

      {/* Monetization & Google AdSense */}
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.05)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Megaphone className="w-5 h-5 text-[#B8327B] dark:text-[#F472B6] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#242336] dark:text-white">
              {t.monetizationTitle}
            </h2>
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0] mt-1 leading-relaxed">
              {t.monetizationDesc}
            </p>
          </div>
        </div>

        <label
          className={`flex items-center justify-between gap-4 py-1 ${
            adsAllowedByConsent ? 'cursor-pointer' : 'cursor-not-allowed opacity-70'
          }`}
        >
          <div>
            <div className="text-sm font-semibold text-[#242336] dark:text-white">
              {t.discreetAdsToggle}
            </div>
            <div className="text-xs text-[#626477] dark:text-[#C4C4D0]">
              {adsAllowedByConsent
                ? t.discreetAdsHelp
                : lang === 'es'
                ? 'Selecciona "Aceptar todo" en Preferencias de privacidad para habilitar futuras solicitudes de Google AdSense.'
                : 'Select "Accept all" in Privacy preferences to enable future Google AdSense ad requests.'}
            </div>
          </div>
          <input
            type="checkbox"
            checked={adsAllowedByConsent && adPrefs.allowDiscreetAds}
            disabled={!adsAllowedByConsent}
            onChange={(e) => onUpdateAdPrefs({ allowDiscreetAds: e.target.checked })}
            className="w-5 h-5 accent-[#7652D6] rounded shrink-0"
          />
        </label>

        {!adsAllowedByConsent && (
          <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#626477] dark:text-[#C4C4D0]">
              {lang === 'es'
                ? 'Estado actual: solicitudes de anuncios en pausa (pauseAdRequests = 1).'
                : 'Current status: ad requests paused (pauseAdRequests = 1).'}
            </span>
            <button
              type="button"
              onClick={onOpenConsentPreferences}
              className="text-xs font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline"
            >
              {lang === 'es' ? 'Cambiar preferencia' : 'Update preference'}
            </button>
          </div>
        )}

        <div className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#242336] dark:text-white">
            <CheckCircle2 className="w-4 h-4 text-[#0F8C7E] dark:text-[#5EEAD4] shrink-0" />
            <span>{t.rewardedTitle}</span>
          </div>
          <p className="text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
            {t.rewardedDesc}
          </p>
        </div>

        <p className="text-[11px] text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
          {t.admobArchitectureNote}
        </p>
      </div>

      {/* Privacy & Clear Data */}
      <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] shadow-[0_2px_12px_-2px_rgba(36,35,54,0.05)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-[#0F8C7E] dark:text-[#5EEAD4] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#242336] dark:text-white">
              {t.privacyTitle}
            </h2>
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0] mt-1 leading-relaxed">
              {t.privacyDesc}
            </p>
            <p className="text-xs font-semibold text-[#242336] dark:text-white mt-2">
              {lang === 'es' ? 'Consentimiento actual:' : 'Current consent:'}{' '}
              <span className="font-normal text-[#626477] dark:text-[#C4C4D0]">
                {consentLabel}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenConsentPreferences}
            className="min-h-[44px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] hover:border-[#7652D6] dark:hover:border-[#A78BFA] text-xs font-semibold text-[#242336] dark:text-white transition-colors"
          >
            {lang === 'es' ? 'Preferencias de privacidad y cookies' : 'Privacy & cookie preferences'}
          </button>

          <button
            type="button"
            onClick={() => {
              onClearLocalData();
              setClearedMsg(true);
              setTimeout(() => setClearedMsg(false), 2500);
            }}
            className="min-h-[44px] px-4 rounded-xl border border-[#FF8066]/45 text-[#D64A2E] dark:text-[#FF8066] text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#FF8066]/10 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>{t.clearLocalData}</span>
          </button>
        </div>

        {clearedMsg && (
          <p className="text-xs text-[#0F8C7E] dark:text-[#5EEAD4] font-semibold">
            {t.clearLocalConfirm}
          </p>
        )}
      </div>
    </div>
  );
};
