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
  const content = getContent(locale).rentRollTemplateGuide;

  return buildSeoMetadata({
    path: 'guides/rent-roll-template',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function RentRollTemplateGuidePage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).rentRollTemplateGuide;

  const downloadBanner = {
    href: '/assets/commercial-rent-roll-template.csv',
    filename: 'commercial-rent-roll-template.csv',
    title:
      locale === 'zh'
        ? '免费下载：商业地产 Rent Roll 租约明细模板 (CSV)'
        : locale === 'es'
        ? 'Descarga Gratuita: Plantilla de Rent Roll Comercial (CSV)'
        : locale === 'pt'
        ? 'Download Gratuito: Modelo de Rent Roll Comercial (CSV)'
        : 'Free Download: Commercial Rent Roll Template (CSV)',
    subtitle:
      locale === 'zh'
        ? '免邮箱、直接下载。包含 12 单元假设多户住宅示例与空白填报行。'
        : locale === 'es'
        ? 'Sin registro ni correo. Incluye ejemplo hipotético de 12 unidades y filas en blanco.'
        : locale === 'pt'
        ? 'Sem cadastro ou e-mail. Inclui exemplo hipotético de 12 unidades e linhas em branco.'
        : 'Zero email gate. Includes a labeled 12-unit hypothetical multifamily example plus blank template rows.',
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
      guideSlug="rent-roll-template"
      datePublished="2026-12-01"
      dateModified="2026-12-01"
      downloadBanner={downloadBanner}
    />
  );
}
