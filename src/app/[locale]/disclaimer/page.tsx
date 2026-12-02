import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { LOCALES, resolveLocale, Locale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { AlertTriangle } from 'lucide-react';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

const DISCLAIMER_COPY: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    badge: string;
    h1: string;
    paragraphs: string[];
    contactPrefix: string;
    contactSuffix: string;
    lastUpdated: string;
  }
> = {
  en: {
    metaTitle: 'Disclaimer | CRE Calculators',
    metaDescription:
      'CRE Calculators provides educational tools, not investment, tax, or legal advice. Read the full disclaimer.',
    badge: 'Legal & Educational Notice',
    h1: 'Disclaimer',
    paragraphs: [
      'CRE Calculators provides free educational tools for commercial real estate analysis. All calculators, guides, and worked examples on this site are for general information and education only. They are not investment advice, tax advice, legal advice, or a recommendation to buy, sell, or finance any property.',
      'The figures shown by our calculators are estimates based on the inputs you enter and on standard textbook formulas. They do not account for your personal financial situation, the specific terms a lender may offer, local laws, or market conditions at the time you use them. Actual loan terms, tax treatment, and investment outcomes will differ. Always verify important numbers with a licensed professional — a financial advisor, tax advisor, or attorney — before making a decision.',
      'All worked examples on this site (including the $2,800,000 multifamily baseline used in our guides) are hypothetical scenarios created for illustration. They are not real transactions, and the properties described do not exist. Market data, benchmarks, and lender requirements cited in our guides come from public sources named on each page; we do not guarantee their accuracy or that they remain current.',
      'We are an independent developer, not a licensed broker, lender, appraiser, or investment advisor. We do not receive commissions from any lender, broker, or property seller, and nothing on this site is sponsored content.',
    ],
    contactPrefix: 'If you find a calculation error, email us at ',
    contactSuffix: ' with your inputs. Verified formula errors are corrected promptly.',
    lastUpdated: 'Last updated: December 2026.',
  },
  zh: {
    metaTitle: '免责声明 | CRE Calculators',
    metaDescription:
      'CRE Calculators 提供免费的商业地产分析教学工具，不构成投资、税务或法律建议。阅读完整免责声明。',
    badge: '法律与教学声明',
    h1: '免责声明',
    paragraphs: [
      'CRE Calculators 提供免费的商业地产分析教学工具。本站的所有计算器、指南与演算示例仅用于一般性信息参考与教学目的，不构成任何投资建议、税务建议、法律意见，也不构成买入、卖出或融资任何物业的推荐。',
      '本网站计算器展示的结果均为基于您所输入参数及标准教材公式得出的估算值。它们未考虑您的个人财务状况、贷款机构实际可能提供的具体条款、当地法律法规或您使用时的实时市场条件。实际贷款条件、税务处理与投资结果均会有所不同。在做出任何决策前，请务必向持牌专业人士——理财顾问、税务顾问或执业律师——核实关键数字。',
      '本站所有演算示例（包括指南中使用的 $2,800,000 多户住宅基准模型）均为用于说明计算逻辑的假设情景，并非真实交易，所描述的物业亦不存在。指南中引用的市场数据、基准区间与贷款机构要求均来自各页面注明出处的公开资料；我们不保证其绝对准确或始终为最新状态。',
      '我们是独立开发者，并非持牌经纪人、放贷机构、评估师或投资顾问。我们不向任何放贷机构、经纪人或物业卖方收取佣金，本站亦不包含任何赞助内容。',
    ],
    contactPrefix: '如您发现任何计算错误，请将您的输入参数发送邮件至 ',
    contactSuffix: '。经核实的公式错误将尽快修正。',
    lastUpdated: '最后更新：2026 年 12 月。',
  },
  es: {
    metaTitle: 'Aviso Legal y Descargo | CRE Calculators',
    metaDescription:
      'CRE Calculators ofrece herramientas educativas gratuitas, no asesoramiento financiero, fiscal ni legal. Lea el aviso completo.',
    badge: 'Aviso Legal y Educativo',
    h1: 'Aviso Legal (Disclaimer)',
    paragraphs: [
      'CRE Calculators ofrece herramientas educativas gratuitas para el análisis de bienes raíces comerciales. Todas las calculadoras, guías y ejemplos prácticos de este sitio tienen únicamente fines informativos y educativos generales. No constituyen asesoramiento de inversión, asesoramiento fiscal, asesoramiento legal ni una recomendación para comprar, vender o financiar ninguna propiedad.',
      'Las cifras mostradas por nuestras calculadoras son estimaciones basadas en los datos que usted introduce y en fórmulas estándar de libro de texto. No tienen en cuenta su situación financiera personal, los términos específicos que pueda ofrecer un prestamista, las leyes locales ni las condiciones de mercado en el momento en que las utilice. Los términos reales del préstamo, el tratamiento fiscal y los resultados de inversión diferirán. Verifique siempre las cifras importantes con un profesional autorizado —un asesor financiero, asesor fiscal o abogado— antes de tomar una decisión.',
      'Todos los ejemplos prácticos de este sitio (incluido el modelo base multifamiliar de $2,800,000 utilizado en nuestras guías) son escenarios hipotéticos creados con fines ilustrativos. No son transacciones reales y las propiedades descritas no existen. Los datos de mercado, referencias y requisitos de prestamistas citados en nuestras guías proceden de fuentes públicas nombradas en cada página; no garantizamos su exactitud ni que sigan vigentes.',
      'Somos un desarrollador independiente, no un corredor con licencia, prestamista, tasador ni asesor de inversiones. No recibimos comisiones de ningún prestamista, corredor o vendedor de propiedades, y nada en este sitio es contenido patrocinado.',
    ],
    contactPrefix: 'Si encuentra un error de cálculo, escríbanos a ',
    contactSuffix: ' con los parámetros introducidos. Los errores de fórmula verificados se corrigen con prontitud.',
    lastUpdated: 'Última actualización: diciembre de 2026.',
  },
  pt: {
    metaTitle: 'Aviso Legal e Isenção | CRE Calculators',
    metaDescription:
      'O CRE Calculators oferece ferramentas educativas gratuitas, não consultoria de investimento, fiscal ou jurídica. Leia o aviso completo.',
    badge: 'Aviso Legal e Educativo',
    h1: 'Aviso Legal (Disclaimer)',
    paragraphs: [
      'O CRE Calculators oferece ferramentas educativas gratuitas para análise de imóveis comerciais. Todas as calculadoras, guias e exemplos práticos deste site destinam-se apenas a informação geral e educação. Eles não constituem consultoria de investimentos, consultoria tributária, consultoria jurídica nem recomendação para comprar, vender ou financiar qualquer imóvel.',
      'Os valores exibidos por nossas calculadoras são estimativas baseadas nos dados inseridos por você e em fórmulas padrão de livros técnicos. Eles não consideram sua situação financeira pessoal, os termos específicos que um credor possa oferecer, as leis locais ou as condições de mercado no momento do uso. Os termos reais do financiamento, o tratamento tributário e os resultados de investimento serão diferentes. Sempre confirme números importantes com um profissional habilitado — consultor financeiro, contador/consultor tributário ou advogado — antes de tomar uma decisão.',
      'Todos os exemplos práticos deste site (incluindo o cenário base multifamiliar de $2,800,000 usado em nossos guias) são cenários hipotéticos criados para fins ilustrativos. Não são transações reais e os imóveis descritos não existem. Dados de mercado, parâmetros e requisitos de credores citados em nossos guias provêm de fontes públicas nomeadas em cada página; não garantimos sua exatidão nem que permaneçam atuais.',
      'Somos um desenvolvedor independente, e não corretor licenciado, instituição financeira, avaliador ou consultor de investimentos. Não recebemos comissões de nenhum credor, corretor ou vendedor de imóveis, e nada neste site é conteúdo patrocinado.',
    ],
    contactPrefix: 'Se encontrar um erro de cálculo, envie um e-mail para ',
    contactSuffix: ' com os dados inseridos. Erros de fórmula verificados são corrigidos prontamente.',
    lastUpdated: 'Última atualização: dezembro de 2026.',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = DISCLAIMER_COPY[locale] || DISCLAIMER_COPY.en;

  return buildSeoMetadata({
    path: 'disclaimer',
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function DisclaimerPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = DISCLAIMER_COPY[locale] || DISCLAIMER_COPY.en;
  const homeLabel = locale === 'zh' ? '首页' : locale === 'es' ? 'Inicio' : locale === 'pt' ? 'Início' : 'Home';

  return (
    <article className="max-w-3xl mx-auto space-y-8 py-6">
      <nav className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
        <Link href={`/${locale}/`} className="hover:text-emerald-600">{homeLabel}</Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{copy.h1}</span>
      </nav>

      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
          <span>{copy.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {copy.h1}
        </h1>
      </header>

      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        {copy.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}

        <p>
          {copy.contactPrefix}
          <a
            href="mailto:mayday0064@gmail.com"
            className="text-emerald-700 hover:underline font-semibold"
          >
            mayday0064@gmail.com
          </a>
          {copy.contactSuffix}
        </p>

        <p className="text-xs sm:text-sm text-slate-500 pt-2 border-t border-slate-100">
          {copy.lastUpdated}
        </p>
      </section>
    </article>
  );
}
