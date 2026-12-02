import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { getContent } from '@/content';
import { LOCALES, SITE_URL, resolveLocale } from '@/lib/constants';
import { YieldOnCostCalculator } from '@/components/calculators/YieldOnCostCalculator';
import { JsonLd, getCalculatorJsonLd, getBreadcrumbJsonLd, getFaqPageJsonLd } from '@/components/seo/JsonLd';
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
  const content = getContent(locale).yieldOnCost;

  return buildSeoMetadata({
    path: 'calculators/yield-on-cost',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function YieldOnCostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).yieldOnCost;
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const homeLabel = isZh ? '首页' : isEs ? 'Inicio' : isPt ? 'Início' : 'Home';

  const calculatorSchema = getCalculatorJsonLd(
    content.h1,
    content.metaDescription,
    `${SITE_URL}/${locale}/calculators/yield-on-cost/`,
    locale
  );

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: homeLabel, url: `${SITE_URL}/${locale}/` },
    { name: content.h1, url: `${SITE_URL}/${locale}/calculators/yield-on-cost/` },
  ]);

  const faqSchema = getFaqPageJsonLd(content.faqs);

  return (
    <article className="space-y-10 py-4">
      <JsonLd data={[calculatorSchema, breadcrumbSchema, faqSchema]} />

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

      <section id="tool">
        <YieldOnCostCalculator locale={locale} />
      </section>

      <div className="max-w-4xl space-y-10">
        {/* Definition & Context */}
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
              <div key={idx} className="text-xs sm:text-sm flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2">
                <span className="font-bold text-slate-900 sm:min-w-[210px]">{v.label}:</span>
                <span className="text-slate-600">{v.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Hypothetical Example */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{content.exampleTitle}</h2>
          <div className="bg-slate-50 border-l-4 border-emerald-500 p-4 sm:p-6 rounded-r-xl text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {content.exampleContent}
          </div>
        </section>

        {/* 3 Common Underwriting Pitfalls */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            {isZh
              ? '测算 Yield on Cost 时常见的 3 个承销误区'
              : isEs
              ? '3 Errores Comunes al Evaluar Yield on Cost'
              : isPt
              ? '3 Erros Comuns ao Avaliar Yield on Cost'
              : '3 Common Yield on Cost Underwriting Pitfalls'}
          </h2>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed list-disc pl-5">
            {isZh ? (
              <>
                <li><strong>漏算软成本与建设期利息：</strong> 仅把“买价 + 硬装预算”计入总成本，而忽略建筑设计费、报建审批、过户费与施工期贷款利息，会系统性虚高 YoC。</li>
                <li><strong>按峰值理想租金计算稳定 NOI：</strong> 稳定期 NOI 必须扣除 5%–7% 正常空置率、市场化物业管理费以及改造后重估的房产税。</li>
                <li><strong>只对比买入 Cap Rate 而非压力退出 Cap Rate：</strong> 项目需要 12–24 个月才能稳定，应将 YoC 与未来上浮 +25 至 +50 bps 的保守退出 Cap Rate 对比。</li>
              </>
            ) : isEs ? (
              <>
                <li><strong>Omitir costos blandos y financieros:</strong> Sumar solo compra más obra dura sin incluir permisos, diseño, cierre e intereses de construcción infla artificialmente el YoC.</li>
                <li><strong>Usar rentas máximas sin normalizar gastos:</strong> El NOI estabilizado debe incorporar vacancia normalizada (5%–7%), honorarios de administración y reevaluación fiscal.</li>
                <li><strong>Comparar contra el Cap Rate actual y no el de salida:</strong> La estabilización tarda 12–24 meses; compare el YoC contra un Cap Rate de salida estresado (+25 a +50 pb).</li>
              </>
            ) : isPt ? (
              <>
                <li><strong>Omitir custos indiretos e financeiros:</strong> Somar apenas compra e obra direta sem projetos, licenças, fechamento e juros de obra infla artificialmente o YoC.</li>
                <li><strong>Usar aluguéis de pico sem normalizar despesas:</strong> O NOI estabilizado deve incluir vacância normalizada (5%–7%), taxa de gestão e reavaliação de impostos.</li>
                <li><strong>Comparar ao Cap Rate atual em vez do Cap Rate de saída:</strong> A estabilização leva 12–24 meses; compare o YoC a um Cap Rate de saída estressado (+25 a +50 bps).</li>
              </>
            ) : (
              <>
                <li><strong>Omitting soft costs and interest carry:</strong> Summing only acquisition price plus hard construction bids while ignoring permits, architectural fees, closing costs, and carry interest artificially inflates YoC.</li>
                <li><strong>Using peak pro-forma rents without expense normalization:</strong> Stabilized NOI must still include normalized 5%–7% vacancy, third-party management fees, and post-renovation property tax reassessment.</li>
                <li><strong>Comparing YoC to today’s cap rate instead of a stressed exit cap:</strong> Because stabilization takes 12–24 months, test your Development Spread against an Exit Cap Rate +25 to +50 bps wider than today’s market.</li>
              </>
            )}
          </ul>
        </section>

        {/* Visible Q&A matching FAQPage JSON-LD */}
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

        {/* Related Links */}
        <section className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-4">
          <h2 className="text-lg font-bold text-white">{content.relatedTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {content.relatedCalculators.map((rel) => {
              const href = rel.slug.startsWith('../')
                ? `/${locale}/${rel.slug.replace('../', '')}/`
                : `/${locale}/calculators/${rel.slug}/`;
              return (
                <Link
                  key={rel.slug}
                  href={href}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-4 flex items-center justify-between transition-all group"
                >
                  <span className="text-sm font-semibold text-slate-200 group-hover:text-emerald-400">
                    {rel.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </Link>
              );
            })}
          </div>
        </section>

        <ComplianceDisclaimer locale={locale} />
      </div>
    </article>
  );
}
