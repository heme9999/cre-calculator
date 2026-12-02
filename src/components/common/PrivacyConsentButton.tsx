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
  const handleOpenConsent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined' && window.googlefc?.showRevocationMessage) {
      e.preventDefault();
      window.googlefc.showRevocationMessage();
    }
  };

  return (
    <a
      href={`/${locale}/privacy/#cookie-choices`}
      onClick={handleOpenConsent}
      className="hover:text-emerald-400 transition-colors cursor-pointer"
    >
      {label}
    </a>
  );
}
