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
import type { AdPreferences, Language, OptionalUserProfile, ThemeMode } from '../types';
import { translations } from '../i18n/translations';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsViewProps {
  lang: Language;
  theme: ThemeMode;
  profile: OptionalUserProfile | null;
  adPrefs: AdPreferences;
  onSetLang: (lang: Language) => void;
  onSetTheme: (theme: ThemeMode) => void;
  onSaveProfile: (profile: OptionalUserProfile | null) => void;
  onUpdateAdPrefs: (patch: Partial<AdPreferences>) => void;
  onClearLocalData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  lang,
  theme,
  profile,
  adPrefs,
  onSetLang,
  onSetTheme,
  onSaveProfile,
  onUpdateAdPrefs,
  onClearLocalData,
}) => {
  const t = translations[lang].settings;
  const [nameInput, setNameInput] = useState(profile?.name || '');
  const [emailInput, setEmailInput] = useState(profile?.email || '');
  const [clearedMsg, setClearedMsg] = useState(false);
  const [rewardCountdown, setRewardCountdown] = useState<number | null>(null);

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

  const startRewardPreview = () => {
    if (rewardCountdown !== null) return;
    setRewardCountdown(5);
    const interval = setInterval(() => {
      setRewardCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          onUpdateAdPrefs({ unlockedProTheme: true });
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#263653] dark:text-white">{t.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.subtitle}</p>
      </div>

      {/* Language & Theme */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.06)] divide-y divide-slate-100 dark:divide-[#2F4164]">
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-[#7957E8] dark:text-[#20C9C3] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-[#263653] dark:text-white">
                {t.languageLabel}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.languageDesc}</p>
            </div>
          </div>
          <div className="flex gap-1 p-1 rounded-xl bg-[#F7F8FC] dark:bg-[#131C2F] shrink-0">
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
                    ? 'bg-[#7957E8] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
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
              <Moon className="w-5 h-5 text-[#20C9C3] shrink-0 mt-0.5" />
            ) : theme === 'light' ? (
              <Sun className="w-5 h-5 text-[#7957E8] shrink-0 mt-0.5" />
            ) : (
              <Monitor className="w-5 h-5 text-[#7957E8] dark:text-[#20C9C3] shrink-0 mt-0.5" />
            )}
            <div>
              <h2 className="text-sm font-bold text-[#263653] dark:text-white">
                {t.themeLabel}
              </h2>
            </div>
          </div>
          <div className="flex gap-1 p-1 rounded-xl bg-[#F7F8FC] dark:bg-[#131C2F] shrink-0">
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
                    ? 'bg-[#7957E8] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Android & Mobile PWA Installation */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.06)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Smartphone className="w-5 h-5 text-[#20C9C3] shrink-0 mt-0.5" />
          <div className="flex-1">
            <h2 className="text-sm font-bold text-[#263653] dark:text-white">
              {t.installTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {t.installDesc}
            </p>
            <div className="mt-3">
              <PWAInstallButton lang={lang} />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#F7F8FC] dark:bg-[#131C2F] border border-slate-200/70 dark:border-[#2F4164] p-4 space-y-2">
          <h3 className="text-xs font-bold text-[#263653] dark:text-white">
            {t.androidGuideTitle}
          </h3>
          <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-decimal list-inside leading-relaxed">
            {t.androidGuideSteps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Optional Account / Cloud Sync Readiness */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.06)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <User className="w-5 h-5 text-[#7957E8] dark:text-[#F3B7FF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#263653] dark:text-white">
              {t.accountTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {t.accountDesc}
            </p>
          </div>
        </div>

        {profile ? (
          <div className="rounded-xl bg-[#F7F8FC] dark:bg-[#131C2F] border border-slate-200/70 dark:border-[#2F4164] p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.signedInAs}</p>
              <p className="text-sm font-bold text-[#263653] dark:text-white">
                {profile.name}
                {profile.email ? ` · ${profile.email}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSaveProfile(null)}
              className="min-h-[40px] px-3.5 rounded-xl border border-slate-200 dark:border-[#2F4164] text-xs font-semibold text-[#FF718B]"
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
              className="min-h-[44px] rounded-xl border border-slate-200 dark:border-[#2F4164] bg-[#F7F8FC] dark:bg-[#131C2F] px-3 text-sm"
            />
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder={`${t.emailLabel} (opcional)`}
              className="min-h-[44px] rounded-xl border border-slate-200 dark:border-[#2F4164] bg-[#F7F8FC] dark:bg-[#131C2F] px-3 text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 min-h-[44px] rounded-xl bg-[#7957E8] hover:bg-[#6745D6] text-white text-sm font-semibold transition-colors"
            >
              {t.saveProfile}
            </button>
          </form>
        )}

        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          {t.accountOptionalNote}
        </p>
      </div>

      {/* Monetization & AdMob Readiness */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.06)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Megaphone className="w-5 h-5 text-[#FF718B] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#263653] dark:text-white">
              {t.monetizationTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {t.monetizationDesc}
            </p>
          </div>
        </div>

        <label className="flex items-center justify-between gap-4 cursor-pointer py-1">
          <div>
            <div className="text-sm font-semibold text-[#263653] dark:text-white">
              {t.discreetAdsToggle}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{t.discreetAdsHelp}</div>
          </div>
          <input
            type="checkbox"
            checked={adPrefs.allowDiscreetAds}
            onChange={(e) => onUpdateAdPrefs({ allowDiscreetAds: e.target.checked })}
            className="w-5 h-5 accent-[#7957E8] rounded"
          />
        </label>

        <div className="rounded-xl bg-[#F7F8FC] dark:bg-[#131C2F] border border-slate-200/70 dark:border-[#2F4164] p-4 space-y-2.5">
          <div className="text-xs font-bold text-[#263653] dark:text-white">
            {t.rewardedTitle}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.rewardedDesc}</p>
          {adPrefs.unlockedProTheme ? (
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#20C9C3]">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.rewardedUnlocked}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={startRewardPreview}
              disabled={rewardCountdown !== null}
              className="min-h-[42px] px-4 rounded-xl bg-[#7957E8] hover:bg-[#6745D6] disabled:opacity-70 text-white text-xs font-semibold transition-colors"
            >
              {rewardCountdown !== null ? `${rewardCountdown}s...` : t.rewardedButton}
            </button>
          )}
        </div>

        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          {t.admobArchitectureNote}
        </p>
      </div>

      {/* Privacy & Clear Data */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-[#2F4164] bg-white dark:bg-[#1D2942] shadow-[0_2px_10px_-2px_rgba(38,54,83,0.06)] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-[#20C9C3] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#263653] dark:text-white">
              {t.privacyTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {t.privacyDesc}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onClearLocalData();
            setClearedMsg(true);
            setTimeout(() => setClearedMsg(false), 2500);
          }}
          className="min-h-[44px] px-4 rounded-xl border border-[#FF718B]/40 text-[#E14A68] dark:text-[#FF8FA4] text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#FF718B]/10 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          <span>{t.clearLocalData}</span>
        </button>

        {clearedMsg && (
          <p className="text-xs text-[#20C9C3] font-semibold">{t.clearLocalConfirm}</p>
        )}
      </div>
    </div>
  );
};
