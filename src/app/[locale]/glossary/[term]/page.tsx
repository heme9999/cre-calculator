import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { LOCALES, SITE_URL, resolveLocale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { glossaryContent, GLOSSARY_SLUGS, GlossarySlug } from '@/content/glossary';
import { JsonLd, getBreadcrumbJsonLd, getFaqPageJsonLd } from '@/components/seo/JsonLd';
import { BookOpen, Calculator, ArrowRight, HelpCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ComplianceDisclaimer } from '@/components/common/ComplianceDisclaimer';

export function generateStaticParams() {
  const params: { locale: string; term: string }[] = [];
  for (const locale of LOCALES) {
    for (const term of GLOSSARY_SLUGS) {
      params.push({ locale, term });
    }
  }
  return params;
}

interface PageProps {
  params: Promise<{ locale: string; term: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const termSlug = resolvedParams.term as GlossarySlug;
  const termsMap = glossaryContent[locale] || glossaryContent.en;
  const item = termsMap[termSlug];

  if (!item) return {};

  return buildSeoMetadata({
    path: `glossary/${termSlug}`,
    locale,
    title: item.metaTitle,
    description: item.metaDescription,
  });
}

export default async function GlossaryTermPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';
  const termSlug = resolvedParams.term as GlossarySlug;
  const termsMap = glossaryContent[locale] || glossaryContent.en;
  const item = termsMap[termSlug];

  if (!item) {
    notFound();
  }

  const currentUrl = `${SITE_URL}/${locale}/glossary/${item.slug}/`;

  const homeLabel = isZh ? '首页' : isEs ? 'Inicio' : isPt ? 'Início' : 'Home';
  const glossaryLabel = isZh ? 'CRE 词汇表' : isEs ? 'Glosario' : isPt ? 'Glossário' : 'Glossary';

  const definedTermSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: item.fullName,
    termCode: item.term,
    description: item.shortDefinition,
    url: currentUrl,
    inDefinedTermSet: `${SITE_URL}/${locale}/glossary/`,
  };

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: homeLabel, url: `${SITE_URL}/${locale}/` },
    { name: glossaryLabel, url: `${SITE_URL}/${locale}/glossary/` },
    { name: item.term, url: currentUrl },
  ]);

  const faqSchema = getFaqPageJsonLd(item.faqs);

  const otherTerms = GLOSSARY_SLUGS.filter((s) => s !== item.slug);

  const toolBadgeText = isZh
    ? '配套交互工具'
    : isEs
    ? 'Herramienta Interactiva'
    : isPt
    ? 'Ferramenta Interativa'
    : 'Interactive Tool';

  const whatIsTitle = isZh
    ? `什么是 ${item.term} (${item.fullName})？`
    : isEs
    ? `¿Qué es ${item.term} (${item.fullName})?`
    : isPt
    ? `O que é ${item.term} (${item.fullName})?`
    : `What is ${item.term} (${item.fullName})?`;

  const whyItMattersTitle = isZh
    ? '为什么这个指标在商业地产中至关重要？'
    : isEs
    ? '¿Por qué esta métrica es fundamental en bienes raíces comerciales?'
    : isPt
    ? 'Por que esta métrica é fundamental no setor imobiliário comercial?'
    : 'Why This Metric Matters in CRE Underwriting';

  const formulaTitle = isZh
    ? `${item.term} 计算公式`
    : isEs
    ? `Fórmula y Ecuación de ${item.term}`
    : isPt
    ? `Fórmula e Equação do ${item.term}`
    : `${item.term} Formula & Equation`;

  const analysisPrefix = isZh
    ? '分析解读：'
    : isEs
    ? 'Interpretación y Análisis: '
    : isPt
    ? 'Interpretação e Análise: '
    : 'Analysis: ';

  const benchmarksTitle = isZh
    ? `${item.term} 行业经验法则与参考基准`
    : isEs
    ? `Reglas Prácticas y Puntos de Referencia de ${item.term}`
    : isPt
    ? `Regras Práticas e Parâmetros de Mercado do ${item.term}`
    : `${item.term} Industry Rules of Thumb & Benchmarks`;

  const faqsTitle = isZh
    ? '常见问题与专家解答 (FAQs)'
    : isEs
    ? 'Preguntas Frecuentes y Respuestas de Expertos (FAQs)'
    : isPt
    ? 'Perguntas Frequentes e Respostas de Especialistas (FAQs)'
    : 'Frequently Asked Questions (FAQs)';

  const exploreOtherTitle = isZh
    ? '浏览其他商业地产核心词汇'
    : isEs
    ? 'Explorar Otros Términos Clave de CRE'
    : isPt
    ? 'Explorar Outros Termos Chave de CRE'
    : 'Explore Other CRE Glossary Terms';

  return (
    <article className="space-y-10 py-4 max-w-4xl mx-auto">
      <JsonLd data={[definedTermSchema, breadcrumbSchema, faqSchema]} />

      {/* Header */}
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <nav className="text-xs font-medium text-slate-500 flex items-center gap-1.5 mb-2 flex-wrap">
          <Link href={`/${locale}/`} className="hover:text-emerald-600">{homeLabel}</Link>
          <span>/</span>
          <Link href={`/${locale}/glossary/`} className="hover:text-emerald-600">
            {glossaryLabel}
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{item.term}</span>
        </nav>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{item.term}</span>
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            {item.fullName}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {item.h1}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed font-medium">
          {item.shortDefinition}
        </p>
      </header>

      {/* Interactive Tool Banner (Reverse Keyword Anchor Link) */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider">
            <Calculator className="w-3 h-3" />
            <span>{toolBadgeText}</span>
          </div>
          <h2 className="text-xl font-bold text-white">{item.calculatorCta.title}</h2>
          <p className="text-xs text-emerald-100 leading-relaxed">{item.calculatorCta.desc}</p>
        </div>
        <Link
          href={`/${locale}/${item.calculatorCta.url}/`}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 active:scale-95 font-bold text-xs shrink-0 transition-all shadow-sm"
        >
          <span>{item.calculatorCta.anchorText}</span>
          <ArrowRight className="w-4 h-4 text-emerald-700" />
        </Link>
      </section>

      {/* Full Definition & Why It Matters */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            {whatIsTitle}
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {item.fullDefinition}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{whyItMattersTitle}</span>
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            {item.whyItMatters}
          </p>
        </div>
      </section>

      {/* Mathematical Formula */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          {formulaTitle}
        </h2>
        <div className="bg-slate-900 text-emerald-400 font-mono text-sm sm:text-base p-4 rounded-xl shadow-inner">
          <code>{item.formula}</code>
        </div>
        <div className="space-y-2 pt-2 text-xs sm:text-sm text-slate-600">
          {item.variables.map((v, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2">
              <span className="font-bold text-slate-900 sm:min-w-[160px]">{v.name}:</span>
              <span className="text-slate-600 break-words">{v.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Worked Example */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-xl font-bold text-slate-900">{item.example.title}</h2>
        <div className="bg-slate-50 border-l-4 border-emerald-500 p-4 sm:p-6 rounded-r-xl text-sm text-slate-700 leading-relaxed space-y-3">
          <p>{item.example.scenario}</p>
          <div className="p-3 bg-white rounded-lg border border-slate-200 font-mono text-xs sm:text-sm font-bold text-emerald-800">
            {item.example.calculation}
          </div>
          <p className="text-xs sm:text-sm text-slate-800 font-medium">
            <strong>{analysisPrefix}</strong>{item.example.interpretation}
          </p>
        </div>
      </section>

      {/* Rules of Thumb & Benchmarks */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-emerald-600" />
          {benchmarksTitle}
        </h2>
        <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pl-5 list-disc leading-relaxed">
          {item.benchmarks.map((b, idx) => (
            <li key={idx}>{b}</li>
          ))}
        </ul>
      </section>

      {/* FAQs */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-emerald-600" />
          {faqsTitle}
        </h2>
        <div className="space-y-6 divide-y divide-slate-100">
          {item.faqs.map((faq, idx) => (
            <div key={idx} className={idx > 0 ? 'pt-6' : ''}>
              <h3 className="text-base font-bold text-slate-900 mb-2">{faq.question}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Calculators & Underwriting Guides */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-emerald-600" />
          {locale === 'zh'
            ? '相关计算器与承销实务指南'
            : locale === 'es'
            ? 'Calculadoras y Guías de Análisis Relacionadas'
            : locale === 'pt'
            ? 'Calculadoras e Guias de Análise Relacionados'
            : 'Related Calculators & Underwriting Guides'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(
            {
              noi: [
                { href: `/${locale}/calculators/noi/`, label: { en: 'NOI Calculator', zh: 'NOI 净营业收入计算器', es: 'Calculadora de NOI', pt: 'Calculadora de NOI' } },
                { href: `/${locale}/guides/how-to-estimate-noi/`, label: { en: 'How to Estimate NOI Guide', zh: '如何估算 NOI 指南', es: 'Guía Cómo Estimar el NOI', pt: 'Guia Como Estimar o NOI' } },
                { href: `/${locale}/tools/deal-analyzer/`, label: { en: 'CRE Deal Analyzer', zh: '商业地产全流程交易分析器', es: 'Analizador de Operaciones CRE', pt: 'Analisador de Negócios CRE' } },
              ],
              'cap-rate': [
                { href: `/${locale}/calculators/cap-rate/`, label: { en: 'Cap Rate Calculator', zh: 'Cap Rate 资本化率计算器', es: 'Calculadora de Cap Rate', pt: 'Calculadora de Cap Rate' } },
                { href: `/${locale}/guides/cap-rate-benchmarks-by-city/`, label: { en: 'US Cap Rate Benchmarks Guide', zh: '美国商业地产 Cap Rate 基准指南', es: 'Guía de Puntos de Referencia de Cap Rate', pt: 'Guia de Padrões de Cap Rate' } },
                { href: `/${locale}/tools/deal-analyzer/`, label: { en: 'CRE Deal Analyzer', zh: '商业地产全流程交易分析器', es: 'Analizador de Operaciones CRE', pt: 'Analisador de Negócios CRE' } },
              ],
              dscr: [
                { href: `/${locale}/calculators/dscr/`, label: { en: 'DSCR Calculator', zh: 'DSCR 偿债覆盖率计算器', es: 'Calculadora de DSCR', pt: 'Calculadora de DSCR' } },
                { href: `/${locale}/guides/dscr-complete-guide/`, label: { en: 'DSCR Complete Guide', zh: 'DSCR 偿债覆盖率完整指南', es: 'Guía Completa de DSCR', pt: 'Guia Completo de DSCR' } },
                { href: `/${locale}/calculators/apartment-building-mortgage/`, label: { en: 'Apartment Mortgage Calculator', zh: '公寓大楼商业贷款计算器', es: 'Calculadora Hipotecaria Multifamiliar', pt: 'Calculadora de Financiamento Multifamiliar' } },
              ],
              ber: [
                { href: `/${locale}/calculators/break-even-ratio/`, label: { en: 'Break-Even Ratio Calculator', zh: 'BER 盈亏平衡率计算器', es: 'Calculadora de Break-Even Ratio', pt: 'Calculadora de Break-Even Ratio' } },
                { href: `/${locale}/guides/commercial-real-estate-underwriting-checklist/`, label: { en: 'CRE Underwriting Checklist', zh: '商业地产承销核查清单', es: 'Lista de Verificación de Suscripción CRE', pt: 'Checklist de Subscrição CRE' } },
                { href: `/${locale}/tools/deal-analyzer/`, label: { en: 'CRE Deal Analyzer', zh: '商业地产全流程交易分析器', es: 'Analizador de Operaciones CRE', pt: 'Analisador de Negócios CRE' } },
              ],
              beo: [
                { href: `/${locale}/calculators/break-even-ratio/`, label: { en: 'Break-Even Ratio & Occupancy Calculator', zh: 'BER 与盈亏平衡出租率计算器', es: 'Calculadora de BER y Ocupación', pt: 'Calculadora de BER e Ocupação' } },
                { href: `/${locale}/guides/how-to-underwrite-a-deal/`, label: { en: 'How to Underwrite a CRE Deal', zh: '商业地产承销全流程指南', es: 'Cómo Evaluar una Inversión CRE', pt: 'Como Analisar um Imóvel Comercial' } },
                { href: `/${locale}/tools/deal-analyzer/`, label: { en: 'CRE Deal Analyzer', zh: '商业地产全流程交易分析器', es: 'Analizador de Operaciones CRE', pt: 'Analisador de Negócios CRE' } },
              ],
              irr: [
                { href: `/${locale}/calculators/irr/`, label: { en: '5-Year IRR Calculator', zh: '5 年期 IRR 内部收益率计算器', es: 'Calculadora de TIR (IRR a 5 Años)', pt: 'Calculadora de TIR (IRR em 5 Anos)' } },
                { href: `/${locale}/calculators/cash-on-cash/`, label: { en: 'Cash-on-Cash Return Calculator', zh: '现金回报率 (CoC) 计算器', es: 'Calculadora de Retorno sobre Efectivo', pt: 'Calculadora de Retorno sobre Caixa' } },
                { href: `/${locale}/guides/cash-on-cash-vs-irr/`, label: { en: 'Cash-on-Cash vs. IRR Guide', zh: 'CoC 与 IRR 对比指南', es: 'Guía CoC vs. IRR', pt: 'Guia CoC vs. IRR' } },
                { href: `/${locale}/calculators/lease-vs-buy/`, label: { en: 'Lease vs. Buy Calculator', zh: '租买对比计算器', es: 'Calculadora Comparativa de Arrendamiento vs. Compra', pt: 'Calculadora de Locação vs. Compra' } },
              ],
              grm: [
                { href: `/${locale}/calculators/cap-rate/`, label: { en: 'Cap Rate Calculator', zh: 'Cap Rate 资本化率计算器', es: 'Calculadora de Cap Rate', pt: 'Calculadora de Cap Rate' } },
                { href: `/${locale}/calculators/noi/`, label: { en: 'NOI Calculator', zh: 'NOI 净营业收入计算器', es: 'Calculadora de NOI', pt: 'Calculadora de NOI' } },
                { href: `/${locale}/guides/how-to-underwrite-a-deal/`, label: { en: 'How to Underwrite a CRE Deal', zh: '商业地产承销全流程指南', es: 'Cómo Evaluar una Inversión CRE', pt: 'Como Analisar um Imóvel Comercial' } },
              ],
              'debt-yield': [
                { href: `/${locale}/calculators/debt-yield/`, label: { en: 'Debt Yield Calculator', zh: 'Debt Yield 债务收益率计算器', es: 'Calculadora de Debt Yield', pt: 'Calculadora de Debt Yield' } },
                { href: `/${locale}/calculators/dscr/`, label: { en: 'DSCR Calculator', zh: 'DSCR 偿债覆盖率计算器', es: 'Calculadora de DSCR', pt: 'Calculadora de DSCR' } },
                { href: `/${locale}/guides/dscr-complete-guide/`, label: { en: 'DSCR Complete Guide', zh: 'DSCR 偿债覆盖率完整指南', es: 'Guía Completa de DSCR', pt: 'Guia Completo de DSCR' } },
                { href: `/${locale}/tools/deal-analyzer/`, label: { en: 'CRE Deal Analyzer', zh: '商业地产全流程交易分析器', es: 'Analizador de Operaciones CRE', pt: 'Analisador de Negócios CRE' } },
              ],
              'cash-on-cash': [
                { href: `/${locale}/calculators/cash-on-cash/`, label: { en: 'Cash-on-Cash Calculator', zh: 'Cash-on-Cash 现金回报率计算器', es: 'Calculadora Cash-on-Cash', pt: 'Calculadora Cash-on-Cash' } },
                { href: `/${locale}/guides/cap-rate-vs-cash-on-cash-return/`, label: { en: 'Cap Rate vs. Cash-on-Cash Guide', zh: 'Cap Rate 与 CoC 对比指南', es: 'Guía Cap Rate vs. Cash-on-Cash', pt: 'Guia Cap Rate vs. Cash-on-Cash' } },
                { href: `/${locale}/tools/deal-analyzer/`, label: { en: 'CRE Deal Analyzer', zh: '商业地产全流程交易分析器', es: 'Analizador de Operaciones CRE', pt: 'Analisador de Negócios CRE' } },
              ],
              'yield-on-cost': [
                { href: `/${locale}/calculators/yield-on-cost/`, label: { en: 'Yield on Cost Calculator', zh: 'Yield on Cost 成本收益率计算器', es: 'Calculadora Yield on Cost', pt: 'Calculadora Yield on Cost' } },
                { href: `/${locale}/calculators/cap-rate/`, label: { en: 'Cap Rate Calculator', zh: 'Cap Rate 资本化率计算器', es: 'Calculadora de Cap Rate', pt: 'Calculadora de Cap Rate' } },
                { href: `/${locale}/calculators/irr/`, label: { en: 'IRR Calculator', zh: 'IRR 内部收益率计算器', es: 'Calculadora de IRR', pt: 'Calculadora de IRR' } },
              ],
              '1031-exchange': [
                { href: `/${locale}/calculators/1031-exchange/`, label: { en: '1031 Exchange Calculator', zh: '1031 Exchange 延税计算器', es: 'Calculadora 1031 Exchange', pt: 'Calculadora 1031 Exchange' } },
                { href: `/${locale}/guides/1031-exchange-process/`, label: { en: '1031 Exchange Process Guide', zh: '1031 Exchange 流程指南', es: 'Guía de Intercambio 1031', pt: 'Guia de Troca 1031' } },
                { href: `/${locale}/calculators/cap-rate/`, label: { en: 'Cap Rate Calculator', zh: 'Cap Rate 资本化率计算器', es: 'Calculadora de Cap Rate', pt: 'Calculadora de Cap Rate' } },
              ],
              'lease-vs-buy': [
                { href: `/${locale}/calculators/lease-vs-buy/`, label: { en: 'Lease vs. Buy Calculator', zh: '租买对比计算器', es: 'Calculadora Arrendamiento vs. Compra', pt: 'Calculadora Locação vs. Compra' } },
                { href: `/${locale}/guides/buy-vs-lease-decision-framework/`, label: { en: 'Buying vs. Leasing Guide', zh: '商业物业租买决策指南', es: 'Guía Comprar vs. Arrendar', pt: 'Guia Comprar vs. Locar' } },
                { href: `/${locale}/calculators/loan-payment/`, label: { en: 'Commercial Loan Payment Calculator', zh: '商业贷款月供计算器', es: 'Calculadora de Préstamo Comercial', pt: 'Calculadora de Financiamento Comercial' } },
              ],
            } as Record<GlossarySlug, { href: string; label: Record<string, string> }[]>
          )[termSlug]?.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 px-4 py-3 text-xs sm:text-sm font-semibold text-slate-800 transition-colors"
            >
              <span>{link.label[locale] || link.label.en}</span>
              <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* Explore Other Terms */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-4">
        <h2 className="text-lg font-bold text-white">
          {exploreOtherTitle}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {otherTerms.map((s) => {
            const other = termsMap[s];
            if (!other) return null;
            return (
              <Link
                key={s}
                href={`/${locale}/glossary/${s}/`}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-3 flex flex-col justify-between group transition-all"
              >
                <span className="text-sm font-black text-emerald-400 group-hover:text-emerald-300">
                  {other.term}
                </span>
                <span className="text-[11px] text-slate-300 line-clamp-1 mt-1">
                  {other.fullName}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <ComplianceDisclaimer locale={locale} />
    </article>
  );
}
