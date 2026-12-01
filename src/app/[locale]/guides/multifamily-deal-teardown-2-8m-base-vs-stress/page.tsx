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
  const content = getContent(locale).multifamilyTeardownGuide;

  return buildSeoMetadata({
    path: 'guides/multifamily-deal-teardown-2-8m-base-vs-stress',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function MultifamilyDealTeardownPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).multifamilyTeardownGuide;

  return (
    <ArticleGuideView
      content={content}
      locale={locale}
      guideSlug="multifamily-deal-teardown-2-8m-base-vs-stress"
      datePublished="2026-12-01"
      dateModified="2026-12-01"
    />
  );
}
