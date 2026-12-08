import { Metadata } from 'next';
import { SITE_URL, isIndexDisabledLocale } from '@/lib/constants';

interface SeoMetadataOptions {
  path: string; // e.g. "calculators/cap-rate" or "" for home
  locale: 'en' | 'zh' | 'es' | 'pt';
  title: string;
  description: string;
  noindex?: boolean;
}

// Strictly define multilingual core routes that have fully developed, indexable counterparts
export const MULTILINGUAL_CORE_ROUTES = new Set([
  '',
  'calculators/cap-rate',
  'calculators/noi',
  'calculators/cash-on-cash',
  'calculators/loan-payment',
  'calculators/apartment-building-mortgage',
  'calculators/free-rental-property-calculator',
  'calculators/dscr',
  'calculators/debt-yield',
  'calculators/irr',
  'calculators/yield-on-cost',
  'calculators/1031-exchange',
  'calculators/lease-vs-buy',
  'calculators/break-even-ratio',
  'tools/deal-analyzer',
  'guides',
  'guides/cap-rate-benchmarks-by-city',
  'guides/how-to-estimate-noi',
  'guides/1031-exchange-process',
  'guides/how-to-underwrite-a-deal',
  'guides/dscr-complete-guide',
  'guides/loan-amortization-and-balloon-loans',
  'guides/cash-on-cash-vs-irr',
  'guides/buy-vs-lease-decision-framework',
  'guides/commercial-real-estate-underwriting-checklist',
  'guides/rent-roll-template',
  'guides/t12-operating-statement-noi-normalization',
  'guides/cap-rate-vs-cash-on-cash-return',
  'guides/how-to-underwrite-a-multifamily-deal',
  'guides/dscr-calculator-excel-template-and-lender-stress-test',
  'guides/multifamily-deal-teardown-2-8m-base-vs-stress',
  'calculators/multifamily-cap-rate',
  'calculators/industrial-cap-rate',
  'calculators/self-storage-cap-rate',
  'calculators/nnn-lease-cap-rate',
  'glossary',
  'glossary/noi',
  'glossary/cap-rate',
  'glossary/dscr',
  'glossary/ber',
  'glossary/beo',
  'glossary/irr',
  'glossary/grm',
  'glossary/debt-yield',
  'glossary/cash-on-cash',
  'glossary/yield-on-cost',
  'glossary/1031-exchange',
  'glossary/lease-vs-buy',
  'guides/break-even-ratio-vs-occupancy',
  'guides/dscr-stress-three-paths-to-1-15x',
  'guides/cap-rate-and-dscr-by-property-type',
  'guides/agency-vs-bank-commercial-mortgages',
  'guides/1031-exchange-boot-and-timeline-case-study',
  'about',
  'privacy',
  'contact',
  'editorial',
  'methodology',
  'terms',
  'disclaimer',
  'authors',
]);

