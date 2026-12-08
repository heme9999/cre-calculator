import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { LOCALES, resolveLocale, Locale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { UserCheck } from 'lucide-react';
import { SafeEmailLink } from '@/components/common/SafeEmail';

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
    stayCurrentTitle: string;
    stayCurrentBody: string;
    doesTitle: string;
    doesBody: string;
    cardTitle: string;
    cardAuthorLabel: string;
    cardAuthorValue: string;
    cardRoleLabel: string;
    cardRoleValue: string;
    cardDisclosureLabel: string;
    cardDisclosureValue: string;
    cardVerificationLabel: string;
    cardVerificationValue: string;
    cardContactLabel: string;
    localizationTitle: string;
    localizationBody: string;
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
    stayCurrentTitle: 'How pages stay current',
    stayCurrentBody:
      'Rate references (Federal Reserve H.15), Freddie Mac Optigo underwriting guidelines, and IRS Section 1031 procedural references are reviewed on a quarterly basis. When an agency or statutory link moves or updates, the affected guide and its dateModified stamp are updated in the same commit. Automated pre-deploy checks verify all internal links, JSON-LD schemas, and mathematical assertions before every Cloudflare Pages release.',
    doesTitle: 'What Peter does — and does not do',
    doesBody:
      'Peter builds and maintains the client-side calculation engines, writes the explanatory guides, and verifies worked examples against standard real estate finance formulas. Peter does not provide individualized property appraisals, broker opinions of value, tax preparation, legal representation, or loan underwriting commitments.',
    cardTitle: 'Author & Verification Summary',
    cardAuthorLabel: 'Author',
    cardAuthorValue: 'Peter',
    cardRoleLabel: 'Role',
    cardRoleValue: 'Independent Developer & Financial Tool Maintainer',
    cardDisclosureLabel: 'Credential Disclosure',
    cardDisclosureValue: 'Independent software developer — not a licensed real estate broker, appraiser, lender, CPA, or registered investment advisor.',
    cardVerificationLabel: 'Verification Workflow',
    cardVerificationValue: 'Hand-checked amortization, NPV, and DSCR worked examples; automated unit + SEO regression suite; public references (Federal Reserve H.15, Freddie Mac Optigo, OCC Handbook, IRS §1031).',
    cardContactLabel: 'Editorial Contact',
    localizationTitle: 'Translation & Localization Process',
    localizationBody:
      'English (en) and Simplified Chinese (zh) are our currently indexed, fully human-reviewed editions: English pages serve as the primary hand-written reference, and Simplified Chinese pages are reviewed against commercial real estate terminology glossaries with cross-border footnotes clarifying U.S. banking and USD conventions. Spanish (es) and Portuguese (pt) editions remain accessible for browsing while full-guide editorial localization review is underway and are temporarily excluded from search indexing (noindex).',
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
    stayCurrentTitle: '页面如何保持时效性',
    stayCurrentBody:
      '基准利率参考（美联储 H.15 统计公报）、Freddie Mac Optigo 承销参数以及美国国税局 IRS 第 1031 条款程序指引均按季度复核。当机构或法规引用链接发生变更时，受影响的指南及其 dateModified 更新时间戳会在同一次代码提交中同步更新。每次部署至 Cloudflare Pages 前，自动化构建脚本都会校验全站内链、JSON-LD 结构化数据与数学公式断言。',
    doesTitle: 'Peter 负责什么——以及不提供什么服务',
    doesBody:
      'Peter 负责构建与维护纯前端计算引擎、编写实操指南，并依据标准商业地产金融公式核验所有演算示例。Peter 不提供针对单一物业的正式估值报告、经纪人估价意见（BOV）、税务申报代理、法律代理或贷款承销承诺。',
    cardTitle: '作者与核验摘要卡片',
    cardAuthorLabel: '作者',
    cardAuthorValue: 'Peter',
    cardRoleLabel: '身份定位',
    cardRoleValue: '独立开发者与金融计算工具维护者',
    cardDisclosureLabel: '资质声明',
    cardDisclosureValue: '独立软件开发者——并非持牌商业地产经纪人、评估师、放贷机构、注册会计师（CPA）或注册投资顾问（RIA）。',
    cardVerificationLabel: '核验流程',
    cardVerificationValue: '手算摊销/NPV/DSCR 演算核对、自动化单元测试与 SEO 回归校验，并引用美联储 H.15、Freddie Mac Optigo、OCC 手册与 IRS 第 1031 条公开文献。',
    cardContactLabel: '勘误联系',
    localizationTitle: '多语言翻译与本地化审校流程',
    localizationBody:
      '目前全站正式开放搜索引擎索引并完成完整人工本地化审校的语种为英文（en）与简体中文（zh）：英文版作为一手原创基准稿，简体中文版结合商业地产专业术语表完成全文校对，并在方法论与实操指南中补充跨境注释，明确区分美国银行美元承销惯例与本地实务差异。西班牙语（es）与葡萄牙语（pt）版本目前处于持续全文人工审校阶段，暂设 noindex（不参与搜索引擎索引）但保留页面可正常访问。',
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
    stayCurrentTitle: 'Cómo se mantienen actualizadas las páginas',
    stayCurrentBody:
      'Las referencias de tasas (Federal Reserve H.15), las pautas de suscripción de Freddie Mac Optigo y las referencias de procedimiento de la Sección 1031 del IRS se revisan trimestralmente. Cuando un enlace institucional o normativo cambia, la guía afectada y su fecha dateModified se actualizan en el mismo commit. Las comprobaciones previas al despliegue verifican los enlaces internos, los esquemas JSON-LD y las aserciones matemáticas antes de cada publicación en Cloudflare Pages.',
    doesTitle: 'Qué hace Peter — y qué no hace',
    doesBody:
      'Peter desarrolla y mantiene los motores de cálculo en el navegador, redacta las guías explicativas y verifica los ejemplos prácticos frente a fórmulas estándar de finanzas inmobiliarias comerciales. Peter no realiza tasaciones individuales de propiedades, opiniones de valor de corretaje, preparación de declaraciones fiscales, representación legal ni compromisos de crédito.',
    cardTitle: 'Resumen de Autoría y Verificación',
    cardAuthorLabel: 'Autor',
    cardAuthorValue: 'Peter',
    cardRoleLabel: 'Rol',
    cardRoleValue: 'Desarrollador Independiente y Responsable de Herramientas',
    cardDisclosureLabel: 'Divulgación de Credenciales',
    cardDisclosureValue: 'Desarrollador de software independiente; no es corredor inmobiliario con licencia, tasador, prestamista, CPA ni asesor de inversiones registrado.',
    cardVerificationLabel: 'Flujo de Verificación',
    cardVerificationValue: 'Ejemplos de amortización, VPN y DSCR comprobados a mano; pruebas unitarias y de SEO automatizadas; fuentes públicas (Federal Reserve H.15, Freddie Mac Optigo, Manual OCC, IRS §1031).',
    cardContactLabel: 'Contacto Editorial',
    localizationTitle: 'Proceso de Traducción y Localización',
    localizationBody:
      'El inglés (en) y el chino simplificado (zh) son actualmente nuestras ediciones indexadas y revisadas integralmente por un editor humano: el inglés sirve como referencia original y el chino simplificado pasa por revisión técnica con glosarios inmobiliarios. Las ediciones en español (es) y portugués (pt) siguen disponibles para consulta mientras continúa la revisión editorial completa de todas las guías, por lo que permanecen temporalmente excluidas de la indexación (noindex).',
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
    stayCurrentTitle: 'Como as páginas são mantidas atualizadas',
    stayCurrentBody:
      'As referências de taxas (Federal Reserve H.15), os parâmetros de subscrição do Freddie Mac Optigo e as referências procedimentais da Seção 1031 do IRS são revisados trimestralmente. Quando um link institucional ou regulatório muda, o guia afetado e seu carimbo dateModified são atualizados no mesmo commit. As verificações automatizadas antes da implantação validam todos os links internos, esquemas JSON-LD e asserções matemáticas antes de cada publicação no Cloudflare Pages.',
    doesTitle: 'O que Peter faz — e o que não faz',
    doesBody:
      'Peter constrói e mantém os mecanismos de cálculo no navegador, escreve os guias explicativos e verifica os exemplos práticos com fórmulas padrão de finanças imobiliárias comerciais. Peter não fornece avaliações individuais de imóveis, pareceres de valor de corretagem, preparação tributária, representação jurídica ou compromissos de financiamento.',
    cardTitle: 'Resumo de Autoria e Verificação',
    cardAuthorLabel: 'Autor',
    cardAuthorValue: 'Peter',
    cardRoleLabel: 'Função',
    cardRoleValue: 'Desenvolvedor Independente e Mantenedor das Ferramentas',
    cardDisclosureLabel: 'Divulgação de Credenciais',
    cardDisclosureValue: 'Desenvolvedor de software independente — não é corretor licenciado, avaliador, credor, CPA ou consultor de investimentos registrado.',
    cardVerificationLabel: 'Fluxo de Verificação',
    cardVerificationValue: 'Exemplos de amortização, VPL e DSCR conferidos manualmente; suíte automatizada de testes unitários e SEO; fontes públicas (Federal Reserve H.15, Freddie Mac Optigo, Manual OCC, IRS §1031).',
    cardContactLabel: 'Contato Editorial',
    localizationTitle: 'Processo de Tradução e Localização',
    localizationBody:
      'O inglês (en) e o chinês simplificado (zh) são atualmente nossas edições indexadas e revisadas integralmente por um editor humano: o inglês serve como referência original e o chinês simplificado passa por revisão técnica com glossários imobiliários. As edições em espanhol (es) e português (pt) permanecem acessíveis para consulta enquanto a revisão editorial completa de todos os guias está em andamento, ficando temporariamente excluídas da indexação (noindex).',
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
    <div className="max-w-3xl mx-auto space-y-8 py-6">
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
          <SafeEmailLink className="text-emerald-700 hover:underline font-semibold" />
          {copy.correctionsAfter}
        </p>

        <div className="space-y-2 pt-2">
          <h3 className="text-base font-bold text-slate-900">{copy.stayCurrentTitle}</h3>
          <p>{copy.stayCurrentBody}</p>
        </div>

        <div className="space-y-2 pt-1">
          <h3 className="text-base font-bold text-slate-900">{copy.doesTitle}</h3>
          <p>{copy.doesBody}</p>
        </div>

        <div className="space-y-2 pt-1">
          <h3 className="text-base font-bold text-slate-900">{copy.localizationTitle}</h3>
          <p>{copy.localizationBody}</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-2 text-xs sm:text-sm">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{copy.cardTitle}</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2">
            <dt className="font-semibold text-slate-700">{copy.cardAuthorLabel}</dt>
            <dd className="sm:col-span-2 text-slate-900 font-medium">{copy.cardAuthorValue}</dd>
            <dt className="font-semibold text-slate-700">{copy.cardRoleLabel}</dt>
            <dd className="sm:col-span-2 text-slate-700">{copy.cardRoleValue}</dd>
            <dt className="font-semibold text-slate-700">{copy.cardDisclosureLabel}</dt>
            <dd className="sm:col-span-2 text-slate-700">{copy.cardDisclosureValue}</dd>
            <dt className="font-semibold text-slate-700">{copy.cardVerificationLabel}</dt>
            <dd className="sm:col-span-2 text-slate-700">{copy.cardVerificationValue}</dd>
            <dt className="font-semibold text-slate-700">{copy.cardContactLabel}</dt>
            <dd className="sm:col-span-2">
              <SafeEmailLink className="text-emerald-700 hover:underline font-medium" />
            </dd>
          </dl>
        </div>

        <p className="text-xs sm:text-sm text-slate-500 pt-2 border-t border-slate-100">
          {copy.lastUpdated}
        </p>
      </section>
    </div>
  );
}
