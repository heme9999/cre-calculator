import React from 'react';
import { Metadata } from 'next';
import { LOCALES, resolveLocale, Locale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { ShieldCheck, Lock } from 'lucide-react';
import { EmailOffText } from '@/components/common/SafeEmail';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

const PRIVACY_COPY: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    badge: string;
    h1: string;
    effectiveDate: string;
    commitmentTitle: string;
    commitmentDesc: string;
    sec1Title: string;
    sec1Desc: string;
    sec2Title: string;
    sec2Desc: string;
    sec3Title: string;
    sec3Desc: string;
    sec4Title: string;
    sec4Desc: string;
    extraSections: { id?: string; title: string; body: string }[];
  }
> = {
  en: {
    metaTitle: 'Privacy Policy | CRE Calculators',
    metaDescription:
      'Learn how CRE Calculators protects your privacy. All underwriting calculation inputs run 100% locally in your browser.',
    badge: 'Privacy Policy',
    h1: 'Privacy Policy',
    effectiveDate: 'Effective Date: December 2026',
    commitmentTitle: 'Core Commitment: 100% Client-Side Processing',
    commitmentDesc:
      'When you enter financial inputs into our calculators, all processing happens locally in your browser session. We do not upload or store your financial numbers on any server.',
    sec1Title: '1. Information Collection',
    sec1Desc:
      'We do not require account creation to use any tool. We use Google Analytics 4 (GA4) with IP anonymization and Google Consent Mode v2 (strictly respecting EEA, UK, and Swiss CMP consent choices) to measure aggregated traffic and page engagement without transmitting your calculator financial inputs. You can opt out anytime via our footer "Privacy & Cookie Settings" link or the Google Analytics Opt-out Browser Add-on (https://tools.google.com/dlpage/gaoptout).',
    sec2Title: '2. Cookies & Local Storage',
    sec2Desc:
      'We use local storage strictly to remember your preferences (such as selected language and deal analyzer history). You can clear this data anytime from your browser.',
    sec3Title: '3. Third-Party Infrastructure Services',
    sec3Desc:
      'Our website is hosted on Cloudflare network infrastructure. Cloudflare may process network-level request metrics for anti-DDoS protection and CDN acceleration.',
    sec4Title: '4. Advertising & Google AdSense Cookies',
    sec4Desc:
      'We partner with Google AdSense to serve advertisements when you visit our website. Google, as a third-party vendor, uses cookies (including the DoubleClick cookie) to serve ads based on your prior visits to our website or other websites on the internet. You may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or by visiting the Digital Advertising Alliance consumer choice portal at www.aboutads.info/choices.',
    extraSections: [
      {
        id: 'cookie-choices',
        title: '5. Interest-Based Advertising (IBA) & Consent Management (CMP)',
        body:
          'Third-party vendors, including Google, use cookies, web beacons, and similar identifiers to serve ads based on your prior visits to crecalculators.com or other websites. Google’s use of advertising cookies enables it and its partners to serve personalized or non-personalized ads to visitors. Visitors located in the European Economic Area (EEA), the United Kingdom, and Switzerland are presented with a Google-certified Consent Management Platform (CMP) banner upon arrival so you can grant, customize, or refuse consent before personalized advertising cookies are set. Specifically, cookies and storage on this site fall into three categories: (a) strictly necessary localStorage keys for your language and saved deal scenarios; (b) Cloudflare network security cookies used strictly for bot mitigation and CDN routing; and (c) Google AdSense advertising cookies used for ad delivery, frequency capping, aggregated reporting, and—where consented—interest-based personalization. You can review or withdraw your consent at any time using the "Privacy & Cookie Settings" link in our site footer, adjust browser-level cookie blocking in Chrome, Safari, Edge, or Firefox, visit https://adssettings.google.com or https://www.aboutads.info/choices, or read Google’s partner disclosures at https://policies.google.com/technologies/partner-sites.',
      },
      {
        title: '6. EEA, UK & Swiss Data Subject Rights (GDPR)',
        body:
          'Under the General Data Protection Regulation (GDPR) and UK GDPR, visitors in the EEA, UK, and Switzerland have the right to request access to, rectification of, erasure of, or restriction of processing concerning personal data, as well as the right to data portability and the right to object to processing. Because our financial calculators run 100% locally in your browser, we do not store your property underwriting inputs on our servers. Our legal basis for essential security and CDN delivery is legitimate interest, while advertising cookies rely strictly on your opt-in consent collected via our CMP.',
      },
      {
        title: '7. U.S. State Privacy Rights (CCPA / CPRA)',
        body:
          'Residents of California and other applicable U.S. states have the right under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA) to know what categories of personal information are collected, request deletion of personal information, and opt out of the "sale" or "sharing" of personal information for cross-context behavioral advertising. We do not sell user lists or financial inputs. To opt out of third-party ad-tech cookie sharing, use the "Privacy & Cookie Settings" button in our footer or enable Global Privacy Control (GPC) in your browser.',
      },
      {
        title: '8. Data Retention & Children’s Privacy',
        body:
          'Browser localStorage entries (such as saved calculator scenarios or language preferences) remain exclusively on your own device until you clear your browser data. Voluntary emails sent to our support inbox are retained only as long as necessary to resolve your inquiry and maintain audit records, typically no longer than 24 months. crecalculators.com is a professional commercial real estate modeling resource intended for adults (18+) and is not directed to children under 13 (or under 16 in the EEA); we do not knowingly collect personal information from minors.',
      },
      {
        title: '9. Privacy Inquiries, Policy Updates & Data Controller Contact',
        body:
          'If you have questions about this Privacy Policy, third-party advertising cookie disclosures, or wish to exercise your statutory privacy rights under GDPR, UK GDPR, or CCPA/CPRA, please contact independent site operator Peter directly by email at hello@crecalculators.com or via our /en/contact/ page. Please include your browser type and request details so we can assist promptly. We respond to verified privacy requests within 30 calendar days, and any material updates to this policy will be reflected on this page with an updated effective date.',
      },
    ],
  },
  zh: {
    metaTitle: '隐私政策 | CRE Calculators',
    metaDescription:
      'CRE Calculators 尊重并保护所有用户的隐私。我们的计算器纯客户端运行，不收集或保存你的任何物业财务测算数据。',
    badge: '隐私声明',
    h1: '隐私政策',
    effectiveDate: '生效日期：2026年12月',
    commitmentTitle: '核心隐私承诺：所有测算数据均保存在本地',
    commitmentDesc:
      '当你在 Cap Rate、NOI、DSCR 或 Deal Analyzer 工具中输入房屋价格、租金、贷款额等物业数据时，所有计算仅在你的浏览器中处理。我们不会将其发送、上传或存储至任何云端服务器。',
    sec1Title: '1. 信息收集',
    sec1Desc:
      '我们不强制要求注册账号即可使用全站所有工具。本站使用启用了 IP 匿名化与 Google Consent Mode v2 的 Google Analytics 4（GA4）统计匿名汇总访问量与页面浏览体验（严格遵守欧洲经济区、英国与瑞士访客在 CMP 中的授权选择），绝不上传任何计算器财务测算输入。您可随时通过页脚「隐私与 Cookie 设置」或 Google Analytics 停用插件（https://tools.google.com/dlpage/gaoptout）退出统计。',
    sec2Title: '2. Cookie 与本地存储',
    sec2Desc:
      '我们使用 Cookie 或 LocalStorage 仅用于保存你的偏好设置（如当前选中的语言版本、测试历史记录）。你可以随时清除浏览器的缓存与 LocalStorage 记录。',
    sec3Title: '3. 第三方基础设施服务',
    sec3Desc:
      '本站托管于 Cloudflare 边缘节点网络。Cloudflare 可能会收集标准的网络层访问日志（如 IP 地址、浏览器请求头），以抵御 DDoS 攻击并提供 CDN 加速。',
    sec4Title: '4. 广告服务与 Google AdSense Cookie 政策',
    sec4Desc:
      '我们与 Google AdSense 合作展示广告。Google 作为第三方供应商，使用 Cookie（包括 DoubleClick Cookie）根据您之前对本网站或互联网其他网站的访问记录向您投递广告。您可以随时访问 Google 广告设置中心（https://adssettings.google.com）或访问数字广告联盟退出页面 www.aboutads.info/choices 选择停用个性化广告。',
    extraSections: [
      {
        id: 'cookie-choices',
        title: '5. 基于兴趣的个性化广告（IBA）与同意管理平台（CMP）',
        body:
          '包括 Google 在内的第三方供应商会使用 Cookie、网络信标及类似标识符，根据您此前访问 crecalculators.com 或其他网站的记录向您展示广告。对于来自欧洲经济区（EEA）、英国与瑞士的访客，本站通过经 Google 认证的同意管理平台（CMP）弹窗征求您的明确同意；在您授予同意前，不会启用个性化广告跟踪 Cookie。您可随时点击页脚的「隐私与 Cookie 设置」撤回或修改偏好，也可访问 https://adssettings.google.com、https://www.aboutads.info/choices 或查阅 https://policies.google.com/technologies/partner-sites。',
      },
      {
        title: '6. 欧盟、英国与瑞士访客权利（GDPR）',
        body:
          '根据《通用数据保护条例》（GDPR / UK GDPR），相关地区用户享有访问、更正、删除、限制处理、数据可携及反对处理的权利。由于本站所有地产财务计算均 100% 在您的浏览器本地执行，我们的服务器不存储您的物业测算参数。基础网络安全防护基于合法利益原则，广告类 Cookie 则严格以您在 CMP 中的授权同意为法律基础。',
      },
      {
        title: '7. 美国各州隐私权利（CCPA / CPRA）',
        body:
          '加利福尼亚州及其他适用州居民依据 CCPA/CPRA 享有知情权、删除权，以及拒绝为跨情境行为广告目的“出售”或“共享”个人信息的权利。本站绝不出售任何用户名单或财务测算数据；如需退出第三方广告 Cookie 共享，请使用页脚「隐私与 Cookie 设置」或在浏览器中开启全局隐私控制（GPC）。',
      },
      {
        title: '8. 数据保留期限与未成年人保护',
        body:
          '保存在浏览器 localStorage 中的偏好设置与本地测算记录仅留存于您的个人设备，直至您手动清除浏览器缓存。您主动发送至联系邮箱的反馈邮件仅在解决咨询所需期限内保留（通常不超过 24 个月）。本站面向年满 18 周岁的商业地产从业者与投资者，不面向 13 周岁（或欧洲经济区 16 周岁）以下未成年人提供服务，亦不会故意收集未成年人信息。',
      },
      {
        title: '9. 隐私事务联系方式',
        body:
          '如您对本隐私政策、Cookie 使用或个人数据权利有任何疑问，请直接发送邮件至独立维护者 Peter 的核验邮箱 hello@crecalculators.com，或通过 /zh/contact/ 页面提交。我们将在收到核实请求后的 30 个自然日内予以答复。',
      },
    ],
  },
  es: {
    metaTitle: 'Política de Privacidad | CRE Calculators',
    metaDescription:
      'Conozca cómo CRE Calculators protege su privacidad. Todos los datos financieros ingresados se procesan 100% localmente en su navegador.',
    badge: 'Política de Privacidad',
    h1: 'Política de Privacidad',
    effectiveDate: 'Fecha de entrada en vigor: Diciembre de 2026',
    commitmentTitle: 'Compromiso Principal: Procesamiento 100% Local en su Navegador',
    commitmentDesc:
      'Cuando ingresa datos financieros (precio de compra, rentas, gastos o préstamos) en nuestras calculadoras o en el Deal Analyzer, todo el cálculo se ejecuta exclusivamente en su navegador. No transmitimos, subimos ni almacenamos sus cifras financieras en ningún servidor.',
    sec1Title: '1. Recopilación de Información',
    sec1Desc:
      'No exigimos el registro de cuentas ni datos personales para utilizar nuestras herramientas. Utilizamos Google Analytics 4 (GA4) con anonimización de IP y Google Consent Mode v2 (respetando estrictamente las elecciones de consentimiento CMP en el EEE, Reino Unido y Suiza) para medir el tráfico agregado sin transmitir sus cifras financieras ingresadas. Puede inhabilitarlo en cualquier momento desde "Preferencias de Privacidad y Cookies" en el pie de página o mediante https://tools.google.com/dlpage/gaoptout.',
    sec2Title: '2. Cookies y Almacenamiento Local',
    sec2Desc:
      'Utilizamos el almacenamiento local del navegador (LocalStorage) únicamente para recordar sus preferencias de idioma y los escenarios que decida guardar voluntariamente en su dispositivo. Puede borrar estos datos en cualquier momento desde la configuración de su navegador.',
    sec3Title: '3. Servicios de Infraestructura de Terceros',
    sec3Desc:
      'Nuestro sitio web está alojado en la infraestructura de red de Cloudflare. Cloudflare puede procesar registros técnicos de red estándar para protección contra ataques DDoS y aceleración mediante CDN.',
    sec4Title: '4. Publicidad y Cookies de Google AdSense',
    sec4Desc:
      'Nos asociamos con Google AdSense para publicar anuncios cuando visita nuestro sitio web. Google, como proveedor externo, utiliza cookies (incluida la cookie de DoubleClick) para publicar anuncios basados en sus visitas previas a este u otros sitios web de Internet. Puede inhabilitar la publicidad personalizada accediendo a la Configuración de anuncios de Google (https://adssettings.google.com) o visitando el portal de la Digital Advertising Alliance en www.aboutads.info/choices.',
    extraSections: [
      {
        id: 'cookie-choices',
        title: '5. Publicidad Basada en Intereses (IBA) y Gestión de Consentimiento (CMP)',
        body:
          'Proveedores externos, incluido Google, utilizan cookies y balizas web para mostrar anuncios según sus visitas anteriores a crecalculators.com u otros sitios. Para visitantes del Espacio Económico Europeo (EEE), Reino Unido y Suiza, mostramos un banner de Plataforma de Gestión de Consentimiento (CMP) certificada por Google antes de activar cookies publicitarias personalizadas. Puede revisar o revocar su consentimiento en cualquier momento desde el enlace "Preferencias de Privacidad y Cookies" en el pie de página, en https://adssettings.google.com, en https://www.aboutads.info/choices o consultar https://policies.google.com/technologies/partner-sites.',
      },
      {
        title: '6. Derechos de los Usuarios en el EEE, Reino Unido y Suiza (RGPD / GDPR)',
        body:
          'Conforme al RGPD, los usuarios del EEE, Reino Unido y Suiza tienen derecho a solicitar acceso, rectificación, supresión o limitación del tratamiento, así como portabilidad y oposición. Dado que nuestras calculadoras se ejecutan al 100% en su navegador, no almacenamos sus cifras inmobiliarias en servidores. La seguridad CDN se basa en interés legítimo y las cookies publicitarias dependen estrictamente de su consentimiento mediante la CMP.',
      },
      {
        title: '7. Derechos de Privacidad Estatales en EE. UU. (CCPA / CPRA)',
        body:
          'Los residentes de California y otros estados aplicables tienen derecho bajo CCPA/CPRA a conocer qué categorías de datos se recopilan, solicitar su eliminación y oponerse a la venta o intercambio para publicidad conductual entre contextos. No vendemos listas de usuarios ni datos financieros; puede gestionar sus preferencias en el pie de página o mediante Global Privacy Control (GPC).',
      },
      {
        title: '8. Conservación de Datos y Privacidad de Menores',
        body:
          'Las entradas de localStorage permanecen únicamente en su dispositivo hasta que borre los datos del navegador. Los correos enviados voluntariamente a soporte se conservan solo el tiempo necesario para atender su consulta (habitualmente no más de 24 meses). crecalculators.com está dirigido a adultos (18+) y no a menores de 13 años (o menores de 16 en el EEE).',
      },
      {
        title: '9. Contacto sobre Privacidad',
        body:
          'Si tiene consultas sobre esta Política de Privacidad o desea ejercer sus derechos, escriba directamente al operador independiente Peter a hello@crecalculators.com o mediante /es/contact/. Respondemos a solicitudes verificadas dentro de los 30 días naturales.',
      },
    ],
  },
  pt: {
    metaTitle: 'Política de Privacidade | CRE Calculators',
    metaDescription:
      'Saiba como o CRE Calculators protege sua privacidade. Todos os dados financeiros inseridos são processados 100% localmente no seu navegador.',
    badge: 'Política de Privacidade',
    h1: 'Política de Privacidade',
    effectiveDate: 'Data de vigência: Dezembro de 2026',
    commitmentTitle: 'Compromisso Principal: Processamento 100% Local no Navegador',
    commitmentDesc:
      'Quando você insere dados financeiros (preço de compra, aluguéis, despesas ou financiamentos) em nossas calculadoras ou no Deal Analyzer, todo o processamento ocorre exclusivamente na sessão do seu navegador. Não enviamos, carregamos nem armazenamos seus números financeiros em nenhum servidor.',
    sec1Title: '1. Coleta de Informações',
    sec1Desc:
      'Não exigimos criação de conta nem dados pessoais para utilizar qualquer ferramenta. Utilizamos o Google Analytics 4 (GA4) com anonimização de IP e Google Consent Mode v2 (respeitando rigorosamente as escolhas de consentimento CMP no EEE, Reino Unido e Suíça) para medir o tráfego agregado sem transmitir nenhum valor financeiro inserido nas calculadoras. Você pode desativar a qualquer momento em "Preferências de Privacidade e Cookies" no rodapé ou via https://tools.google.com/dlpage/gaoptout.',
    sec2Title: '2. Cookies e Armazenamento Local',
    sec2Desc:
      'Utilizamos o armazenamento local do navegador (LocalStorage) estritamente para lembrar suas preferências de idioma e os cenários que você optar por salvar no próprio dispositivo. Você pode limpar esses dados a qualquer momento no seu navegador.',
    sec3Title: '3. Serviços de Infraestrutura de Terceiros',
    sec3Desc:
      'Nosso site é hospedado na infraestrutura de rede da Cloudflare. A Cloudflare pode processar métricas técnicas de requisição em nível de rede para proteção contra ataques DDoS e aceleração via CDN.',
    sec4Title: '4. Publicidade e Cookies do Google AdSense',
    sec4Desc:
      'Utilizamos o Google AdSense para exibir anúncios quando você visita nosso site. O Google, como fornecedor terceiro, utiliza cookies (incluindo o cookie DoubleClick) para veicular anúncios com base em visitas anteriores a este ou a outros sites na internet. Você pode optar por desativar a publicidade personalizada visitando as Configurações de Anúncios do Google (https://adssettings.google.com) ou através do portal da Digital Advertising Alliance em www.aboutads.info/choices.',
    extraSections: [
      {
        id: 'cookie-choices',
        title: '5. Publicidade Baseada em Interesses (IBA) e Gestão de Consentimento (CMP)',
        body:
          'Fornecedores terceiros, incluindo o Google, utilizam cookies e identificadores semelhantes para veicular anúncios com base em visitas anteriores ao crecalculators.com ou a outros sites. Para visitantes do Espaço Econômico Europeu (EEE), Reino Unido e Suíça, exibimos um banner de Plataforma de Gestão de Consentimento (CMP) certificada pelo Google antes de definir cookies de publicidade personalizada. Você pode revisar ou revogar seu consentimento a qualquer momento pelo link "Preferências de Privacidade e Cookies" no rodapé, em https://adssettings.google.com, em https://www.aboutads.info/choices ou consultar https://policies.google.com/technologies/partner-sites.',
      },
      {
        title: '6. Direitos dos Titulares no EEE, Reino Unido e Suíça (GDPR)',
        body:
          'Nos termos do GDPR e UK GDPR, visitantes dessas regiões têm direito de acesso, retificação, exclusão, restrição, portabilidade e oposição ao tratamento. Como nossas calculadoras executam 100% localmente no navegador, não armazenamos seus dados imobiliários em servidores. A proteção de rede baseia-se em interesse legítimo, enquanto os cookies publicitários dependem exclusivamente do seu consentimento opt-in via CMP.',
      },
      {
        title: '7. Direitos de Privacidade nos EUA (CCPA / CPRA)',
        body:
          'Residentes da Califórnia e outros estados aplicáveis têm direito, sob a CCPA/CPRA, de saber quais categorias de dados são coletadas, solicitar exclusão e optar por não compartilhar dados para publicidade comportamental. Não vendemos listas de usuários nem dados financeiros; utilize o link no rodapé ou o sinal Global Privacy Control (GPC) do seu navegador.',
      },
      {
        title: '8. Retenção de Dados e Privacidade de Menores',
        body:
          'Os registros de localStorage permanecem exclusivamente no seu dispositivo até você limpar os dados do navegador. E-mails enviados voluntariamente ao suporte são mantidos apenas pelo prazo necessário para resolver sua solicitação (normalmente até 24 meses). O crecalculators.com destina-se a adultos (18+) e não é voltado a menores de 13 anos (ou menores de 16 no EEE).',
      },
      {
        title: '9. Contato sobre Privacidade',
        body:
          'Para dúvidas sobre esta Política de Privacidade ou exercício de direitos, entre em contato diretamente com o operador independente Peter pelo e-mail hello@crecalculators.com ou pela página /pt/contact/. Respondemos a solicitações verificadas em até 30 dias corridos.',
      },
    ],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = PRIVACY_COPY[locale] || PRIVACY_COPY.en;

  return buildSeoMetadata({
    path: 'privacy',
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function PrivacyPage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = resolveLocale(resolvedParams.locale);
  const copy = PRIVACY_COPY[locale] || PRIVACY_COPY.en;

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>{copy.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {copy.h1}
        </h1>
        <p className="text-xs text-slate-500">
          {copy.effectiveDate}
        </p>
      </header>

      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex items-start gap-4">
        <Lock className="w-6 h-6 text-emerald-600 shrink-0 mt-1" />
        <div className="space-y-1">
          <h3 className="text-base font-bold text-emerald-950">
            {copy.commitmentTitle}
          </h3>
          <p className="text-xs text-emerald-800 leading-relaxed">
            {copy.commitmentDesc}
          </p>
        </div>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm leading-relaxed space-y-6">
        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">{copy.sec1Title}</h2>
          <p className="text-slate-600">{copy.sec1Desc}</p>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">{copy.sec2Title}</h2>
          <p className="text-slate-600">{copy.sec2Desc}</p>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">{copy.sec3Title}</h2>
          <p className="text-slate-600">{copy.sec3Desc}</p>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">{copy.sec4Title}</h2>
          <p className="text-slate-600">{copy.sec4Desc}</p>
        </section>

        {copy.extraSections.map((sec) => (
          <section
            key={sec.title}
            id={sec.id}
            className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3"
          >
            <h2 className="text-base font-bold text-slate-900">{sec.title}</h2>
            <p className="text-slate-600"><EmailOffText text={sec.body} /></p>
          </section>
        ))}
      </div>
    </div>
  );
}