function getOgImageInfo(path: string, locale: 'en' | 'zh' | 'es' | 'pt', title: string) {
  const isZh = locale === 'zh';
  const clean = path.replace(/^\/+|\/+$/g, '');

  if (clean === '' || clean === 'en' || clean === 'zh' || clean === 'es' || clean === 'pt') {
    return {
      url: `${SITE_URL}/og/cre-calculators-default${isZh ? '-zh' : ''}.png`,
      alt: isZh ? 'CRE Calculators - 美国商业地产投资决策工具包' : 'CRE Calculators - Commercial Real Estate Decision Tools',
    };
  }

  if (clean.includes('deal-analyzer')) {
    return {
      url: `${SITE_URL}/og/deal-analyzer${isZh ? '-zh' : ''}.png`,
      alt: isZh ? 'Deal Analyzer - 商业地产全流程综合尽调与压力测试工具' : 'Deal Analyzer - Commercial Real Estate Underwriting Suite',
    };
  }

  if (clean.includes('cap-rate')) {
    return {
      url: `${SITE_URL}/og/cap-rate-calculator${isZh ? '-zh' : ''}.png`,
      alt: isZh ? 'Cap Rate 资本化率计算器 - 商业地产估值与反向定价工具' : 'Cap Rate Calculator - Commercial Real Estate Valuation Tool',
    };
  }

  if (clean.includes('dscr')) {
    return {
      url: `${SITE_URL}/og/dscr-calculator${isZh ? '-zh' : ''}.png`,
      alt: isZh ? 'DSCR 偿债覆盖率计算器 - 商业银行贷款门槛测算' : 'DSCR Calculator - Debt Service Coverage Ratio Tool',
    };
  }

  if (clean.includes('1031-exchange')) {
    return {
      url: `${SITE_URL}/og/1031-exchange${isZh ? '-zh' : ''}.png`,
      alt: isZh ? '1031 Exchange 延税计算器 - 商业地产资本利得与置换规则' : '1031 Exchange Tax Deferral Calculator',
    };
  }

  if (clean.startsWith('guides')) {
    return {
      url: `${SITE_URL}/og/cre-guides${isZh ? '-zh' : ''}.png`,
      alt: isZh ? 'CRE 商业地产投资实战与承销指南' : 'Commercial Real Estate Underwriting Guides',
    };
  }

  return {
    url: `${SITE_URL}/og/cre-calculators-default${isZh ? '-zh' : ''}.png`,
    alt: isZh ? `${title} - CRE Calculators 商业地产计算器` : `${title} - CRE Calculators`,
  };
}

export function buildSeoMetadata({
  path,
  locale,
  title,
  description,
  noindex = false,
}: SeoMetadataOptions): Metadata {
  const cleanPath = path ? (path.startsWith('/') ? path.slice(1) : path).replace(/\/+$/, '') : '';
  const normalizedPath = cleanPath ? `${cleanPath}/` : '';

  const enUrl = `${SITE_URL}/en/${normalizedPath}`;
  const zhUrl = `${SITE_URL}/zh/${normalizedPath}`;
  const esUrl = `${SITE_URL}/es/${normalizedPath}`;
  const ptUrl = `${SITE_URL}/pt/${normalizedPath}`;

  let currentUrl = enUrl;
  if (locale === 'zh') currentUrl = zhUrl;
  else if (locale === 'es') currentUrl = esUrl;
  else if (locale === 'pt') currentUrl = ptUrl;

  const ogImage = getOgImageInfo(cleanPath, locale, title);
  const effectiveNoindex = noindex || isIndexDisabledLocale(locale);

  // Build hreflang alternates (only for indexable locales; omitted on noindex pages)
  const languages: Record<string, string> = {};

  if (!effectiveNoindex) {
    if (MULTILINGUAL_CORE_ROUTES.has(cleanPath)) {
      if (!isIndexDisabledLocale('en')) languages['en-US'] = enUrl;
      if (!isIndexDisabledLocale('zh')) languages['zh-Hans'] = zhUrl;
      if (!isIndexDisabledLocale('es')) languages['es'] = esUrl;
      if (!isIndexDisabledLocale('pt')) languages['pt'] = ptUrl;
      languages['x-default'] = enUrl;
    } else {
      // English-only indexable page
      languages['en-US'] = enUrl;
      languages['x-default'] = enUrl;
    }
  }

  let ogLocale = 'en_US';
  if (locale === 'zh') ogLocale = 'zh_CN';
  else if (locale === 'es') ogLocale = 'es_ES';
  else if (locale === 'pt') ogLocale = 'pt_PT';

  const metadata: Metadata = {
    title,
    description,
    alternates: {
      canonical: currentUrl,
      ...(Object.keys(languages).length > 0 ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      url: currentUrl,
      siteName: 'CRE Calculators',
      locale: ogLocale,
      type: 'website',
      images: [
        {
          url: ogImage.url,
          width: 1200,
          height: 630,
          alt: ogImage.alt,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
    verification: {
      google: 'wMz2VDeMwD8R6yiCgJIqFD_wM2wSzrSEauzvCtzKHyw',
    },
    other: {
      'google-adsense-account': 'ca-pub-5365178989588106',
    },
  };

  if (effectiveNoindex) {
    metadata.robots = {
      index: false,
      follow: true,
    };
  }

  return metadata;
}
