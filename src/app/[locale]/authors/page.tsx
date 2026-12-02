import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { LOCALES, resolveLocale, Locale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { UserCheck } from 'lucide-react';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

const AUTHORS_COPY: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    badge: string;
    h1: string;
    intro: string;
    verifiedTitle: string;
    verifiedBodyBefore: string;
    verifiedBodyAfter: string;
    notDoTitle: string;
    notDoBody: string;
    correctionsTitle: string;
    correctionsBefore: string;
    correctionsAfter: string;
    lastUpdated: string;
  }
> = {
  en: {
    metaTitle: 'About the Author & Editorial Process | CRE Calculators',
    metaDescription:
      'CRE Calculators is written by Peter, an independent developer. Learn how every formula is verified before publication.',
    badge: 'Author & Editorial Process',
    h1: 'Who Writes CRE Calculators',
    intro:
      'CRE Calculators is written and maintained by Peter, an independent developer. Peter is not a licensed broker, lender, appraiser, or investment advisor, and this site does not present him as one.',
    verifiedTitle: 'How every page is verified.',
    verifiedBodyBefore:
      'Before publication, every calculator is checked against hand-computed examples: loan payments against standard amortization schedules, cap rates and DSCR against worked textbook cases, and edge cases (0% interest rate, $0 NOI, $0 equity) against the expected outputs. Every guide cites public, checkable sources — the ',
    verifiedBodyAfter:
      ' — and outbound links are checked for HTTP 200 availability before each release.',
    notDoTitle: 'What we do not do.',
    notDoBody:
      'We do not publish customer testimonials, guaranteed return forecasts, or market quotes we cannot verify. Worked examples are labelled as hypothetical. Figures are never presented as advice for any specific property or investor.',
    correctionsTitle: 'Corrections.',
    correctionsBefore:
      'If you spot a mathematical discrepancy, a broken citation, or an edge-case rounding issue, email your input parameters to ',
    correctionsAfter:
      '. Verified formula errors are patched, unit-tested, and redeployed with a note on the affected page.',
    lastUpdated: 'Last updated: December 2026.',
  },
  zh: {
    metaTitle: '作者与编审核验流程 | CRE Calculators',
    metaDescription:
      'CRE Calculators 由独立开发者 Peter 编写与维护。了解全站公式在发布前如何逐项完成手算与出处核验。',
    badge: '作者与编审流程',
    h1: '谁在编写与维护 CRE Calculators',
    intro:
      'CRE Calculators 由独立开发者 Peter 编写与维护。Peter 并非持牌商业地产经纪人、放贷机构、评估师或投资顾问，本站亦未将其包装为上述专业持牌人员。',
    verifiedTitle: '每页内容如何核验。',
    verifiedBodyBefore:
      '在每次发布前，本站每个计算器都会对照手算案例进行核对：贷款月供对照标准分期摊销表，Cap Rate 与 DSCR 对照教材演算案例，边界条件（0% 利率、$0 NOI、$0 权益投入）对照预期输出进行校验。每篇指南均引用公开可查的权威出处——包括 ',
    verifiedBodyAfter:
      '——且所有出站链接均会在发布前核验 HTTP 200 可访问状态。',
    notDoTitle: '我们不做的事。',
    notDoBody:
      '我们不发布客户评价、不提供保本或保证收益预测，也不刊登无法核实的市场报价。所有演算示例均明确标注为假设情景，且任何数字均不作为针对特定物业或投资者的投资建议。',
    correctionsTitle: '勘误与修正。',
    correctionsBefore:
      '如果您发现数学公式差异、失效引用或边界舍入问题，请将您的输入参数发送邮件至 ',
    correctionsAfter:
      '。经核实的公式错误将及时修补、补充单元测试并重新部署，同时在受影响页面注明修订。',
    lastUpdated: '最后更新：2026 年 12 月。',
  },
  es: {
    metaTitle: 'Autor y Proceso Editorial | CRE Calculators',
    metaDescription:
      'CRE Calculators es escrito por Peter, desarrollador independiente. Conozca cómo se verifica cada fórmula antes de publicarla.',
    badge: 'Autor y Proceso Editorial',
    h1: 'Quién Escribe CRE Calculators',
    intro:
      'CRE Calculators es escrito y mantenido por Peter, desarrollador independiente. Peter no es corredor con licencia, prestamista, tasador ni asesor de inversiones, y este sitio no lo presenta como tal.',
    verifiedTitle: 'Cómo se verifica cada página.',
    verifiedBodyBefore:
      'Antes de su publicación, cada calculadora se comprueba frente a ejemplos resueltos a mano: los pagos de préstamos frente a tablas de amortización estándar, los Cap Rates y el DSCR frente a casos prácticos de referencia, y los casos límite (tasa del 0%, NOI de $0, capital inicial de $0) frente a los resultados esperados. Cada guía cita fuentes públicas y comprobables —como ',
    verifiedBodyAfter:
      '— y los enlaces externos se verifican con código HTTP 200 antes de cada lanzamiento.',
    notDoTitle: 'Lo que no hacemos.',
    notDoBody:
      'No publicamos testimonios de clientes, previsiones de rentabilidad garantizada ni cotizaciones de mercado que no podamos verificar. Los ejemplos prácticos se etiquetan como hipotéticos. Las cifras nunca se presentan como asesoramiento para una propiedad o inversionista específico.',
    correctionsTitle: 'Correcciones.',
    correctionsBefore:
      'Si detecta una discrepancia matemática, una cita rota o un problema de redondeo en un caso límite, envíe sus parámetros por correo a ',
    correctionsAfter:
      '. Los errores de fórmula verificados se corrigen, se someten a pruebas unitarias y se vuelven a desplegar con una nota en la página afectada.',
    lastUpdated: 'Última actualización: diciembre de 2026.',
  },
  pt: {
    metaTitle: 'Autor e Processo Editorial | CRE Calculators',
    metaDescription:
      'O CRE Calculators é escrito por Peter, desenvolvedor independente. Saiba como cada fórmula é verificada antes da publicação.',
    badge: 'Autor e Processo Editorial',
    h1: 'Quem Escreve o CRE Calculators',
    intro:
      'O CRE Calculators é escrito e mantido por Peter, desenvolvedor independente. Peter não é corretor licenciado, credor, avaliador ou consultor de investimentos, e este site não o apresenta como tal.',
    verifiedTitle: 'Como cada página é verificada.',
    verifiedBodyBefore:
      'Antes da publicação, cada calculadora é conferida com exemplos resolvidos manualmente: parcelas de financiamento comparadas a tabelas padrão de amortização, Cap Rates e DSCR comparados a casos técnicos de referência, e casos extremos (taxa de juros de 0%, NOI de $0, capital de $0) conferidos contra as saídas esperadas. Cada guia cita fontes públicas e verificáveis — incluindo ',
    verifiedBodyAfter:
      ' — e os links externos são verificados quanto à disponibilidade HTTP 200 antes de cada atualização.',
    notDoTitle: 'O que não fazemos.',
    notDoBody:
      'Não publicamos depoimentos de clientes, previsões de retorno garantido nem cotações de mercado que não possamos verificar. Exemplos práticos são identificados como hipotéticos. Os números nunca são apresentados como recomendação para um imóvel ou investidor específico.',
    correctionsTitle: 'Correções.',
    correctionsBefore:
      'Se você encontrar uma divergência matemática, citação quebrada ou problema de arredondamento em casos extremos, envie seus parâmetros por e-mail para ',
    correctionsAfter:
      '. Erros de fórmula verificados são corrigidos, testados em testes unitários e reimplantados com uma nota na página afetada.',
    lastUpdated: 'Última atualização: dezembro de 2026.',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = AUTHORS_COPY[locale] || AUTHORS_COPY.en;

  return buildSeoMetadata({
    path: 'authors',
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function AuthorsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = AUTHORS_COPY[locale] || AUTHORS_COPY.en;
  const homeLabel = locale === 'zh' ? '首页' : locale === 'es' ? 'Inicio' : locale === 'pt' ? 'Início' : 'Home';

  return (
    <article className="max-w-3xl mx-auto space-y-8 py-6">
      <nav className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
        <Link href={`/${locale}/`} className="hover:text-emerald-600">{homeLabel}</Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{copy.h1}</span>
      </nav>

      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
          <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{copy.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {copy.h1}
        </h1>
      </header>

      <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <p>{copy.intro}</p>

        <p>
          <strong className="text-slate-900">{copy.verifiedTitle}</strong>{' '}
          {copy.verifiedBodyBefore}
          <a
            href="https://www.federalreserve.gov/releases/h15/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 hover:underline font-medium"
          >
            Federal Reserve H.15 release
          </a>
          {', '}
          <a
            href="https://mf.freddiemac.com/docs/product/fixed_rate.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 hover:underline font-medium"
          >
            Freddie Mac Optigo
          </a>
          {', '}
          <a
            href="https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/index-commercial-real-estate-lending.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 hover:underline font-medium"
          >
            the OCC Handbook
          </a>
          {', and '}
          <a
            href="https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 hover:underline font-medium"
          >
            IRS §1031 guidance
          </a>
          {copy.verifiedBodyAfter}
        </p>

        <p>
          <strong className="text-slate-900">{copy.notDoTitle}</strong>{' '}
          {copy.notDoBody}
        </p>

        <p>
          <strong className="text-slate-900">{copy.correctionsTitle}</strong>{' '}
          {copy.correctionsBefore}
          <a
            href="mailto:mayday0064@gmail.com"
            className="text-emerald-700 hover:underline font-semibold"
          >
            mayday0064@gmail.com
          </a>
          {copy.correctionsAfter}
        </p>

        <p className="text-xs sm:text-sm text-slate-500 pt-2 border-t border-slate-100">
          {copy.lastUpdated}
        </p>
      </section>
    </article>
  );
}
