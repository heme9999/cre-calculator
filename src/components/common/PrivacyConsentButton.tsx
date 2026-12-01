'use client';

import React from 'react';
import { Locale } from '@/lib/constants';

declare global {
  interface Window {
    googlefc?: {
      callbackQueue?: Array<() => void>;
      showRevocationMessage?: () => void;
    };
  }
}

export function PrivacyConsentButton({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const handleOpenConsent = () => {
    if (typeof window !== 'undefined' && window.googlefc?.showRevocationMessage) {
      window.googlefc.showRevocationMessage();
    } else if (typeof window !== 'undefined') {
      window.location.href = `/${locale}/privacy/#cookie-choices`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleOpenConsent}
      className="hover:text-emerald-400 transition-colors text-left cursor-pointer"
    >
      {label}
    </button>
  );
}
