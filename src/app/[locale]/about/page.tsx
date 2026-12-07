import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { LOCALES, resolveLocale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { ShieldCheck, Code2, CheckCircle2, AlertTriangle, ArrowRight, Mail, Lock, Compass } from 'lucide-react';
import { EmailOffText } from '@/components/common/SafeEmail';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const title = isZh
    ? '关于我们 | CRE Calculators'
    : isEs
    ? 'Sobre Nosotros | CRE Calculators'
    : isPt
    ? 'Sobre Nós | CRE Calculators'
    : 'About Us | CRE Calculators';

  const description = isZh
    ? '了解 crecalculators.com 的建站初衷、浏览器本地计算架构、公式与数据来源核验方式及适用边界。'
    : isEs
    ? 'Conozca por qué se creó crecalculators.com, su arquitectura local en el navegador, la verificación de fórmulas y el alcance de las herramientas.'
    : isPt
    ? 'Conheça por que o crecalculators.com foi criado, sua arquitetura local no navegador, verificação de fórmulas e escopo das ferramentas.'
    : 'Learn why crecalculators.com was built, how calculations run locally in your browser, how formulas and sources are verified, and tool scope.';

  return buildSeoMetadata({
    path: 'about',
    locale,
    title,
    description,
  });
}

export default async function AboutPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const homeLabel = isZh ? '首页' : isEs ? 'Inicio' : isPt ? 'Início' : 'Home';
  const aboutLabel = isZh ? '关于我们' : isEs ? 'Sobre Nosotros' : isPt ? 'Sobre Nós' : 'About Us';

  return (
    <div className="max-w-3xl mx-auto space-y-10 py-6">
      {/* Breadcrumb Navigation */}
      <nav className="text-xs font-medium text-slate-500 flex items-center gap-1.5 mb-2">
        <Link href={`/${locale}/`} className="hover:text-emerald-600">{homeLabel}</Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{aboutLabel}</span>
      </nav>

      {/* Header */}
      <header className="space-y-4 border-b border-slate-200 pb-8">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
          <Code2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>{isZh ? '关于网站与开发者' : isEs ? 'Sobre el Proyecto' : isPt ? 'Sobre o Projeto' : 'About the Project'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          {isZh
            ? '关于 crecalculators.com'
            : isEs
            ? 'Acerca de crecalculators.com'
            : isPt
            ? 'Sobre crecalculators.com'
            : 'About crecalculators.com'}
        </h1>
        <p className="text-lg text-slate-700 leading-relaxed font-medium">
          {isZh ? (
            <>
              <strong>crecalculators.com</strong> 是一套免费的商业地产投资计算与初步筛选工具集，由独立开发者 Peter 构建并维护。
            </>
          ) : isEs ? (
            <>
              <strong>crecalculators.com</strong> es un conjunto gratuito de herramientas de cálculo y evaluación preliminar para bienes raíces comerciales, desarrollado y mantenido por Peter, desarrollador independiente.
            </>
          ) : isPt ? (
            <>
              O <strong>crecalculators.com</strong> é um conjunto gratuito de ferramentas de cálculo e triagem preliminar para imóveis comerciais, desenvolvido e mantido por Peter, desenvolvedor independente.
            </>
          ) : (
            <>
              <strong>crecalculators.com</strong> is a free suite of commercial real estate calculators and deal-screening tools built and maintained by independent developer Peter.
            </>
          )}
        </p>
      </header>

      {/* Main Content Body */}
      <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
        {/* Section 1: Why This Site Was Built */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            {isZh ? '为什么建立这个网站' : isEs ? 'Por Qué Se Creó Este Sitio' : isPt ? 'Por Que Este Site Foi Criado' : 'Why crecalculators.com Was Built'}
          </h2>
          <p>
            {isZh
              ? '建立本站的初衷很明确：投资人、借款人和小企业主在初步评估一笔商业地产交易或核对核心财务指标时，不应该非得打开厚重的电子表格或购买付费软件。无论是测算净营业收入（NOI）、反推目标 Cap Rate 下的最高报价、核对银行 DSCR 偿债覆盖倍数，还是估算 1031 延税置换的潜在税负，都应该能在浏览器里几十秒内算清。'
              : isEs
              ? 'El objetivo de este sitio es directo: los inversionistas, prestatarios y propietarios de pequeños negocios no deberían depender de hojas de cálculo complejas ni de suscripciones costosas para realizar un primer filtro de una operación inmobiliaria comercial. Ya sea para estimar el NOI, verificar el precio máximo según un Cap Rate objetivo o revisar la cobertura DSCR, las cuentas básicas deben poder comprobarse en segundos.'
              : isPt
              ? 'O objetivo deste site é direto: investidores, tomadores de crédito e pequenos empresários não deveriam depender de planilhas complexas nem de assinaturas pagas para fazer a triagem inicial de um imóvel comercial. Seja para estimar o NOI, calcular o preço máximo para um Cap Rate alvo ou testar a cobertura DSCR, a matemática básica deve ser clara e acessível.'
              : 'The goal behind crecalculators.com is straightforward: investors, borrowers, and small-business owners should not need a sprawling spreadsheet or a paid subscription just to run an initial deal screen. Whether checking Net Operating Income (NOI), back-solving a maximum offer price from a target Cap Rate, testing lender Debt Service Coverage Ratio (DSCR) sizing, or comparing leasing versus buying, the core arithmetic should be fast, transparent, and free.'}
          </p>
        </section>

        {/* Section 2: Browser-Local Architecture & Privacy */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-600" />
            {isZh ? '浏览器本地运算与隐私架构' : isEs ? 'Cálculo Local en el Navegador y Privacidad' : isPt ? 'Processamento Local no Navegador e Privacidade' : 'Browser-Local Computation & Privacy'}
          </h2>
          <p>
            {isZh
              ? '全站 17 个专项计算器（13 个核心商业地产计算器 + 4 个细分业态 Cap Rate 计算器）与综合尽调工具 Deal Analyzer（共 18 款交互工具）均 100% 在您的浏览器本地通过前端 JavaScript 运行。使用全站工具无需注册账号、无需登录、也没有付费墙。您输入的买价、租金明细、运营费用与贷款条件不会上传至任何后台数据库；可选的“链接分享”（URL Hash 编码）与 CSV / PDF 导出功能也完全在您的本地设备中生成。'
              : isEs
              ? 'Las 17 calculadoras especializadas (13 calculadoras comerciales principales más 4 calculadoras de Cap Rate por tipo de propiedad) y la herramienta Deal Analyzer (18 herramientas interactivas en total) se ejecutan al 100% en su navegador mediante JavaScript local. No requieren cuentas, registros ni muros de pago. Sus precios de compra, rentas, gastos y condiciones de deuda nunca se envían a una base de datos remota; las funciones opcionales para compartir enlaces (mediante hash en la URL) y exportar en CSV o PDF también se procesan localmente.'
              : isPt
              ? 'Todas as 17 calculadoras especializadas (13 calculadoras comerciais principais mais 4 calculadoras de Cap Rate por tipo de imóvel) e a ferramenta Deal Analyzer (18 ferramentas interativas no total) rodam 100% no seu navegador via JavaScript local. Não há cadastro, login ou paywall. Seus valores de compra, receitas, despesas e parâmetros de financiamento nunca são enviados para bancos de dados remotos; os recursos opcionais de compartilhamento por link (hash na URL) e exportação em CSV ou PDF também são gerados localmente.'
              : 'All 17 specialized calculators (13 core commercial calculators plus 4 property-type Cap Rate calculators) and the Deal Analyzer suite (18 interactive tools in total) execute 100% client-side in your browser using JavaScript. There are no user accounts, logins, or paywalls. Purchase prices, rent rolls, expense assumptions, and loan terms stay on your device and are never transmitted to a server database. Optional share links (encoded in the URL hash) and CSV or PDF exports are likewise generated locally in your browser.'}
          </p>
        </section>

        {/* Section 3: How Formulas, Worked Examples, and Sources Are Checked */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            {isZh ? '公式、算例与引用来源的核验方式' : isEs ? 'Verificación de Fórmulas, Ejemplos y Fuentes' : isPt ? 'Verificação de Fórmulas, Exemplos e Fontes' : 'How Formulas, Worked Examples, and Sources Are Checked'}
          </h2>
          <ul className="space-y-3 list-disc pl-5 text-slate-600">
            <li>
              <strong>{isZh ? '公式公开与单元测试核验：' : isEs ? 'Fórmulas transparentes y pruebas automatizadas: ' : isPt ? 'Fórmulas transparentes e testes automatizados: ' : 'Open formulas and automated checks: '}</strong>
              {isZh ? (
                <>
                  每个计算器都在页面上明示数学公式与变量定义，并在代码库中对照分步手算案例运行自动化单元测试。底层公式与符号定义集中记录在{' '}
                  <Link href={`/${locale}/editorial/`} className="text-emerald-600 font-semibold hover:underline">
                    方法论与公式说明页
                  </Link>
                  。
                </>
              ) : isEs ? (
                <>
                  Cada calculadora muestra su ecuación exacta y definiciones de variables, y los motores de cálculo se comprueban mediante pruebas unitarias automatizadas frente a ejemplos resueltos paso a paso. Las fórmulas centrales se documentan en la{' '}
                  <Link href={`/${locale}/editorial/`} className="text-emerald-600 font-semibold hover:underline">
                    página de Metodología y Fórmulas
                  </Link>
                  .
                </>
              ) : isPt ? (
                <>
                  Cada calculadora exibe sua equação exata e definições de variáveis, e os motores de cálculo são validados por testes unitários automatizados contra exemplos resolvidos passo a passo. As fórmulas centrais estão documentadas na{' '}
                  <Link href={`/${locale}/editorial/`} className="text-emerald-600 font-semibold hover:underline">
                    página de Metodologia e Fórmulas
                  </Link>
                  .
                </>
              ) : (
                <>
                  Every calculator displays its mathematical formula and input definitions on the page, and the calculation engines are checked against step-by-step hand-calculated examples via automated unit tests. Core equations are documented on the{' '}
                  <Link href={`/${locale}/editorial/`} className="text-emerald-600 font-semibold hover:underline">
                    Methodology &amp; Formula Reference page
                  </Link>
                  .
                </>
              )}
            </li>
            <li>
              <strong>{isZh ? '算例假设与真实出处的严格区分：' : isEs ? 'Separación entre ejemplos hipotéticos y fuentes citadas: ' : isPt ? 'Separação entre exemplos hipotéticos e fontes citadas: ' : 'Hypothetical examples vs. cited primary sources: '}</strong>
              {isZh
                ? '页面与指南中的教学算例、默认值及参考区间均明确标注为“假设示例”，用于演示数学关系；凡涉及美国税法条款（如 IRC §1031、§1250、§1411）、联邦贷款机构规则（如 Freddie Mac Optigo、HUD 223(f)、SBA 504）或具体市场统计数字，均直接附上原始官方文档或公开研究报告的精确链接。'
                : isEs
                ? 'Los ejemplos numéricos y rangos ilustrativos se etiquetan explícitamente como supuestos hipotéticos para fines educativos. Cuando las guías citan reglas fiscales (como IRC §1031, §1250 o §1411), parámetros de programas federales (como Freddie Mac Optigo, HUD 223(f) o SBA 504) o estadísticas publicadas, se enlaza directamente al documento oficial o informe original.'
                : isPt
                ? 'Os exemplos numéricos e faixas ilustrativas são identificados explicitamente como premissas hipotéticas para fins educativos. Quando os guias citam regras fiscais (como IRC §1031, §1250 ou §1411), parâmetros de programas federais (como Freddie Mac Optigo, HUD 223(f) ou SBA 504) ou estatísticas publicadas, há link direto para o documento oficial ou relatório original.'
                : 'Worked-example inputs and modeling ranges are explicitly labeled as hypothetical examples for learning the math. Where guides cite U.S. tax rules (such as IRC §1031, §1250, or §1411), federal lending terms (such as Freddie Mac Optigo, HUD 223(f), or SBA 504), or published market figures, they link directly to the primary source document.'}
            </li>
            <li>
              <strong>{isZh ? '典型区间非放贷承诺：' : isEs ? 'Rangos típicos, no garantías: ' : isPt ? 'Faixas típicas, não garantias: ' : 'Typical benchmarks, not guarantees: '}</strong>
              {isZh
                ? '文中提到的银行常见阈值（如 1.25x DSCR 或 85% 收支平衡比率）均标注为行业常见参考线，实际批贷条件以具体放贷机构条款书为准。'
                : isEs
                ? 'Los umbrales habituales (como 1.25x de DSCR u 85% de BER) se presentan como referencias orientativas de mercado y no como compromisos de financiamiento.'
                : isPt
                ? 'Os limites habituais (como 1,25x de DSCR ou 85% de BER) são apresentados como referências orientativas de mercado e não como garantias de crédito.'
                : 'Common underwriting benchmarks (such as 1.25x DSCR or 85% Break-Even Ratio) are labeled as typical screening guidelines rather than universal rules or lending commitments.'}
            </li>
          </ul>
        </section>

        {/* Section 4: Scope & Disclaimer */}
        <section className="bg-amber-50/80 border border-amber-200 rounded-2xl p-6 md:p-8 space-y-3">
          <h2 className="text-lg font-bold text-amber-950 flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-600" />
            {isZh ? '适用范围与免责声明' : isEs ? 'Alcance del Sitio y Aviso Legal' : isPt ? 'Escopo do Site e Aviso Legal' : 'Scope, Limitations & Disclaimer'}
          </h2>
          <p className="text-amber-900 text-xs sm:text-sm leading-relaxed">
            {isZh
              ? '除独立的 5 年期 IRR 计算器、“买房 vs 租房”多期持有对比与贷款摊销气球贷明细外，本站其余核心计算器主要聚焦单年度稳态与增值改造筛选指标（Cap Rate、NOI、Cash-on-Cash、DSCR、Debt Yield、Yield on Cost 与 BER），定位为轻量级承销初筛而非多层次机构级复杂 DCF 建模软件。本站纯属独立计算工具，不是房地产经纪公司、放贷机构、税务师或投资顾问；页面任何测算结果均不构成税务、法律或投资建议。'
              : isEs
              ? 'Además de la calculadora independiente de TIR (IRR a 5 años), la comparativa plurianual de compra frente a arrendamiento y las tablas de amortización, el resto de nuestras herramientas se centran en métricas estabilizadas de primer año y Yield on Cost (Cap Rate, NOI, flujo de caja sobre efectivo, DSCR, Debt Yield y BER) como filtro preliminar en lugar de software institucional DCF complejo. Este sitio no es una correduría, prestamista ni firma de asesoría fiscal, legal o de inversión.'
              : isPt
              ? 'Além da calculadora independente de TIR (IRR em 5 anos), da comparação plurianual entre comprar e alugar e das tabelas de amortização, nossas demais ferramentas concentram-se em métricas estabilizadas de primeiro ano e Yield on Cost (Cap Rate, NOI, retorno sobre caixa, DSCR, Debt Yield e BER) para triagem preliminar, e não como software institucional complexo de fluxo de caixa descontado. Este site não é corretora, instituição financeira nem consultoria tributária, jurídica ou de investimentos.'
              : 'Alongside our standalone 5-Year IRR Calculator, multi-year Buy-vs-Lease comparisons, and amortization/balloon schedules, our remaining calculators focus on stabilized Year-1 and value-add Yield-on-Cost screening metrics (Cap Rate, NOI, Cash-on-Cash, DSCR, Debt Yield, and Break-Even Ratio) rather than complex multi-tranche institutional DCF software. This site is a calculation tool — not a brokerage, lender, CPA, or advisory service — and nothing here is tax, legal, or investment advice.'}
          </p>
        </section>

        {/* Section 5: Contact & Feedback */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">
              {isZh ? '欢迎指正与建议' : isEs ? 'Correcciones y Sugerencias' : isPt ? 'Correções e Sugestões' : 'Corrections & Suggestions'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              <EmailOffText
                text={
                  isZh
                    ? '如果您发现任何数字、公式、翻译或出处链接有误，欢迎发送邮件至 hello@crecalculators.com 或通过联系页面向我们反馈。'
                    : isEs
                    ? 'Si encuentra algún error en fórmulas, cifras o enlaces, puede escribir a hello@crecalculators.com o enviarnos sus comentarios en nuestra página de contacto.'
                    : isPt
                    ? 'Se encontrar qualquer inconsistência em fórmulas, números ou links, escreva para hello@crecalculators.com ou envie sua mensagem na página de contato.'
                    : 'If you spot an error in any formula, worked example, or source link, write to hello@crecalculators.com or submit corrections on the Contact page.'
                }
              />
            </p>
          </div>
          <Link
            href={`/${locale}/contact/`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 transition-colors shadow-xs"
          >
            <Mail className="w-4 h-4" />
            <span>{isZh ? '联系我们' : isEs ? 'Página de Contacto' : isPt ? 'Página de Contato' : 'Contact Page'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </section>
      </div>
    </div>
  );
}
