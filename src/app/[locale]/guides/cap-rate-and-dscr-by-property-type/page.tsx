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
  const content = getContent(locale).propertyTypeBenchmarksGuide;

  return buildSeoMetadata({
    path: 'guides/cap-rate-and-dscr-by-property-type',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function PropertyTypeBenchmarksPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).propertyTypeBenchmarksGuide;

  return (
    <ArticleGuideView
      content={content}
      locale={locale}
      guideSlug="cap-rate-and-dscr-by-property-type"
      datePublished="2026-12-02"
      dateModified="2026-12-02"
    />
  );
}
