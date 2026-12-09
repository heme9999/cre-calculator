'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ShieldCheck, X, Check, Trash2, ExternalLink } from 'lucide-react';
import { Locale } from '@/lib/constants';

declare global {
  interface Window {
    googlefc?: {
      callbackQueue?: Array<() => void>;
      showRevocationMessage?: () => void;
    };
    gtag?: (...args: unknown[]) => void;
  }
}

const PREF_STORAGE_KEY = 'cre_cookie_preferences_v1';

interface CookiePrefs {
  analytics: boolean;
  advertising: boolean;
}

const COPY: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    necessaryTitle: string;
    necessaryDesc: string;
    alwaysOn: string;
    analyticsTitle: string;
    analyticsDesc: string;
    adsTitle: string;
    adsDesc: string;
    clearLocalBtn: string;
    clearedLocalMsg: string;
    googleCmpBtn: string;
    rejectOptional: string;
    savePrefs: string;
    acceptAll: string;
    savedNotice: string;
    privacyLinkLabel: string;
    googleAdsOptOut: string;
    aboutAdsOptOut: string;
    closeAria: string;
  }
> = {
  en: {
    title: 'Cookie & Privacy Preferences',
    subtitle:
      'Your calculator inputs run 100% locally in your browser and are never uploaded to our servers. Manage optional measurement and advertising cookies below.',
    necessaryTitle: 'Strictly Necessary Local Storage',
    necessaryDesc:
      'Stores your language preference, saved deal scenarios, and cookie preference locally in your browser.',
    alwaysOn: 'Always Active',
    analyticsTitle: 'Aggregated Analytics (Google Analytics 4)',
    analyticsDesc:
      'Helps us measure page performance and improve calculator tools using aggregated, non-financial usage metrics.',
    adsTitle: 'Advertising Cookies (Google AdSense)',
    adsDesc:
      'Used by Google and third-party vendors to serve ads, cap frequency, and—where consented—personalize ads.',
    clearLocalBtn: 'Clear Saved Local Data',
    clearedLocalMsg: 'Saved local scenarios cleared.',
    googleCmpBtn: 'Open Google EEA/UK/CH Consent Dialog',
    rejectOptional: 'Reject Optional',
    savePrefs: 'Save Preferences',
    acceptAll: 'Accept All',
    savedNotice: 'Preferences saved for this browser.',
    privacyLinkLabel: 'Read Privacy Policy',
    googleAdsOptOut: 'Google Ads Settings',
    aboutAdsOptOut: 'aboutads.info/choices',
    closeAria: 'Close cookie preferences dialog',
  },
  zh: {
    title: 'Cookie 与隐私偏好设置',
    subtitle:
      '您的财务测算数据 100% 在浏览器本地运行，绝不上传至服务器。您可随时在下方管理可选的统计与广告 Cookie 偏好。',
    necessaryTitle: '必要本地存储（LocalStorage）',
    necessaryDesc:
      '用于在您的浏览器本地保存语言偏好、已收藏的测算案例与隐私选择状态。',
    alwaysOn: '始终启用',
    analyticsTitle: '匿名访问统计（Google Analytics 4）',
    analyticsDesc:
      '用于汇总分析页面性能与工具使用情况，帮助改进计算器体验（不含任何财务输入数据）。',
    adsTitle: '广告与个性化 Cookie（Google AdSense）',
    adsDesc:
      '用于由 Google 及第三方供应商展示广告、控制频次，并在获得授权时提供个性化广告。',
    clearLocalBtn: '清除本地保存的测算数据',
    clearedLocalMsg: '已清除本浏览器保存的测算数据。',
    googleCmpBtn: '打开 Google EEA/UK/瑞士 同意管理面板',
    rejectOptional: '仅保留必要项',
    savePrefs: '保存当前偏好',
    acceptAll: '全部允许',
    savedNotice: '偏好设置已保存至当前浏览器。',
    privacyLinkLabel: '查看完整隐私政策',
    googleAdsOptOut: 'Google 广告设置退订',
    aboutAdsOptOut: '第三方广告退订入口',
    closeAria: '关闭 Cookie 偏好设置弹窗',
  },
  es: {
    title: 'Preferencias de Cookies y Privacidad',
    subtitle:
      'Sus cálculos financieros se ejecutan 100% en su navegador y nunca se envían a nuestros servidores. Administre las cookies opcionales abajo.',
    necessaryTitle: 'Almacenamiento Local Necesario',
    necessaryDesc:
      'Guarda localmente su idioma, escenarios guardados y esta preferencia de privacidad.',
    alwaysOn: 'Siempre Activo',
    analyticsTitle: 'Analítica Agregada (Google Analytics 4)',
    analyticsDesc:
      'Mide el rendimiento del sitio de forma agregada para mejorar las calculadoras.',
    adsTitle: 'Cookies Publicitarias (Google AdSense)',
    adsDesc:
      'Permiten a Google y socios mostrar anuncios y, cuando corresponda, personalizarlos.',
    clearLocalBtn: 'Borrar Datos Locales',
    clearedLocalMsg: 'Datos locales eliminados.',
    googleCmpBtn: 'Abrir Panel de Consentimiento Google (EEE/RU/CH)',
    rejectOptional: 'Rechazar Opcionales',
    savePrefs: 'Guardar Preferencias',
    acceptAll: 'Aceptar Todas',
    savedNotice: 'Preferencias guardadas en este navegador.',
    privacyLinkLabel: 'Política de Privacidad',
    googleAdsOptOut: 'Configuración de Anuncios de Google',
    aboutAdsOptOut: 'aboutads.info/choices',
    closeAria: 'Cerrar preferencias de cookies',
  },
  pt: {
    title: 'Preferências de Cookies e Privacidade',
    subtitle:
      'Seus cálculos financeiros rodam 100% no navegador e nunca são enviados aos nossos servidores. Gerencie cookies opcionais abaixo.',
    necessaryTitle: 'Armazenamento Local Necessário',
    necessaryDesc:
      'Armazena localmente seu idioma, cenários salvos e sua escolha de privacidade.',
    alwaysOn: 'Sempre Ativo',
    analyticsTitle: 'Análise Agregada (Google Analytics 4)',
    analyticsDesc:
      'Ajuda a medir o desempenho das páginas e aprimorar as calculadoras.',
    adsTitle: 'Cookies de Publicidade (Google AdSense)',
    adsDesc:
      'Usados pelo Google e parceiros para exibir anúncios e, quando consentido, personalizá-los.',
    clearLocalBtn: 'Limpar Dados Locais',
    clearedLocalMsg: 'Dados locais removidos.',
    googleCmpBtn: 'Abrir Painel de Consentimento Google (EEE/RU/CH)',
    rejectOptional: 'Rejeitar Opcionais',
    savePrefs: 'Salvar Preferências',
    acceptAll: 'Aceitar Todos',
    savedNotice: 'Preferências salvas neste navegador.',
    privacyLinkLabel: 'Política de Privacidade',
    googleAdsOptOut: 'Configurações de Anúncios do Google',
    aboutAdsOptOut: 'aboutads.info/choices',
    closeAria: 'Fechar preferências de cookies',
  },
};

