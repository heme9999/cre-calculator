import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { getContent } from '@/content';
import { LOCALES, SITE_URL, resolveLocale } from '@/lib/constants';
import { JsonLd, getWebSiteJsonLd, getFaqPageJsonLd, getOrganizationJsonLd } from '@/components/seo/JsonLd';
import { Calculator, ArrowRight, TrendingUp, ShieldCheck, Zap, Workflow, BookOpen, Layers, HelpCircle, CheckCircle, UserCheck, Calendar, ExternalLink } from 'lucide-react';
import { DealAnalyzerPreview } from '@/components/home/DealAnalyzerPreview';
import { buildSeoMetadata } from '@/lib/seo';
import { getUiTranslations } from '@/lib/translations';
import { HOME_SECTIONS } from '@/content/homeSections';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale);

  return buildSeoMetadata({
    path: '',
    locale,
    title: content.home.metaTitle,
    description: content.home.metaDescription,
  });
}

export default async function HomePage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale);
  const home = content.home;
  const t = getUiTranslations(locale);

  const homeData = HOME_SECTIONS[locale] || HOME_SECTIONS.en;

  const workflowVisual = ({
    en: {
      alt: 'Commercial real estate underwriting workflow diagram from NOI to Cap Rate, DSCR debt sizing, leveraged cash return, and downside stress testing',
      caption: 'Five-stage commercial underwriting sequence: NOI → Cap Rate → DSCR → Cash-on-Cash → Stress Test.',
      refsHeading: 'Primary Reference Sources & Underwriting Standards',
      refs: [
        {
          label: 'Federal Reserve H.15 — Selected Interest Rates',
          href: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: 'IRS — Like-Kind Exchanges (IRC §1031)',
          href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips',
        },
        {
          label: 'Freddie Mac Optigo® — Fixed-Rate Multifamily Term Sheet',
          href: 'https://mf.freddiemac.com/docs/product/fixed_rate.pdf',
        },
      ],
    },
    zh: {
      alt: '商业地产承销五步流程图：从净营业收入 NOI、资本化率 Cap Rate、偿债覆盖率 DSCR、现金回报率到下行压力测试',
      caption: '商业地产标准五步承销路径：NOI → Cap Rate → DSCR → Cash-on-Cash → 压力测试。',
      refsHeading: '权威数据源与承销基准参考',
      refs: [
        {
          label: '美联储 H.15 利率统计公报 (Federal Reserve H.15)',
          href: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: '美国国税局 IRS 1031 同类资产置换规则',
          href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips',
        },
        {
          label: '房地美 Freddie Mac Optigo® 固定利率多户公寓贷款条款',
          href: 'https://mf.freddiemac.com/docs/product/fixed_rate.pdf',
        },
      ],
    },
    es: {
      alt: 'Diagrama del flujo de evaluación inmobiliaria comercial en cinco etapas: NOI, tasa de capitalización, cobertura DSCR, retorno sobre efectivo y pruebas de estrés',
      caption: 'Secuencia de evaluación comercial en cinco pasos: NOI → Cap Rate → DSCR → Cash-on-Cash → Prueba de estrés.',
      refsHeading: 'Fuentes primarias de referencia y estándares',
      refs: [
        {
          label: 'Reserva Federal H.15 — Tasas de interés seleccionadas',
          href: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: 'IRS — Intercambios de bienes similares (IRC §1031)',
          href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips',
        },
        {
          label: 'Freddie Mac Optigo® — Hoja de términos a tasa fija multifamiliar',
          href: 'https://mf.freddiemac.com/docs/product/fixed_rate.pdf',
        },
      ],
    },
    pt: {
      alt: 'Diagrama do fluxo de análise imobiliária comercial em cinco etapas: NOI, taxa de capitalização, cobertura DSCR, retorno sobre capital próprio e teste de estresse',
      caption: 'Sequência de análise comercial em cinco passos: NOI → Cap Rate → DSCR → Cash-on-Cash → Teste de estresse.',
      refsHeading: 'Fontes primárias de referência e padrões',
      refs: [
        {
          label: 'Federal Reserve H.15 — Taxas de juros selecionadas',
          href: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: 'IRS — Permuta de bens semelhantes (IRC §1031)',
          href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips',
        },
        {
          label: 'Freddie Mac Optigo® — Termos de financiamento multifamiliar de taxa fixa',
          href: 'https://mf.freddiemac.com/docs/product/fixed_rate.pdf',
        },
      ],
    },
  } as const)[locale as 'en' | 'zh' | 'es' | 'pt'] || {
    alt: 'Commercial real estate underwriting workflow diagram from NOI to Cap Rate, DSCR debt sizing, leveraged cash return, and downside stress testing',
    caption: 'Five-stage commercial underwriting sequence: NOI → Cap Rate → DSCR → Cash-on-Cash → Stress Test.',
    refsHeading: 'Primary Reference Sources & Underwriting Standards',
    refs: [
      {
        label: 'Federal Reserve H.15 — Selected Interest Rates',
        href: 'https://www.federalreserve.gov/releases/h15/',
      },
      {
        label: 'IRS — Like-Kind Exchanges (IRC §1031)',
        href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips',
      },
      {
        label: 'Freddie Mac Optigo® — Fixed-Rate Multifamily Term Sheet',
        href: 'https://mf.freddiemac.com/docs/product/fixed_rate.pdf',
      },
    ],
  };

  const jsonLdData = getWebSiteJsonLd(
    content.nav.brandName,
    home.metaDescription,
    `${SITE_URL}/${locale}/`,
    locale
  );

  const faqJsonLd = getFaqPageJsonLd(homeData.faqs);
  const orgJsonLd = getOrganizationJsonLd(locale);

  return (
    <div className="space-y-16 py-4">
      <JsonLd data={[jsonLdData, orgJsonLd, faqJsonLd]} />

      {/* Hero Section */}
      <section className="pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline, Value Proposition, Primary CTA */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-xs">
                <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.home.heroTag}</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {home.heroH1}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {home.heroSubtitle}
            </p>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xl mt-2">
              {t.home.cocLeadIn}
              <Link href={`/${locale}/calculators/cash-on-cash/`} className="text-emerald-600 hover:underline font-medium">
                {t.home.cocLinkText}
              </Link>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/${locale}/tools/deal-analyzer/`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-[background-color,box-shadow,transform] duration-150 ease-out shadow-[0_4px_14px_rgba(5,150,105,0.35)] hover:shadow-[0_6px_20px_rgba(5,150,105,0.45)] active-press"
              >
                <span>{t.home.ctaDealAnalyzer}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/${locale}/calculators/cap-rate/`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm transition-[background-color,border-color,transform] duration-150 ease-out border border-slate-200/90 shadow-xs hover:border-slate-300 active-press"
              >
                <span>{t.home.ctaCapRate}</span>
              </Link>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {t.home.trustText}
            </p>

            {/* New to CRE Onboarding Block: New to CRE? Start here / 商业地产新手？从这里开始 - Debt Service Coverage Ratio - Break-Even Ratio */}
            <nav
              aria-label={t.home.onboardingNavAria}
              data-testid="new-to-cre-start-here"
              className="bg-slate-50/80 backdrop-blur-xs border border-slate-200/90 rounded-2xl p-4 sm:p-5 text-left space-y-3 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>{t.home.onboardingTitle}</span>
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {t.home.onboardingSubtitle}
                </span>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-slate-200/90 hover:border-emerald-500/40 rounded-xl p-3 flex flex-col justify-between gap-1.5 transition-[border-color,box-shadow] duration-150 shadow-xs">
                  <div>
                    <Link
                      href={`/${locale}/calculators/noi/`}
                      className="font-bold text-slate-900 hover:text-emerald-600 inline-flex items-center gap-1 transition-colors duration-150"
                    >
                      <span>{t.home.step1Title}</span>
                      <ArrowRight className="w-3 h-3 text-emerald-600 shrink-0" aria-hidden="true" />
                    </Link>
                    <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                      {t.home.step1Desc}
                    </p>
                  </div>
                </li>

                <li className="bg-white border border-slate-200/90 hover:border-emerald-500/40 rounded-xl p-3 flex flex-col justify-between gap-1.5 transition-[border-color,box-shadow] duration-150 shadow-xs">
                  <div>
                    <Link
                      href={`/${locale}/calculators/cap-rate/`}
                      className="font-bold text-slate-900 hover:text-emerald-600 inline-flex items-center gap-1 transition-colors duration-150"
                    >
                      <span>{t.home.step2Title}</span>
                      <ArrowRight className="w-3 h-3 text-emerald-600 shrink-0" aria-hidden="true" />
                    </Link>
                    <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                      {t.home.step2Desc}
                    </p>
                  </div>
                </li>

                <li className="bg-white border border-slate-200/90 hover:border-emerald-500/40 rounded-xl p-3 flex flex-col justify-between gap-1.5 transition-[border-color,box-shadow] duration-150 shadow-xs">
                  <div>
                    <Link
                      href={`/${locale}/tools/deal-analyzer/`}
                      className="font-bold text-slate-900 hover:text-emerald-600 inline-flex items-center gap-1 transition-colors duration-150"
                    >
                      <span>{t.home.step3Title}</span>
                      <ArrowRight className="w-3 h-3 text-emerald-600 shrink-0" aria-hidden="true" />
                    </Link>
                    <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                      {t.home.step3Desc}
                    </p>
                  </div>
                </li>
              </ol>
            </nav>
          </div>

          {/* Right Column: Original Deal Analyzer Interactive Preview */}
          <div className="lg:col-span-6">
            <DealAnalyzerPreview locale={locale} />
          </div>
        </div>
      </section>

      {/* Featured Calculators Grid */}
      <section className="space-y-8">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-bold text-slate-900">{home.featuredTitle}</h2>
          <p className="text-sm text-slate-600 mt-1">{home.featuredDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {home.calculators.map((calc) => (
            <Link
              key={calc.slug}
              href={`/${locale}/calculators/${calc.slug}/`}
              className="group bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-emerald-500/50 hover:shadow-[0_10px_30px_-8px_rgba(0,0,0,0.08)] active:scale-[0.99] transition-[border-color,box-shadow,transform] duration-200 ease-out flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-200">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors duration-150">
                    {calc.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors duration-150 mb-2">
                  {calc.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  {calc.description}
                </p>
              </div>

              <div className="flex items-center text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform duration-150 ease-out">
                <span>{t.home.launchCalculator}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Semantic Internal Linking Hub: Underwriting Pipeline & Framework Links */}
            {/* Dynamic Underwriting Hub */}
      <section className="space-y-8 bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-xs">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            <Layers className="w-3.5 h-3.5" />
            <span>{home.underwritingHub.label}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {home.underwritingHub.title}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            {home.underwritingHub.subtitle}
          </p>
        </div>

        <figure className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 sm:p-4">
          <img
            src="/images/cre-underwriting-workflow.svg"
            alt={workflowVisual.alt}
            width={960}
            height={220}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block rounded-xl"
          />
          <figcaption className="mt-2 text-center text-[11px] text-slate-500">
            {workflowVisual.caption}
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {home.underwritingHub.calculators.map((calc) => {
            const href = calc.key === 'deal-analyzer'
              ? `/${locale}/tools/deal-analyzer/`
              : `/${locale}/calculators/${calc.key}/`;
            return (
              <div key={calc.key} className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:border-emerald-500/40 hover:shadow-xs transition-[border-color,box-shadow] duration-150 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900">
                    <Link href={href} className="hover:text-emerald-600 transition-colors duration-150">
                      {calc.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {calc.desc}
                  </p>
                </div>
                <Link href={href} className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1 hover:gap-1.5 transition-[gap] duration-150 ease-out active-press">
                  <span>{calc.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}

          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-6 border border-slate-800 shadow-[0_8px_24px_rgba(0,0,0,0.2)] flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/20 mb-2">
                <Workflow className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-base font-bold text-white">
                <Link href={`/${locale}/tools/deal-analyzer/`} className="hover:text-emerald-300 transition-colors duration-150">
                  {t.home.dealAnalyzerHubTitle}
                </Link>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.home.dealAnalyzerHubDesc}
              </p>
            </div>
            <Link href={`/${locale}/tools/deal-analyzer/`} className="text-xs font-bold text-emerald-300 inline-flex items-center gap-1 hover:gap-1.5 transition-[gap] duration-150 ease-out active-press">
              <span>{t.home.runAnalysis}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {home.underwritingHub.guides.length > 0 && (
        <section className="space-y-8 bg-slate-50/50 rounded-3xl p-8 md:p-10 border border-slate-200/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{home.underwritingHub.guidesLabel}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {home.underwritingHub.guidesTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {home.underwritingHub.guidesDesc}
              </p>
            </div>
            <Link href={`/${locale}/guides/`} className="text-xs font-bold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 active-press">
              <span>{t.home.viewAllGuides}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {home.underwritingHub.guides.map((guide) => (
              <Link
                key={guide.key}
                href={`/${locale}/guides/${guide.key}/`}
                className="p-4 rounded-xl border border-slate-200/80 hover:border-emerald-500/50 hover:bg-slate-50 hover:shadow-xs transition-[border-color,background-color,box-shadow] duration-150 ease-out block group bg-white active-press"
              >
                <span className="text-xs font-bold text-emerald-600 group-hover:underline">{guide.label}</span>
                <h3 className="text-sm font-bold text-slate-900 mt-1 mb-1">{guide.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {guide.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Why Us / Value Proposition */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 space-y-8 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.5)] cv-auto">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold">{home.whyUsTitle}</h2>
          <p className="text-xs text-slate-400">
            {t.home.whyUsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {home.whyUsItems.map((item, idx) => (
            <div key={idx} className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-6 space-y-3 hover:border-slate-600/80 transition-colors duration-150">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                {idx === 0 ? <Zap className="w-4 h-4" /> : idx === 1 ? <TrendingUp className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Developer Attribution & Verification Standards */}
      <section className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{homeData.developer.badge}</span>
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {homeData.developer.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {homeData.developer.subtitle}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 shrink-0 self-start md:self-auto">
            <Calendar className="w-3.5 h-3.5 text-emerald-600" />
            <span>{homeData.developer.reviewDate}</span>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
          {homeData.developer.intro}
        </p>

        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{homeData.developer.standardsTitle}</span>
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-600 leading-relaxed">
            {homeData.developer.standardsPoints.map((pt, idx) => (
              <li key={idx} className="bg-white p-3 rounded-xl border border-slate-200/60 shadow-xs">
                {pt}
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-slate-200/70 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {workflowVisual.refsHeading}
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
              {workflowVisual.refs.map((ref) => (
                <li key={ref.href}>
                  <a
                    href={ref.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800 hover:underline"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-slate-100 text-xs">
          <p className="text-slate-500 italic max-w-xl">
            {homeData.developer.disclaimer}
          </p>
          <div className="flex flex-wrap items-center gap-3 font-semibold text-emerald-700 shrink-0">
            <Link href={`/${locale}/about/`} className="hover:underline">
              {homeData.developer.aboutLinkText}
            </Link>
            <span>·</span>
            <Link href={`/${locale}/editorial/`} className="hover:underline">
              {homeData.developer.editorialLinkText}
            </Link>
            <span>·</span>
            <Link href={`/${locale}/contact/`} className="hover:underline">
              {homeData.developer.contactLinkText}
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span>FAQ</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {homeData.faqTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {homeData.faqSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {homeData.faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-2">
              <h3 className="font-bold text-slate-900 text-base">
                {faq.question}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
