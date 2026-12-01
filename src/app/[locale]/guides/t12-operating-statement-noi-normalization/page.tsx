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
  const content = getContent(locale).t12NoiNormalizationGuide;

  return buildSeoMetadata({
    path: 'guides/t12-operating-statement-noi-normalization',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function T12NoiNormalizationGuidePage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).t12NoiNormalizationGuide;

  const downloadBanner = {
    href: '/assets/t12-operating-statement-template.csv',
    filename: 't12-operating-statement-template.csv',
    title:
      locale === 'zh'
        ? '免费下载：T-12 经营报表与 NOI 正常化模板 (CSV)'
        : locale === 'es'
        ? 'Descarga Gratuita: Plantilla T-12 y Normalización de NOI (CSV)'
        : locale === 'pt'
        ? 'Download Gratuito: Modelo T-12 e Normalização de NOI (CSV)'
        : 'Free Download: T-12 Operating Statement & NOI Bridge (CSV)',
    subtitle:
      locale === 'zh'
        ? '免邮箱、直接下载。含卖方 T-12 → 当前正常化 NOI → 稳定期预测桥接示例。'
        : locale === 'es'
        ? 'Sin registro ni correo. Incluye puente de T-12 del vendedor a NOI actual y estabilizado.'
        : locale === 'pt'
        ? 'Sem cadastro ou e-mail. Inclui ponte de T-12 do vendedor para NOI atual e estabilizado.'
        : 'Zero email gate. Includes Seller T-12 actuals, normalized In-Place NOI, and labeled Stabilized Year-1 bridge.',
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
      guideSlug="t12-operating-statement-noi-normalization"
      datePublished="2026-12-01"
      dateModified="2026-12-01"
      downloadBanner={downloadBanner}
    />
  );
}