function applyConsentToGtag(prefs: CookiePrefs) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: prefs.analytics ? 'granted' : 'denied',
      ad_storage: prefs.advertising ? 'granted' : 'denied',
      ad_user_data: prefs.advertising ? 'granted' : 'denied',
      ad_personalization: prefs.advertising ? 'granted' : 'denied',
    });
  }
}

export function PrivacyConsentButton({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const t = COPY[locale] || COPY.en;
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>({ analytics: true, advertising: true });
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [hasGoogleCmp, setHasGoogleCmp] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(PREF_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePrefs>;
        const restored: CookiePrefs = {
          analytics: parsed.analytics !== false,
          advertising: parsed.advertising !== false,
        };
        setPrefs(restored);
        applyConsentToGtag(restored);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleOpen = useCallback(() => {
    setStatusMessage('');
    const cmpReady =
      typeof window !== 'undefined' &&
      typeof window.googlefc?.showRevocationMessage === 'function';
    setHasGoogleCmp(cmpReady);
    setOpen(true);
  }, []);

  const persistPrefs = (next: CookiePrefs) => {
    setPrefs(next);
    try {
      window.localStorage.setItem(PREF_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    applyConsentToGtag(next);
    setStatusMessage(t.savedNotice);
  };

  const handleClearLocalData = () => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith('cre_') && key !== PREF_STORAGE_KEY) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // ignore
    }
    setStatusMessage(t.clearedLocalMsg);
  };

  const handleTriggerGoogleCmp = () => {
    if (typeof window !== 'undefined' && window.googlefc?.showRevocationMessage) {
      setOpen(false);
      if (Array.isArray(window.googlefc.callbackQueue)) {
        window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
      } else {
        window.googlefc.showRevocationMessage();
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        data-cookie-settings-trigger="true"
        className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
      >
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4 text-left"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 px-6 py-4 bg-slate-900 text-white">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <h2 id="cookie-settings-modal-title" className="text-base font-bold">
                  {t.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.closeAria}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <p className="text-xs text-slate-600 leading-relaxed">{t.subtitle}</p>

              {/* Strictly Necessary */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">{t.necessaryTitle}</span>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    {t.alwaysOn}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">{t.necessaryDesc}</p>
                <button
                  type="button"
                  onClick={handleClearLocalData}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.clearLocalBtn}</span>
                </button>
              </div>

              {/* Analytics Toggle */}
              <label className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3.5 cursor-pointer hover:border-emerald-300 transition-colors">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-900 block">{t.analyticsTitle}</span>
                  <span className="text-[11px] text-slate-600 leading-relaxed block">{t.analyticsDesc}</span>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer shrink-0"
                />
              </label>

              {/* Advertising Toggle */}
              <label className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3.5 cursor-pointer hover:border-emerald-300 transition-colors">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-900 block">{t.adsTitle}</span>
                  <span className="text-[11px] text-slate-600 leading-relaxed block">{t.adsDesc}</span>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.advertising}
                  onChange={(e) => setPrefs((p) => ({ ...p, advertising: e.target.checked }))}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer shrink-0"
                />
              </label>

              {/* Optional Google CMP trigger if available */}
              {hasGoogleCmp && (
                <button
                  type="button"
                  onClick={handleTriggerGoogleCmp}
                  className="w-full py-2 px-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t.googleCmpBtn}
                </button>
              )}

              {/* Status Feedback */}
              {statusMessage && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Direct External Opt-Out Links */}
              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-500 border-t border-slate-100">
                <Link
                  href={`/${locale}/privacy/`}
                  onClick={() => setOpen(false)}
                  className="font-semibold text-emerald-700 hover:underline"
                >
                  {t.privacyLinkLabel}
                </Link>
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-emerald-700 hover:underline"
                >
                  <span>{t.googleAdsOptOut}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-emerald-700 hover:underline"
                >
                  <span>{t.aboutAdsOptOut}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => persistPrefs({ analytics: false, advertising: false })}
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                {t.rejectOptional}
              </button>
              <button
                type="button"
                onClick={() => persistPrefs(prefs)}
                className="px-3.5 py-2 rounded-xl border border-emerald-600 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors cursor-pointer"
              >
                {t.savePrefs}
              </button>
              <button
                type="button"
                onClick={() => persistPrefs({ analytics: true, advertising: true })}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                {t.acceptAll}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
