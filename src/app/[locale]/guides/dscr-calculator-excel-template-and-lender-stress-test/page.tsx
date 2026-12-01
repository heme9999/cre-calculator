import React from 'react';
import { Metadata } from 'next';
import { getContent } from '@/content';
import { LOCALES, resolveLocale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { ArticleGuideView } from '@/components/guides/ArticleGuideView';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).dscrTemplateStressGuide;

  return buildSeoMetadata({
    path: 'guides/dscr-calculator-excel-template-and-lender-stress-test',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function DscrTemplateStressGuidePage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).dscrTemplateStressGuide;

  const downloadBanner = {
    href: '/assets/commercial-dscr-calculator-template.csv',
    filename: 'commercial-dscr-calculator-template.csv',
    title:
      locale === 'zh'
        ? '免费下载：商业地产 DSCR 与压力测试模板 (CSV / Excel)'
        : locale === 'es'
        ? 'Descarga Gratuita: Plantilla DSCR y Estrés Bancario (CSV / Excel)'
        : locale === 'pt'
        ? 'Download Gratuito: Planilha DSCR e Estresse Bancário (CSV / Excel)'
        : 'Free Download: Commercial DSCR & Lender Stress Test Template (CSV / Excel)',
    subtitle:
      locale === 'zh'
        ? '免邮箱直接下载。含 24 单元基准/加压算例与空白测算行，支持 Excel 与 Google Sheets。'
        : locale === 'es'
        ? 'Sin registro. Incluye escenario base y de estrés de 24 unidades más filas en blanco para Excel o Google Sheets.'
        : locale === 'pt'
        ? 'Sem cadastro. Inclui cenário base e de estresse de 24 unidades e linhas em branco para Excel ou Google Sheets.'
        : 'Zero email gate. Includes the 24-unit Base vs. Stress example and blank deal rows for Excel or Google Sheets.',
    buttonLabel:
      locale === 'zh'
        ? '下载 CSV 模板'
        : locale === 'es'
        ? 'Descargar CSV'
        : locale === 'pt'
        ? 'Baixar CSV'
        : 'Download CSV Template',
  };

  return (
    <ArticleGuideView
      content={content}
      locale={locale}
      guideSlug="dscr-calculator-excel-template-and-lender-stress-test"
      datePublished="2026-12-01"
      dateModified="2026-12-01"
      downloadBanner={downloadBanner}
    />
  );
}
