import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { getContent } from '@/content';
import { LOCALES, SITE_URL, resolveLocale } from '@/lib/constants';
import { IrrCalculator } from '@/components/calculators/IrrCalculator';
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
  const content = getContent(locale).irr;

  return buildSeoMetadata({
    path: 'calculators/irr',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function IrrPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).irr;
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const homeLabel = isZh ? '首页' : isEs ? 'Inicio' : isPt ? 'Início' : 'Home';

  const calculatorSchema = getCalculatorJsonLd(
    content.h1,
    content.metaDescription,
    `${SITE_URL}/${locale}/calculators/irr/`,
    locale
  );

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: homeLabel, url: `${SITE_URL}/${locale}/` },
    { name: content.h1, url: `${SITE_URL}/${locale}/calculators/irr/` },
  ]);

  const faqSchema = getFaqPageJsonLd(content.faqs);

  return (
    <div className="space-y-10 py-4">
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
        <IrrCalculator locale={locale} />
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
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
            {isZh ? (
              <>
                想查看完整术语解释与 Core / Value-Add / Opportunistic 目标区间，可参阅{' '}
                <Link href={`/${locale}/glossary/irr/`} className="text-emerald-700 hover:underline font-semibold">
                  IRR（内部收益率）术语词条
                </Link>
                ，或在{' '}
                <Link href={`/${locale}/guides/cash-on-cash-vs-irr/`} className="text-emerald-700 hover:underline font-semibold">
                  Cash-on-Cash vs IRR 指南
                </Link>
                {' '}中对比单年与多年期回报。
              </>
            ) : isEs ? (
              <>
                Para consultar la definición completa y rangos objetivo por estrategia, visite el{' '}
                <Link href={`/${locale}/glossary/irr/`} className="text-emerald-700 hover:underline font-semibold">
                  glosario de TIR (IRR)
                </Link>
                {' '}o compare los retornos de primer año frente a 5 años en nuestra{' '}
                <Link href={`/${locale}/guides/cash-on-cash-vs-irr/`} className="text-emerald-700 hover:underline font-semibold">
                  guía de Cash-on-Cash vs IRR
                </Link>
                .
              </>
            ) : isPt ? (
              <>
                Para consultar a definição completa e faixas-alvo por estratégia, acesse o{' '}
                <Link href={`/${locale}/glossary/irr/`} className="text-emerald-700 hover:underline font-semibold">
                  glossário de TIR (IRR)
                </Link>
                {' '}ou compare retornos do 1º ano versus 5 anos em nosso{' '}
                <Link href={`/${locale}/guides/cash-on-cash-vs-irr/`} className="text-emerald-700 hover:underline font-semibold">
                  guia Cash-on-Cash vs IRR
                </Link>
                .
              </>
            ) : (
              <>
                For full underwriting definitions and target return benchmarks by asset strategy, read our{' '}
                <Link href={`/${locale}/glossary/irr/`} className="text-emerald-700 hover:underline font-semibold">
                  IRR Glossary Guide
                </Link>
                {' '}or compare Year-1 yield against 5-year compounded returns in{' '}
                <Link href={`/${locale}/guides/cash-on-cash-vs-irr/`} className="text-emerald-700 hover:underline font-semibold">
                  Cash-on-Cash Return vs IRR
                </Link>
                .
              </>
            )}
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
              ? '测算 IRR 时常见的 3 个承销误区'
              : isEs
              ? '3 Errores Comunes al Evaluar la TIR (IRR)'
              : isPt
              ? '3 Erros Comuns ao Avaliar a TIR (IRR)'
              : '3 Common IRR Underwriting Pitfalls'}
          </h2>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed list-disc pl-5">
            {isZh ? (
              <>
                <li><strong>过度依赖第 5 年退出估值：</strong> 若项目第 5 年卖出所得占总现金流的 70% 以上，略微乐观的 Exit Cap Rate 假设就能掩盖前 4 年运营现金流偏弱的事实。</li>
                <li><strong>遗漏卖出端交易摩擦成本：</strong> 实际卖出商业物业需扣除 2%–5% 的经纪佣金、过户税费与法律费用；输入净卖出所得前务必先扣减上述费用。</li>
                <li><strong>忽略再投资收益率假设：</strong> IRR 数学模型隐含“中间年度分红也能按同样高 IRR 再投资”，但现实中年度小额现金流往往只能存放在低息现金账户中。</li>
              </>
            ) : isEs ? (
              <>
                <li><strong>Dependencia excesiva del valor terminal:</strong> Si más del 70% del retorno proviene de la venta en el Año 5, un Cap Rate de salida optimista puede ocultar flujos operativos débiles.</li>
                <li><strong>Omitir costos de venta al cierre:</strong> Descuente siempre entre 2% y 5% por corretaje, impuestos de transferencia y cierre legal antes de ingresar el valor neto de venta.</li>
                <li><strong>Sesgo de tasa de reinversión:</strong> La fórmula asume implícitamente que los flujos intermedios se reinvierten a la misma TIR, algo difícil en distribuciones anuales pequeñas.</li>
              </>
            ) : isPt ? (
              <>
                <li><strong>Dependência excessiva do valor terminal:</strong> Se mais de 70% do retorno vier da venda no 5º ano, um Cap Rate de saída otimista pode mascarar fluxos operacionais fracos.</li>
                <li><strong>Omitir custos de venda na saída:</strong> Deduzir sempre 2%–5% de corretagem, impostos de transferência e fechamento jurídico antes de informar o valor líquido da venda.</li>
                <li><strong>Ilusão da taxa de reinvestimento:</strong> A matemática da TIR presume que distribuições intermediárias serão reinvestidas à mesma taxa elevada.</li>
              </>
            ) : (
              <>
                <li><strong>Over-reliance on Year-5 terminal value:</strong> When 70%+ of total return comes from exit proceeds, an aggressive Exit Cap Rate assumption can mask weak Year 1–4 operating cash flow.</li>
                <li><strong>Ignoring 2%–5% selling friction:</strong> Brokerage commissions, transfer taxes, and legal closing fees directly reduce net sale proceeds—always enter proceeds net of disposition costs.</li>
                <li><strong>Reinvestment-rate illusion:</strong> Standard IRR mathematically assumes intermediate annual distributions are reinvested at the same IRR, whereas real-world cash distributions typically earn money-market yields.</li>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
    </div>
  );
}
