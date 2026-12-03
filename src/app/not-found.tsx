import Link from 'next/link';
import './globals.css';
import { Building2, Home, Calculator, BookOpen, Compass } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SafeEmailLink } from '@/components/common/SafeEmail';
import { GA_MEASUREMENT_ID } from '@/lib/constants';

export default function NotFound() {
  return (
    <html lang="en" className="h-full">
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}',{anonymize_ip:true});`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
        <Header locale="en" />

        <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 mb-6 border border-emerald-100 shadow-xs">
            <Compass className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            404 — Page Not Found
          </h1>
          <p className="text-base text-slate-600 max-w-md mx-auto mb-10 leading-relaxed">
            The page you are looking for doesn’t exist, has been moved, or the link may be outdated.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-xl mx-auto mb-10">
            <Link
              href="/en/"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-sm transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Home className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Home</span>
                <span className="block text-xs text-slate-500">Overview & primary tools</span>
              </div>
            </Link>

            <Link
              href="/en/calculators/cap-rate/"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-sm transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Cap Rate Calculator</span>
                <span className="block text-xs text-slate-500">Calculate capitalization rates</span>
              </div>
            </Link>

            <Link
              href="/en/tools/deal-analyzer/"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-sm transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Deal Analyzer</span>
                <span className="block text-xs text-slate-500">Full CRE underwriting suite</span>
              </div>
            </Link>

            <Link
              href="/en/guides/"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-sm transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Guides & Glossary</span>
                <span className="block text-xs text-slate-500">Institutional CRE tutorials</span>
              </div>
            </Link>
          </div>

          <div className="text-xs text-slate-500">
            Need assistance? Contact us at{' '}
            <SafeEmailLink className="text-emerald-600 underline hover:text-emerald-500" />
          </div>
        </main>

        <Footer locale="en" />
      </body>
    </html>
  );
}
