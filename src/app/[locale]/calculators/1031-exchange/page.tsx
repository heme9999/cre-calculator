import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { getContent } from '@/content';
import { LOCALES, SITE_URL, resolveLocale } from '@/lib/constants';
import { Exchange1031Calculator } from '@/components/calculators/Exchange1031Calculator';
import { JsonLd, getCalculatorJsonLd } from '@/components/seo/JsonLd';
import { ArrowRight, HelpCircle, BookOpen } from 'lucide-react';
import { ComplianceDisclaimer } from '@/components/common/ComplianceDisclaimer';

import { buildSeoMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).exchange1031;

  return buildSeoMetadata({
    path: 'calculators/1031-exchange',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function Exchange1031Page({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).exchange1031;
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const homeLabel = isZh ? '首页' : isEs ? 'Inicio' : isPt ? 'Início' : 'Home';

  const jsonLdData = getCalculatorJsonLd(
    content.h1,
    content.metaDescription,
    `${SITE_URL}/${locale}/calculators/1031-exchange/`,
    locale
  );

  return (
    <article className="space-y-10 py-4">
      <JsonLd data={jsonLdData} />

      {/* Page Header */}
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <nav className="text-xs font-medium text-slate-500 flex items-center gap-1.5 mb-2">
          <Link href={`/${locale}/`} className="hover:text-emerald-600">{homeLabel}</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{content.h1}</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {content.h1}
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
          {content.subtitle}
        </p>
      </header>

      {/* Interactive Tool */}
      <section id="tool">
        <Exchange1031Calculator locale={locale} />
      </section>

      {/* Content Body Section */}
      <div className="max-w-4xl space-y-12">
        {/* What Is & Why It Matters */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            {content.whatIsTitle}
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {content.whatIsContent}
          </p>
        </section>

        {/* Formula */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{content.formulaTitle}</h2>
          <div className="bg-slate-900 text-emerald-400 font-mono text-sm sm:text-base p-4 rounded-xl shadow-inner whitespace-pre-line">
            <code>{content.formulaCode}</code>
          </div>
          <div className="space-y-2 pt-2">
            {content.formulaVariables.map((v, idx) => (
              <div key={idx} className="text-xs sm:text-sm flex items-start gap-2">
                <span className="font-bold text-slate-900 min-w-[180px]">{v.label}:</span>
                <span className="text-slate-600">{v.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Worked Example */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{content.exampleTitle}</h2>
          <div className="bg-slate-50 border-l-4 border-emerald-500 p-4 rounded-r-xl text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {content.exampleContent}
          </div>
          <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
            <p className="font-bold text-slate-800">
              {isZh ? '官方税法与 IRS 出处链接：' : isEs ? 'Fuentes Fiscales Oficiales del IRS:' : isPt ? 'Fontes Fiscais Oficiais do IRS:' : 'Official IRS & Statutory Sources:'}
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 list-disc list-inside">
              <li>
                <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-medium">
                  IRS Rev. Proc. 2025-32 (2026 Tax Brackets)
                </a>
              </li>
              <li>
                <a href="https://www.irs.gov/taxtopics/tc409" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-medium">
                  IRS Topic No. 409 (Capital Gains &amp; §1250 25% Rate)
                </a>
              </li>
              <li>
                <a href="https://www.irs.gov/individuals/net-investment-income-tax" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-medium">
                  IRS Net Investment Income Tax (3.8% NIIT / IRC §1411)
                </a>
              </li>
              <li>
                <a href="https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-medium">
                  IRS Section 1031 Like-Kind Exchanges (45/180-Day Rules)
                </a>
              </li>
              <li>
                <a href="https://www.irs.gov/forms-pubs/about-form-8824" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-medium">
                  IRS Form 8824 (Like-Kind Exchanges)
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            {content.faqTitle}
          </h2>
          <div className="space-y-6 divide-y divide-slate-100">
            {content.faqs.map((faq, idx) => (
              <div key={idx} className={idx > 0 ? 'pt-6' : ''}>
                <h3 className="text-base font-bold text-slate-900 mb-2">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 1031 Guide Banner */}
        <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              {isZh
                ? '1031 Exchange 完整操作流程指南'
                : isEs
                ? 'Guía Completa del Proceso de Intercambio 1031'
                : isPt
                ? 'Guia Completo do Processo de Troca 1031'
                : 'The Complete 1031 Exchange Process Guide'}
            </h3>
            <p className="text-xs text-emerald-800 leading-relaxed">
              {isZh
                ? '一步步讲解如何寻找合格中介(QI)，以及45天确认期和180天交割期的硬性规定。'
                : isEs
                ? 'Paso a paso sobre selección de intermediario calificado (QI), identificación a 45 días y reglas de cierre a 180 días.'
                : isPt
                ? 'Passo a passo sobre seleção de intermediário qualificado (QI), prazo de identificação de 45 dias e fechamento em 180 dias.'
                : 'Step-by-step walkthrough on QI selection, 45-day identification, and 180-day closing rules.'}
            </p>
          </div>
          <Link
            href={`/${locale}/guides/1031-exchange-process/`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 transition-colors shadow-xs"
          >
            <span>
              {isZh
                ? '阅读流程指南'
                : isEs
                ? 'Leer Guía del Proceso'
                : isPt
                ? 'Ler Guia do Processo'
                : 'Read Guide'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Related Calculators */}
        <section className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-4">
          <h2 className="text-lg font-bold text-white">{content.relatedTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.relatedCalculators.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.slug === 'deal-analyzer' ? `/${locale}/tools/deal-analyzer/` : `/${locale}/calculators/${rel.slug}/`}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-4 flex items-center justify-between transition-all group"
              >
                <span className="text-sm font-semibold text-slate-200 group-hover:text-emerald-400">
                  {rel.title}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </section>

        <ComplianceDisclaimer locale={locale} />
      </div>
    </article>
  );
}
