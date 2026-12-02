import React from 'react';
import Link from 'next/link';
import { ArticleGuideContent } from '@/content/types';
import { JsonLd, getArticleJsonLd, getFaqPageJsonLd } from '@/components/seo/JsonLd';
import { ArrowRight, HelpCircle, BookOpen, AlertTriangle, Database } from 'lucide-react';
import { SITE_URL } from '@/lib/constants';
import { UnderwritingWorkflowDiagram } from './visuals/UnderwritingWorkflowDiagram';
import { MarkdownContent, parseInline } from '@/components/common/MarkdownContent';
import { ShareAndFeedbackBar } from '@/components/common/ShareAndFeedbackBar';

interface Props {
  content: ArticleGuideContent;
  locale: string;
  guideSlug: string;
  datePublished?: string;
  dateModified?: string;
  downloadBanner?: {
    href: string;
    filename: string;
    title: string;
    subtitle: string;
    buttonLabel: string;
  };
}

export function ArticleGuideView({
  content,
  locale,
  guideSlug,
  datePublished = '2026-07-31',
  dateModified = '2026-11-29',
  downloadBanner,
}: Props) {
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const homeLabel = isZh ? '首页' : isEs ? 'Inicio' : isPt ? 'Início' : 'Home';
  const guidesLabel = isZh ? '实操指南' : isEs ? 'Guías' : isPt ? 'Guias' : 'Guides';

  const jsonLdData = getArticleJsonLd(
    content.h1,
    content.metaDescription,
    `${SITE_URL}/${locale}/guides/${guideSlug}/`,
    locale,
    datePublished,
    dateModified
  );

  const plainFaqs = (content.faqs || []).map((f) => ({
    question: f.question,
    answer: f.answer
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1'),
  }));
  const jsonLdScripts: Record<string, unknown>[] = [jsonLdData];
  if (plainFaqs.length > 0) {
    jsonLdScripts.push(getFaqPageJsonLd(plainFaqs));
  }

  return (
    <article className="space-y-10 py-4 max-w-4xl mx-auto">
      <JsonLd data={jsonLdScripts} />

      {/* Header & Breadcrumb */}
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
                发布：<time dateTime={datePublished}>{datePublished}</time> · 更新：<time dateTime={dateModified}>{dateModified}</time>
              </>
            ) : isEs ? (
              <>
                Publicado: <time dateTime={datePublished}>{datePublished}</time> · Actualizado: <time dateTime={dateModified}>{dateModified}</time>
              </>
            ) : isPt ? (
              <>
                Publicado: <time dateTime={datePublished}>{datePublished}</time> · Atualizado: <time dateTime={dateModified}>{dateModified}</time>
              </>
            ) : (
              <>
                Published: <time dateTime={datePublished}>{datePublished}</time> · Updated: <time dateTime={dateModified}>{dateModified}</time>
              </>
            )}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          {content.h1}
        </h1>
        <div className="text-base text-slate-600 max-w-3xl leading-relaxed">
          <MarkdownContent content={content.subtitle} />
        </div>
      </header>

      {/* Structured Underwriting Workflow Infographic */}
      {guideSlug === 'how-to-underwrite-a-deal' && (
        <UnderwritingWorkflowDiagram locale={locale} />
      )}

      {/* Free Template Download Banner (Zero Email Gate) */}
      {downloadBanner && (
        <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-emerald-950">{downloadBanner.title}</h2>
            <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">{downloadBanner.subtitle}</p>
          </div>
          <a
            href={downloadBanner.href}
            download={downloadBanner.filename}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 transition-colors shadow-xs"
          >
            <span>{downloadBanner.buttonLabel}</span>
          </a>
        </section>
      )}

      {/* Deal Analyzer Action Banner for Underwriting Guide */}
      {guideSlug === 'how-to-underwrite-a-deal' && (
        <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-4 border border-slate-700 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {isZh ? '尽调流程落地工具' : isEs ? 'Herramienta de Evaluación Inmobiliaria' : isPt ? 'Ferramenta de Avaliação Imobiliária' : 'Underwriting Tool Implementation'}
              </span>
              <h3 className="text-xl font-bold text-white">
                {isZh
                  ? '用 Deal Analyzer 走一遍完整尽调流程'
                  : isEs
                  ? 'Ejecute Este Proceso de Evaluación en Deal Analyzer'
                  : isPt
                  ? 'Execute Este Processo de Avaliação no Deal Analyzer'
                  : 'Run This Full Underwriting Process in Deal Analyzer'}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isZh
                  ? '不用在5个单独计算器间来回切换。一次输入购买价、收入开支与融资条件，同时算出 Cap Rate、CoC、DSCR、BER 并做压力测试。'
                  : isEs
                  ? 'No necesita alternar entre 5 páginas independientes. Ingrese los datos una sola vez para calcular Cap Rate, CoC, DSCR y BER con pruebas de estrés.'
                  : isPt
                  ? 'Não precisa alternar entre 5 páginas separadas. Insira os dados uma única vez para calcular Cap Rate, CoC, DSCR e BER com testes de estresse.'
                  : 'No need to switch across 5 separate pages. Input terms once to run Cap Rate, CoC, DSCR, and BER with stress testing.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/${locale}/tools/deal-analyzer/`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shrink-0 transition-colors shadow-xs"
              >
                <span>{isZh ? '打开 Deal Analyzer' : isEs ? 'Abrir Deal Analyzer' : isPt ? 'Abrir Deal Analyzer' : 'Launch Deal Analyzer'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/assets/commercial-real-estate-underwriting-checklist.pdf"
                download="commercial-real-estate-underwriting-checklist.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs shrink-0 transition-colors shadow-xs"
              >
                <span>{isZh ? '📥 打印/下载 1 页尽调清单 (PDF)' : isEs ? '📥 Descargar Checklist (PDF)' : isPt ? '📥 Baixar Checklist (PDF)' : '📥 Download 1-Page Checklist (PDF)'}</span>
              </a>
              <Link
                href={`/${locale}/calculators/cash-on-cash/`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs shrink-0 transition-colors shadow-xs"
              >
                <span>{isZh ? '只测 Cash-on-Cash' : isEs ? 'Solo Calcular Cash-on-Cash' : isPt ? 'Apenas Calcular Cash-on-Cash' : 'Just Calculate Cash-on-Cash'}</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Disclaimer Banner if present */}
      {content.disclaimer && (
        <section className="bg-amber-50/90 border-l-4 border-amber-500 p-5 rounded-r-2xl shadow-xs">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-amber-900">
                {isZh ? '重要提醒与免责声明' : isEs ? 'Aviso Importante y Descargo de Responsabilidad' : isPt ? 'Aviso Importante e Isenção de Responsabilidade' : 'Important Notice'}
              </h3>
              <p className="text-xs sm:text-sm text-amber-800 leading-relaxed font-medium">
                {content.disclaimer}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Article Sections */}
      <div className="space-y-8">
        {content.sections.map((sec, idx) => (
          <section key={idx} className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{sec.title}</span>
            </h2>
            <MarkdownContent content={sec.content} />
          </section>
        ))}
      </div>

      {/* NOI guide conversion path: estimate, calculate, then underwrite */}
      {guideSlug === 'how-to-estimate-noi' && (
        <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 md:p-8 space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {isZh ? '把估算结果用于实际承销' : isEs ? 'Lleve la Estimación a la Práctica' : isPt ? 'Coloque a Estimativa em Prática' : 'Put the Estimate into Practice'}
            </span>
            <h2 className="text-xl font-bold text-emerald-950">
              {isZh
                ? '先核算 NOI，再测试完整交易结构'
                : isEs
                ? 'Calcule el NOI Primero y Luego Evalúe Toda la Inversión'
                : isPt
                ? 'Calcule o NOI Primeiro e Depois Avalie Todo o Negócio'
                : 'Calculate NOI First, Then Test the Full Deal'}
            </h2>
            <p className="text-sm text-emerald-900 leading-relaxed max-w-3xl">
              {isZh
                ? '将租金、空置损失和运营开支输入 NOI Calculator，确认可辩护的净营业收入；随后在 Deal Analyzer 中加入价格和贷款条件，检查回报、偿债覆盖率与压力情景。'
                : isEs
                ? 'Ingrese ingresos, vacancia y gastos operativos en la Calculadora de NOI para confirmar un ingreso neto sostenible. Luego agregue precio y financiamiento en Deal Analyzer para evaluar retornos y cobertura de deuda.'
                : isPt
                ? 'Insira receita, vacância e despesas na Calculadora de NOI para confirmar uma receita líquida defensável. Em seguida, adicione preço e financiamento no Deal Analyzer para avaliar retornos e cobertura de dívida.'
                : 'Enter rent, vacancy loss, and operating expenses in the NOI Calculator to confirm a defensible net operating income. Then add price and loan terms in Deal Analyzer to test returns, debt coverage, and downside scenarios.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/${locale}/calculators/noi/`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
            >
              <span>{isZh ? '打开 NOI Calculator' : isEs ? 'Calcular NOI' : isPt ? 'Calcular NOI' : 'Calculate NOI'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${locale}/tools/deal-analyzer/`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-300 transition-colors"
            >
              <span>{isZh ? '继续完整承销' : isEs ? 'Continuar a Deal Analyzer' : isPt ? 'Continuar para Deal Analyzer' : 'Continue to Deal Analyzer'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* FAQs */}
      {content.faqs && content.faqs.length > 0 && (
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600 shrink-0" />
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
      )}

      {/* Data Sources / Citations */}
      {content.dataSources && content.dataSources.length > 0 && (
        <section className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-200 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Database className="w-4 h-4 text-slate-600" />
            {content.dataSourcesTitle || (isZh ? '数据来源与参考文献' : isEs ? 'Fuentes de Datos y Referencias' : isPt ? 'Fontes de Dados e Referências' : 'Data Sources & References')}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 list-disc list-inside">
            {content.dataSources.map((source, idx) => (
              <li key={idx} className="leading-relaxed text-xs text-slate-600">
                {parseInline(source)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related Tools / Calculators */}
      {content.relatedCalculators && content.relatedCalculators.length > 0 && (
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
      )}

      <ShareAndFeedbackBar locale={locale} />
    </article>
  );
}
