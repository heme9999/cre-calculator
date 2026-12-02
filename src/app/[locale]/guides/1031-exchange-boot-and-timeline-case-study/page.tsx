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
  const content = getContent(locale).exchange1031BootCaseStudyGuide;

  return buildSeoMetadata({
    path: 'guides/1031-exchange-boot-and-timeline-case-study',
    locale,
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function Exchange1031BootCaseStudyPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const content = getContent(locale).exchange1031BootCaseStudyGuide;

  return (
    <ArticleGuideView
      content={content}
      locale={locale}
      guideSlug="1031-exchange-boot-and-timeline-case-study"
      datePublished="2026-12-02"
      dateModified="2026-12-02"
    />
  );
}
