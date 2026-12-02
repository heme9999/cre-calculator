import React from 'react';
import '../globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LOCALES } from '@/lib/constants';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const resolvedParams = await params;
  const rawLocale = resolvedParams.locale;
  const locale = (rawLocale === 'zh' || rawLocale === 'es' || rawLocale === 'pt') ? rawLocale : 'en';
  let lang = 'en-US';
  if (locale === 'zh') lang = 'zh-Hans';
  else if (locale === 'es') lang = 'es';
  else if (locale === 'pt') lang = 'pt';

  return (
    <html lang={lang} className="h-full">
      <head>
        <script
          async
          src="https://fundingchoicesmessages.google.com/i/pub-5365178989588106?ers=1"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function signalGooglefcPresent(){if(!window.frames['googlefcPresent']){if(document.body){var iframe=document.createElement('iframe');iframe.style.cssText='width:0;height:0;border:none;z-index:-1000;left:-1000px;top:-1000px;display:none';iframe.name='googlefcPresent';document.body.appendChild(iframe);}else{setTimeout(signalGooglefcPresent,0);}}}signalGooglefcPresent();})();`,
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5365178989588106"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
        <Header locale={locale} />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
