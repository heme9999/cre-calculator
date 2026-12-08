import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { getContent } from '@/content';
import { LOCALES, SITE_URL, resolveLocale } from '@/lib/constants';
import { JsonLd, getArticleJsonLd, getFaqPageJsonLd } from '@/components/seo/JsonLd';
import { ArrowRight, HelpCircle, BookOpen, AlertTriangle, Database, Building2 } from 'lucide-react';
import { buildSeoMetadata } from '@/lib/seo';
import { MarkdownContent } from '@/components/common/MarkdownContent';
import { ShareAndFeedbackBar } from '@/components/common/ShareAndFeedbackBar';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).capRateBenchmarksGuide;

  return buildSeoMetadata({
    path: 'guides/cap-rate-benchmarks-by-city',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function CapRateBenchmarksGuidePage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).capRateBenchmarksGuide;
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const homeLabel = isZh ? '首页' : isEs ? 'Inicio' : isPt ? 'Início' : 'Home';
  const guidesLabel = isZh ? '实操指南' : isEs ? 'Guías' : isPt ? 'Guias' : 'Guides';

  const jsonLdData = getArticleJsonLd(
    content.h1,
    content.metaDescription,
    `${SITE_URL}/${locale}/guides/cap-rate-benchmarks-by-city/`,
    locale,
    '2026-07-31',
    '2026-12-01'
  );

  const plainFaqs = content.faqs.map((f) => ({
    question: f.question,
    answer: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1'),
  }));
  const faqSchema = getFaqPageJsonLd(plainFaqs);

  return (
    <article className="space-y-10 py-4 max-w-5xl mx-auto">
      <JsonLd data={[jsonLdData, faqSchema]} />

      {/* Breadcrumb & Header */}
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <nav className="text-xs font-medium text-slate-500 flex items-center gap-1.5 mb-2">
          <Link href={`/${locale}/`} className="hover:text-emerald-600">{homeLabel}</Link>
          <span>/</span>
          <Link href={`/${locale}/guides/`} className="hover:text-emerald-600">{guidesLabel}</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{content.h1}</span>
        </nav>
        <div className="flex flex-wrap items-center gap-2 pt-1 pb-1">
          <Link
            href={`/${locale}/about/`}
            className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 transition-colors"
          >
            {isZh ? '作者：Peter (独立开发者)' : isEs ? 'Autor: Peter (Desarrollador)' : isPt ? 'Autor: Peter (Desenvolvedor)' : 'By Peter (Independent Developer)'}
          </Link>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-200">
            {isZh ? (
              <>
                发布：<time dateTime="2026-07-31">2026-07-31</time> · 更新：<time dateTime="2026-12-01">2026-12-01</time>
              </>
            ) : isEs ? (
              <>
                Publicado: <time dateTime="2026-07-31">2026-07-31</time> · Actualizado: <time dateTime="2026-12-01">2026-12-01</time>
              </>
            ) : isPt ? (
              <>
                Publicado: <time dateTime="2026-07-31">2026-07-31</time> · Atualizado: <time dateTime="2026-12-01">2026-12-01</time>
              </>
            ) : (
              <>
                Published: <time dateTime="2026-07-31">2026-07-31</time> · Updated: <time dateTime="2026-12-01">2026-12-01</time>
              </>
            )}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {content.h1}
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
          {content.subtitle}
        </p>
      </header>

      {/* Above-the-Fold Cap Rate Calculator Hub CTA */}
      <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1 max-w-2xl">
          <p className="text-sm sm:text-base font-bold text-emerald-950">
            {isZh
              ? '用真实物业数据对照上述城市 Cap Rate 基准'
              : isEs
              ? 'Compare su Propiedad con Estas Referencias de Cap Rate'
              : isPt
              ? 'Compare seu Imóvel com Estas Referências de Cap Rate'
              : 'Test Your Property Against These Market Cap Rate Benchmarks'}
          </p>
          <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
            {isZh
              ? '输入已核验的年 NOI 与挂牌价，即时测算精确资本化率、隐含物业估值及目标回报下的最高出价。'
              : isEs
              ? 'Ingrese su NOI verificado y el precio de compra para calcular el Cap Rate exacto, la valoración implícita y el precio máximo de oferta al instante.'
              : isPt
              ? 'Informe seu NOI verificado e o preço de compra para calcular o Cap Rate exato, a avaliação implícita e o preço máximo de oferta na hora.'
              : 'Enter your verified NOI and purchase price to calculate exact capitalization rate, implied property value, and reverse max-offer price in seconds.'}
          </p>
        </div>
        <Link
          href={`/${locale}/calculators/cap-rate/`}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-xs sm:text-sm shrink-0 transition-all shadow-xs"
        >
          <span>
            {isZh
              ? 'Cap Rate 资本化率计算器'
              : isEs
              ? 'Calculadora de Cap Rate'
              : isPt
              ? 'Calculadora de Cap Rate'
              : 'Cap Rate Calculator'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Prominent Disclaimer Notice */}
      <section className="bg-amber-50/90 border-l-4 border-amber-500 p-5 rounded-r-2xl shadow-xs">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-amber-900">
              {isZh
                ? '重要说明与免责声明'
                : isEs
                ? 'Aviso de Datos de Mercado y Descargo de Responsabilidad'
                : isPt
                ? 'Aviso sobre Dados de Mercado e Isenção de Responsabilidade'
                : 'Market Data Disclaimer'}
            </h3>
            <p className="text-xs sm:text-sm text-amber-800 leading-relaxed font-medium">
              {content.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Published Primary Benchmark Summary (With Source & Statistical Period) */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            <Database className="w-3.5 h-3.5" />
            <span>
              {isZh
                ? '已核验一手公开数据摘要'
                : isEs
                ? 'Resumen de Datos Primarios Verificados'
                : isPt
                ? 'Resumo de Dados Primários Verificados'
                : 'Published Primary Data Summary (With Source & Period)'}
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            {isZh
              ? '公开可溯源指标与统计周期'
              : isEs
              ? 'Indicadores Publicados por Tipo de Activo y Período'
              : isPt
              ? 'Indicadores Publicados por Tipo de Ativo e Período'
              : 'Published Cap Rate & Spread Anchors by Property Type'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {isZh
              ? '仅列出公开新闻稿及官方统计明确发布的指标与周期；受第三方版权条款限制，本页不转载闭源付费调研原表，亦不作季度更新承诺。'
              : isEs
              ? 'Solo se publican cifras de comunicados públicos y fuentes oficiales con su período exacto; por términos de derechos de autor de terceros, no reproducimos tablas propietarias ni prometemos actualizaciones trimestrales.'
              : isPt
              ? 'Apenas números de comunicados públicos e fontes oficiais com período exato são exibidos; por direitos autorais de terceiros, não republicamos tabelas proprietárias nem prometemos atualizações trimestrais.'
              : 'Only publicly released headline figures and official benchmarks with exact statistical periods are cited below. Due to third-party survey copyright restrictions, proprietary broker survey tables are not republished and no fixed quarterly update schedule is promised.'}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4 font-bold">{isZh ? '类别 / 指标' : isEs ? 'Categoría / Métrica' : isPt ? 'Categoria / Métrica' : 'Sector / Benchmark'}</th>
                <th className="py-2.5 px-4 font-bold">{isZh ? '公开数值' : isEs ? 'Valor Publicado' : isPt ? 'Valor Publicado' : 'Published Figure'}</th>
                <th className="py-2.5 px-4 font-bold">{isZh ? '统计周期' : isEs ? 'Período' : isPt ? 'Período' : 'Statistical Period'}</th>
                <th className="py-2.5 px-4 font-bold">{isZh ? '一手来源' : isEs ? 'Fuente Primaria' : isPt ? 'Fonte Primária' : 'Primary Source'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-900">
                  {isZh ? '单租户净租赁（STNL / NNN）— 综合 / 零售 / 工业 / 办公' : 'Single-Tenant Net Lease (STNL) — Overall / Retail / Industrial / Office'}
                </td>
                <td className="py-2.5 px-4 font-mono">6.92% / 6.69% / 7.28% / 8.00%</td>
                <td className="py-2.5 px-4">{isZh ? '2026 年 Q3（2026-10-07）' : 'Q3 2026 (Oct 7, 2026)'}</td>
                <td className="py-2.5 px-4">
                  <a href="https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline font-medium">
                    {isZh ? 'The Boulder Group 2026 Q3 研报' : 'The Boulder Group Q3 2026 Report'}
                  </a>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-900">
                  {isZh ? '10 年期美国国债固定期限收益率（利差基准）' : '10-Year U.S. Treasury Constant Maturity (Spread Anchor)'}
                </td>
                <td className="py-2.5 px-4 font-mono">{isZh ? '官方每日公布' : isEs ? 'Publicación diaria oficial' : isPt ? 'Publicação diária oficial' : 'Daily official release'}</td>
                <td className="py-2.5 px-4">{isZh ? '美联储 H.15 精选利率统计' : 'H.15 Selected Interest Rates'}</td>
                <td className="py-2.5 px-4">
                  <a href="https://www.federalreserve.gov/releases/h15/" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline font-medium">
                    {isZh ? '美联储官网 H.15 公报' : 'Federal Reserve Board H.15'}
                  </a>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-900">
                  {isZh ? '常规多户公寓优先级贷款门槛' : 'Conventional Multifamily Senior Debt Floor'}
                </td>
                <td className="py-2.5 px-4 font-mono">{isZh ? '最低 1.25x DCR · 75%–80% LTV' : '1.25x min DCR · 75%–80% LTV'}</td>
                <td className="py-2.5 px-4">{isZh ? '2026 年 4 月条款表' : 'Apr 2026 Term Sheet'}</td>
                <td className="py-2.5 px-4">
                  <a href="https://mf.freddiemac.com/docs/product/fixed_rate.pdf" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline font-medium">
                    {isZh ? 'Freddie Mac Optigo® 固定利率条款' : 'Freddie Mac Optigo® Fixed-Rate'}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Universal National Cap Rate Benchmark Table (All 7 Asset Classes) */}
      <section id="national-benchmarks" className="scroll-mt-24 bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            <Building2 className="w-3.5 h-3.5" />
            <span>{isZh ? '全美基准参考表' : isEs ? 'Tabla Maestra de Referencia Nacional' : isPt ? 'Tabela Mestra de Referência Nacional' : 'National Benchmark Master Reference'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {isZh ? '全美 7 大商业物业 Cap Rate 教学示意区间（假设参考）' : isEs ? 'Rangos Ilustrativos de Cap Rate por Activo Comercial (Referencia Hipotética)' : isPt ? 'Faixas Ilustrativas de Cap Rate por Classe de Imóvel (Referência Hipotética)' : 'Illustrative Commercial Real Estate Cap Rate Modeling Ranges (Hypothetical Reference)'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            {isZh ? (
              <>
                下表前 6 类物业区间为教学建模假设参考；第 7 类单租户净租金（NNN）援引{' '}
                <a href="https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">
                  The Boulder Group 2026 年三季度净租金报告（2026-10-07）
                </a>
                公开统计（全美综合均值 6.92%：零售 6.69%、工业 7.28%、办公 8.00%）。
              </>
            ) : isEs ? (
              <>
                Los rangos de las primeras 6 categorías son referencias educativas hipotéticas para modelado. La fila de arrendamiento neto triple (NNN) cita los promedios publicados en el{' '}
                <a href="https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">
                  Informe Q3 2026 de The Boulder Group (7 oct 2026)
                </a>
                {' '}(promedio compuesto 6.92%: Retail 6.69%, Industrial 7.28%, Oficinas 8.00%).
              </>
            ) : isPt ? (
              <>
                As faixas das primeiras 6 categorias são referências educativas hipotéticas para modelagem. A linha de locação triplo líquido (NNN) cita as médias publicadas no{' '}
                <a href="https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">
                  Relatório T3 2026 da The Boulder Group (7 out 2026)
                </a>
                {' '}(média composta de 6,92%: Varejo 6,69%, Galpões 7,28%, Escritórios 8,00%).
              </>
            ) : (
              <>
                The first six property-sector rows below are hypothetical modeling ranges for educational underwriting practice. The Single-Tenant Net Lease (NNN) row cites published Q3 2026 sector averages from{' '}
                <a href="https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">
                  The Boulder Group Q3 2026 Net Lease Research Report (Oct 7, 2026)
                </a>
                {' '}(6.92% overall composite average: Retail 6.69%, Industrial 7.28%, Office 8.00%).
              </>
            )}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-900 text-white font-bold border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4 min-w-[180px]">{isZh ? '物业类型 (Asset Class)' : 'Asset Class'}</th>
                <th className="py-3.5 px-4 min-w-[150px]">{isZh ? '示意区间 (Range)' : 'Modeling Range'}</th>
                <th className="py-3.5 px-4 min-w-[160px]">{isZh ? '依据 / 出处 (Basis / Source)' : 'Basis / Source'}</th>
                <th className="py-3.5 px-4">{isZh ? '测算要点与说明 (Underwriting Notes)' : 'Key Underwriting Notes'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              <tr className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">
                  {isZh ? 'Multifamily (多户住宅公寓)' : isEs ? 'Multifamiliar (Apartamentos)' : isPt ? 'Multifamiliar (Apartamentos)' : 'Multifamily (Apartments)'}
                </td>
                <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap bg-emerald-50/40">4.50% – 7.00%</td>
                <td className="py-3 px-4 text-xs text-slate-600">{isZh ? '教学假设示例' : 'Hypothetical Modeling Example'}</td>
                <td className="py-3 px-4 text-slate-600 leading-relaxed text-xs">
                  {isZh
                    ? '教学示意区间：核心区甲级公寓（Class A）通常按 4.50%–5.25% 建模，二三线或乙丙级公寓（Class B/C）按 5.50%–7.00% 建模，实际需对照本地已成交可比案例核验。'
                    : 'Illustrative span from prime Class A (4.50%–5.25%) to secondary/tertiary Class B/C (5.50%–7.00%). Verify against local closed comps.'}
                </td>
              </tr>
              <tr className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">
                  {isZh ? 'Industrial & Logistics (工业与物流仓储)' : isEs ? 'Industrial y Logística' : isPt ? 'Industrial e Logística' : 'Industrial & Logistics'}
                </td>
                <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap bg-emerald-50/40">5.00% – 7.50%</td>
                <td className="py-3 px-4 text-xs text-slate-600">{isZh ? '教学假设示例' : 'Hypothetical Modeling Example'}</td>
                <td className="py-3 px-4 text-slate-600 leading-relaxed text-xs">
                  {isZh
                    ? '教学示意利差：现代化大型物流分拨仓通常按 5.00%–6.25% 建模；浅进深灵活工业厂房（Flex Industrial）通常按 6.50%–7.50% 建模。'
                    : 'Illustrative spread: modern bulk distribution modeled at 5.00%–6.25%; shallow-bay flex industrial modeled wider at 6.50%–7.50%.'}
                </td>
              </tr>
              <tr className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">
                  {isZh ? 'Retail (商业零售中心)' : isEs ? 'Comercial / Retail' : isPt ? 'Varejo / Comercial' : 'Retail (Shopping Centers & Malls)'}
                </td>
                <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap bg-emerald-50/40">5.50% – 9.25%</td>
                <td className="py-3 px-4 text-xs text-slate-600">{isZh ? '教学假设示例' : 'Hypothetical Modeling Example'}</td>
                <td className="py-3 px-4 text-slate-600 leading-relaxed text-xs">
                  {isZh
                    ? '教学示意区间：大型生鲜超市主力店社区商业按 5.50%–6.50% 较紧区间建模；无主力店街铺商业（Unanchored Strip）风险溢价更高，常扩至 9.25%。'
                    : 'Illustrative range: grocery-anchored neighborhood retail modeled tighter (5.50%–6.50%); unanchored strip centers modeled wider up to 9.25%.'}
                </td>
              </tr>
              <tr className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">
                  {isZh ? 'Office (办公楼宇)' : isEs ? 'Oficinas' : isPt ? 'Escritórios' : 'Office Buildings'}
                </td>
                <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap bg-emerald-50/40">5.75% – 11.25%</td>
                <td className="py-3 px-4 text-xs text-slate-600">{isZh ? '教学假设示例' : 'Hypothetical Modeling Example'}</td>
                <td className="py-3 px-4 text-slate-600 leading-relaxed text-xs">
                  {isZh
                    ? '教学分化区间：核心 CBD 地标甲级写字楼常按 5.75%–7.50% 建模；郊区老旧乙丙级办公楼因装修补贴（TI）与高空置风险，常扩至 11.25%。'
                    : 'Illustrative bifurcated spread: trophy CBD assets modeled around 5.75%–7.50%; older suburban Class B/C modeled with higher TI/vacancy risk up to 11.25%.'}
                </td>
              </tr>
              <tr className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">
                  {isZh ? 'Self-Storage (自存仓)' : isEs ? 'Autoalmacenamiento (Self-Storage)' : isPt ? 'Autoarmazenamento (Self-Storage)' : 'Self-Storage Facilities'}
                </td>
                <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap bg-emerald-50/40">5.00% – 9.00%</td>
                <td className="py-3 px-4 text-xs text-slate-600">{isZh ? '教学假设示例' : 'Hypothetical Modeling Example'}</td>
                <td className="py-3 px-4 text-slate-600 leading-relaxed text-xs">
                  {isZh
                    ? '教学示意利差：多层恒温自存仓通常按 5.00%–6.00% 建模；三线市场平层驶入式自存仓（Drive-Up）常按 7.00%–9.00% 建模。'
                    : 'Illustrative spread: climate-controlled multi-story modeled at 5.00%–6.00%; tertiary drive-up facilities modeled at 7.00%–9.00%.'}
                </td>
              </tr>
              <tr className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">
                  {isZh ? 'Hotel & Hospitality (酒店)' : isEs ? 'Hotelería y Hospitalidad' : isPt ? 'Hotelaria e Hospitalidade' : 'Hotel & Hospitality'}
                </td>
                <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap bg-emerald-50/40">6.50% – 11.50%</td>
                <td className="py-3 px-4 text-xs text-slate-600">{isZh ? '教学假设示例' : 'Hypothetical Modeling Example'}</td>
                <td className="py-3 px-4 text-slate-600 leading-relaxed text-xs">
                  {isZh
                    ? '教学示意利差：全服务豪华酒店常按 6.50%–7.50% 建模；经济型有限服务酒店因经营波动性更高，常扩至 11.50%。'
                    : 'Illustrative spread: full-service luxury modeled at 6.50%–7.50%; economy limited-service modeled up to 11.50% reflecting higher operating volatility.'}
                </td>
              </tr>
              <tr className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">
                  {isZh ? 'Single-Tenant Net Lease / NNN (单租户净租)' : isEs ? 'Arrendamiento Neto Triple (NNN)' : isPt ? 'Locação Triplo Líquido (NNN)' : 'Single-Tenant Net Lease (NNN)'}
                </td>
                <td className="py-3 px-4 font-bold text-emerald-700 whitespace-nowrap bg-emerald-50/40">6.69% – 8.00%</td>
                <td className="py-3 px-4 text-xs text-slate-600">
                  <a href="https://www.bouldergroup.com/blog/single-tenant-net-lease-cap-rates-rise-in-q3-2026/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">
                    {isZh ? 'The Boulder Group 2026 Q3 研报（2026-10-07）' : 'The Boulder Group Q3 2026 Report (Oct 7, 2026)'}
                  </a>
                </td>
                <td className="py-3 px-4 text-slate-600 leading-relaxed text-xs">
                  {isZh
                    ? '公开统计：2026 年三季度全美单租户净租赁综合均值为 6.92%（零售 6.69%、工业 7.28%、办公 8.00%）。'
                    : 'Published Q3 2026 single-tenant net lease composite average is 6.92% (Retail 6.69%, Industrial 7.28%, Office 8.00%).'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed italic">
          {isZh
            ? '注：前 6 行的宽泛区间为教学示例假设；第 7 行单租户净租金（NNN）数字直接援引 The Boulder Group 2026 年 10 月 7 日发布的 Q3 2026 公开研报。'
            : 'Note: Ranges in the first six rows are hypothetical educational modeling assumptions. Single-tenant net lease (NNN) sector averages in row 7 are cited directly from The Boulder Group Q3 2026 Net Lease Research Report (Oct 7, 2026).'}
        </p>
      </section>

      {/* Property Type Benchmark Table */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600" />
            {content.propertyTypeTitle}
          </h2>
          <p className="text-xs text-slate-500">
            {isZh
              ? '说明：以下数据为教学测算参考示意区间（假设示例，非公开市场报价或实时成交统计）。'
              : isEs
              ? 'Nota: Rangos de referencia orientativos con fines educativos (ejemplos hipotéticos, no cotizaciones oficiales).'
              : isPt
              ? 'Nota: Faixas de referência para fins educativos (exemplos hipotéticos, não cotações oficiais).'
              : 'Note: Hypothetical directional underwriting ranges for educational reference (not live market quotes or survey statistics).'}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 min-w-[200px]">{content.propertyTypeTableHeader.type}</th>
                <th className="py-3 px-4 min-w-[160px]">{content.propertyTypeTableHeader.range}</th>
                <th className="py-3 px-4">{content.propertyTypeTableHeader.notes}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {content.propertyTypes.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">{row.propertyType}</td>
                  <td className="py-3 px-4 font-semibold text-emerald-700 whitespace-nowrap bg-emerald-50/40">{row.range}</td>
                  <td className="py-3 px-4 text-slate-600 leading-relaxed">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Market Tier Adjustments Table */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            {content.marketTierTitle}
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            {content.marketTierIntro}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 min-w-[180px]">{content.marketTierTableHeader.tier}</th>
                <th className="py-3 px-4 min-w-[240px]">{content.marketTierTableHeader.metros}</th>
                <th className="py-3 px-4">{content.marketTierTableHeader.pricing}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {content.marketTiers.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{row.tier}</td>
                  <td className="py-3.5 px-4 text-slate-700 font-medium leading-relaxed">{row.metros}</td>
                  <td className="py-3.5 px-4 text-slate-600 leading-relaxed">{row.pricing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Comprehensive Capital Markets & Underwriting Analysis */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {isZh ? '宏观资本市场深度研判' : isEs ? 'Análisis Macroeconómico de Capitales' : isPt ? 'Análise Macroeconômica de Capitais' : 'Macro Capital Markets Analysis'}
          </span>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {isZh
              ? '利率周期、利差结构与正负杠杆机制全解析'
              : isEs
              ? 'Dinámica de Tasas del Tesoro, Spreads Crediticios y Mecánica de Apalancamiento'
              : isPt
              ? 'Dinâmica de Juros do Tesouro, Spreads de Crédito e Mecânica de Alavancagem'
              : 'Interest Rate Dynamics, Risk Spreads, and Positive vs. Negative Leverage Mechanics'}
          </h2>
          <p className="text-xs text-slate-500">
            {isZh
              ? '以下为美国10年期国债收益率基准与商业地产杠杆利差的常规分析框架。'
              : isEs
              ? 'Marco analítico sobre diferenciales respecto al Tesoro de EE.UU. a 10 años y mecánica de apalancamiento.'
              : isPt
              ? 'Estrutura analítica sobre spreads em relação ao Tesouro dos EUA de 10 anos e mecânica de alavancagem.'
              : 'Analytical framework for 10-Year U.S. Treasury yield spreads and commercial debt leverage.'}
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed space-y-5">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              {isZh
                ? '1. 资本化率与 10 年期美国国债收益率的利差规律 (Spread to Benchmark)'
                : isEs
                ? '1. El Diferencial Histórico sobre los Bonos del Tesoro a 10 Años'
                : isPt
                ? '1. O Spread Histórico sobre os Títulos do Tesouro de 10 Anos'
                : '1. The Historical Spread Over the 10-Year U.S. Treasury Yield'}
            </h3>
            <p>
              {isZh ? (
                <>
                  在商业不动产估值实践中，资本化率（Cap Rate）通常作为“基准无风险收益率（<a href="https://www.federalreserve.gov/releases/h15/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">美联储 H.15 10年期美债收益率</a>）+ 风险溢价”的函数运行。教学上常以 175–250 bps 作为优质核心资产的示例利差，以 300–450+ bps 作为次级物业的示例利差。
                </>
              ) : isEs ? (
                <>
                  En la práctica de valuación comercial, el Cap Rate opera como la suma de la tasa libre de riesgo (<a href="https://www.federalreserve.gov/releases/h15/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">bono del Tesoro a 10 años en Fed H.15</a>) más una prima de riesgo inmobiliario (por ejemplo, 175–250 bps en modelos educativos Clase A o 300–450+ bps en activos secundarios).
                </>
              ) : isPt ? (
                <>
                  Na prática de avaliação imobiliária comercial, o Cap Rate opera como a taxa livre de risco (<a href="https://www.federalreserve.gov/releases/h15/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">título do Tesouro de 10 anos no Fed H.15</a>) acrescida de um prêmio de risco do imóvel (por exemplo, 175–250 bps em modelos Classe A ou 300–450+ bps em ativos secundários).
                </>
              ) : (
                <>
                  In commercial real estate underwriting, capitalization rates operate as a function of the risk-free benchmark yield (the <a href="https://www.federalreserve.gov/releases/h15/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-semibold">10-Year U.S. Treasury on Federal Reserve H.15</a>) plus an equity risk premium (often modeled illustratively at 175–250 bps for prime assets and 300–450+ bps for secondary properties).
                </>
              )}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              {isZh
                ? '2. 谨防“负杠杆陷阱”：贷款常数 (Loan Constant) vs. 进场 Cap Rate'
                : isEs
                ? '2. La Trampa del Apalancamiento Negativo: Constante de Deuda vs. Cap Rate'
                : isPt
                ? '2. A Armadilha da Alavancagem Negativa: Constante da Dívida vs. Cap Rate'
                : '2. Avoiding the Negative Leverage Trap: Loan Constant vs. Going-In Cap Rate'}
            </h3>
            <p>
              {isZh
                ? '许多新手投资者常犯的错误是仅仅对比“名义房贷利率”与“Cap Rate”。例如：以 5.75% 的固定利率贷款购买 6.00% Cap Rate 的物业，看似存在 25 bps 的正向利差。然而，商业贷款通常包含 25 年或 30 年的本金摊销。在 5.75% 利率、30 年等额还本付息条件下，年度贷款常数（Annual Debt Constant = 年还本付息总额 ÷ 贷款本金）高达 7.00%！因为 7.00% 的贷款常数远高于 6.00% 的进场 Cap Rate，每一元借款不仅没有放大股权回报，反而造成现金流净倒贴，导致首年现金回报率（Cash-on-Cash Return）被压缩至 4.0%–4.5%，并显著削弱偿债备付率（DSCR）。'
                : isEs
                ? 'Un error recurrente en adquisiciones es comparar la tasa nominal del préstamo contra el Cap Rate. Un préstamo al 5.75% amortizable a 30 años genera una constante anual de deuda del 7.00%. Dado que el 7.00% supera un Cap Rate de entrada del 6.00%, el apalancamiento es negativo en flujo de caja: cada dólar financiado reduce el retorno efectivo inicial (Cash-on-Cash) a niveles de 4.0%–4.5%, reduciendo el margen de cobertura DSCR.'
                : isPt
                ? 'Um equívoco frequente consiste em comparar apenas a taxa de juros nominal com o Cap Rate. Um financiamento com juros nominais de 5,75% amortizável em 30 anos gera uma constante anual da dívida de 7,00%. Como 7,00% excede um Cap Rate de 6,00%, a alavancagem é negativa em fluxo de caixa, derrubando o retorno de caixa (Cash-on-Cash) para 4,0%–4,5% e comprimindo o DSCR.'
                : 'A critical mistake in commercial underwriting is comparing the nominal mortgage interest rate directly against the Going-In Cap Rate. For instance, securing a loan at 5.75% fixed interest on a 6.00% cap rate asset appears to offer a 25 bps positive spread. However, because commercial mortgages include principal amortization, a 5.75% loan amortized over 30 years generates an Annual Debt Constant (Annual P&I ÷ Loan Amount) of 7.00%. Because the 7.00% debt constant exceeds the 6.00% unleveraged yield, the debt exerts negative cash-flow leverage, compressing Year-1 Cash-on-Cash yields down to 4.0%–4.5% and reducing debt service coverage.'}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              {isZh
                ? '3. 机构审贷员如何根据个盘风险校准基准 Cap Rate'
                : isEs
                ? '3. Cómo Ajustan los Analistas Institucionales los Cap Rates de Referencia'
                : isPt
                ? '3. Como Analistas Institucionais Calibram os Cap Rates de Referência'
                : '3. How Institutional Underwriters Adjust Benchmark Cap Rates for Individual Assets'}
            </h3>
            <p>
              {isZh
                ? '宏观都市圈基准（如 Austin Class A 多户 5.25%–6.00%）仅是尽调起步参考。在实际承销中，分析师会根据四个微观维度对基准利差进行加减校准：'
                : isEs
                ? 'Los rangos metropolitanos son solo un punto de partida. En la práctica, los analistas ajustan el Cap Rate objetivo considerando cuatro variables específicas del activo:'
                : isPt
                ? 'As faixas metropolitanas são apenas a partida. Na prática, analistas calibram o Cap Rate de avaliação com base em quatro fatores determinantes do imóvel:'
                : 'Metropolitan benchmark ranges serve solely as an initial underwriting baseline. In practice, institutional investment committees adjust target capitalization rates by evaluating four micro-level asset attributes:'}
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>
                <strong>{isZh ? '加权平均剩余租期 (WALT)：' : isEs ? 'Plazo Remanente de Contrato (WALT): ' : isPt ? 'Prazo Remanescente do Contrato (WALT): ' : 'Weighted Average Lease Term (WALT): '}</strong>
                {isZh
                  ? '租约剩余不足 3–5 年的商业物业需上浮 50–100 bps 贴现，以覆盖租客退租再招商的免租期与中介佣金成本。'
                  : isEs
                  ? 'Contratos con menos de 3–5 años remanentes exigen un incremento de 50 a 100 bps para absorber costos de reacondicionamiento y comisiones de corretaje.'
                  : isPt
                  ? 'Contratos com menos de 3 a 5 anos restantes exigem um prêmio de 50 a 100 bps para absorver desocupação e comissões imobiliárias.'
                  : 'Assets with under 3–5 years of remaining lease term require a 50 to 100 bps cap rate expansion to account for tenant turnover capital, leasing commissions (LCs), and concession downtime.'}
              </li>
              <li>
                <strong>{isZh ? '交易后房产税重新评估 (Tax Reassessment)：' : isEs ? 'Revaluación de Impuestos Prediales: ' : isPt ? 'Reavaliação de Impostos Prediais: ' : 'Post-Closing Property Tax Reassessment: '}</strong>
                {isZh
                  ? '在得克萨斯（Austin/Dallas）和佛罗里达（Miami）等无州个人所得税的州，地方评估所通常在过户后将评估价提升至成交价的 85%–95%，若沿用卖家历史税单将导致测算收益率严重失真。'
                  : isEs
                  ? 'En estados sin impuesto estatal sobre la renta como Texas o Florida, el valor catastral suele revaluarse al 85%–95% del precio de venta tras el cierre.'
                  : isPt
                  ? 'Em estados como Texas ou Flórida, o valor venal costuma ser reavaliado para 85% a 95% do preço de venda após o fechamento.'
                  : 'In states without personal income taxes (e.g., Texas and Florida), appraisal districts aggressively reassess taxable value toward 85%–95% of purchase price, shifting net yields downward if historical tax bills are used.'}
              </li>
              <li>
                <strong>{isZh ? '资本重置储备金 (CapEx Replacement Reserves)：' : isEs ? 'Reservas de Reposición de Capital: ' : isPt ? 'Reservas de Reposição de Capital: ' : 'Recurring Capital Replacement Reserves: '}</strong>
                {isZh
                  ? '严格在 NOI 中扣除公寓每户每年 $250–$450、工业厂房每平方英尺 $0.15–$0.25 的结构与设备储备。'
                  : isEs
                  ? 'Descontar obligatoriamente entre $250 y $450 por unidad en multifamiliar y $0.15–$0.25 por pie cuadrado en industrial.'
                  : isPt
                  ? 'Deduzir obrigatoriamente entre US$ 250 e US$ 450 por unidade em residencial e US$ 0,15–US$ 0,25 por pé quadrado em galpões.'
                  : 'Deducting mandatory recurring reserves ($250–$450/unit for multifamily; $0.15–$0.25/SF for industrial) directly before calculating sustainable NOI.'}
              </li>
              <li>
                <strong>{isZh ? '次级市场流动性折价 (Liquidity Spread)：' : isEs ? 'Prima por Iliquidez Secundaria: ' : isPt ? 'Prêmio de Iliquidez Secundária: ' : 'Secondary Market Liquidity Spread: '}</strong>
                {isZh
                  ? '从 Tier 1 门户城市向 Tier 3/4 偏远都会区过渡时，按层级递增 75 到 200 bps 的退出收益率折价，确保再融资与退出抗周期性。'
                  : isEs
                  ? 'Ampliar el Cap Rate entre 75 y 200 bps al salir de mercados principales hacia áreas metropolitanas de menor escala.'
                  : isPt
                  ? 'Expandir o Cap Rate entre 75 e 200 bps ao transitar de praças principais para áreas metropolitanas menores.'
                  : 'Expanding exit capitalization rate assumptions by 75 to 200 bps when transitioning from primary gateway metros to tertiary markets to protect refinancing viability.'}
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Supplementary Note for US Chinese Investors (ZH Only) */}
      {content.chineseInvestorContent && (
        <section className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-6 md:p-8 space-y-3 shadow-xs">
          <h2 className="text-lg font-bold text-emerald-950 flex items-center gap-2">
            <span>💡</span>
            {content.chineseInvestorTitle}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed whitespace-pre-line">
            {content.chineseInvestorContent}
          </p>
        </section>
      )}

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
              <MarkdownContent content={faq.answer} className="text-xs sm:text-sm text-slate-600 leading-relaxed" />
            </div>
          ))}
        </div>
      </section>

      {/* Data Sources Citations Section */}
      <section className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-200 space-y-6">
        {content.methodologyTitle && (
          <div className="space-y-2 mb-6 border-b border-slate-200 pb-4">
            <h3 className="text-sm font-bold text-slate-900">{content.methodologyTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{content.methodologyContent}</p>
            <p className="text-xs text-slate-600 pt-1">
              <Link href={`/${locale}/guides/how-to-estimate-noi/`} className="text-emerald-700 hover:underline font-semibold">
                {isZh ? '如何估算与重构 NOI 指南' : isEs ? 'Guía Cómo Estimar el NOI' : isPt ? 'Guia Como Estimar o NOI' : 'How to Estimate & Normalize NOI Guide'}
              </Link>
              {' · '}
              <a
                href="https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:underline font-semibold"
              >
                OCC Commercial Real Estate Lending Handbook (Version 2.0)
              </a>
            </p>
          </div>
        )}

        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Database className="w-4 h-4 text-slate-600" />
          {content.dataSourcesTitle}
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 list-disc list-inside">
          {content.dataSources.map((source, idx) => (
            <li key={idx} className="leading-relaxed font-mono text-[11px] text-slate-600">
              {typeof source === 'string' ? (
                <span>{source}</span>
              ) : (
                <div className="inline-flex flex-col gap-0.5 ml-1 align-top">
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-600 hover:underline">
                    {source.org} - {source.reportName}
                  </a>
                  <span className="text-slate-400">
                    {isZh
                      ? `发布日期: ${source.date} · 查阅日期: ${source.accessed}`
                      : isEs
                      ? `Publicado: ${source.date} · Consultado: ${source.accessed}`
                      : isPt
                      ? `Publicado: ${source.date} · Consultado: ${source.accessed}`
                      : `Published: ${source.date} · Accessed: ${source.accessed}`}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Related Calculators */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-4">
        <h2 className="text-lg font-bold text-white">{content.relatedTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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

      <ShareAndFeedbackBar locale={locale} />
    </article>
  );
}
