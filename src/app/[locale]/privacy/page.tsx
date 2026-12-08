import React from 'react';
import { Metadata } from 'next';
import { LOCALES, resolveLocale, Locale } from '@/lib/constants';
import { buildSeoMetadata } from '@/lib/seo';
import { ShieldCheck, Lock } from 'lucide-react';
import { EmailOffText } from '@/components/common/SafeEmail';
import { parseInline } from '@/components/common/MarkdownContent';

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
      'We do not require account creation to use any tool. We use Google Analytics 4 (GA4) with IP anonymization and Google Consent Mode v2 (strictly respecting EEA, UK, and Swiss CMP consent choices) to measure aggregated traffic and page engagement without transmitting your calculator financial inputs. You can opt out anytime via our footer "Cookie Settings" link or the [Google Analytics Opt-out Browser Add-on](https://tools.google.com/dlpage/gaoptout).',
    sec2Title: '2. Cookies & Local Storage',
    sec2Desc:
      'We use browser local storage strictly to remember your preferences (such as selected language and saved Deal Analyzer scenarios). You can clear this data anytime from your browser settings.',
    sec3Title: '3. Third-Party Infrastructure Services',
    sec3Desc:
      'Our website is hosted on Cloudflare network infrastructure. Cloudflare may process network-level request metrics for anti-DDoS protection and CDN acceleration.',
    sec4Title: '4. Advertising & Google AdSense Cookies',
    sec4Desc:
      'We use **Google AdSense** to display advertisements on crecalculators.com. Third-party vendors, including Google, use cookies (including the DoubleClick cookie) to serve ads based on a user’s prior visits to this website or other websites on the internet. Google’s use of advertising cookies enables it and its partners to serve personalized ads to you based on your visits to crecalculators.com and/or other sites on the internet. You may opt out of personalized advertising at any time by visiting [Google Ads Settings](https://adssettings.google.com), and you may opt out of a third-party vendor’s use of cookies for personalized advertising by visiting [www.aboutads.info/choices](https://www.aboutads.info/choices/).',
    extraSections: [
      {
        id: 'cookie-choices',
        title: '5. Interest-Based Advertising (IBA) & Consent Management (CMP)',
        body:
          'Third-party vendors, including Google, use cookies, web beacons, and similar identifiers to serve ads based on your prior visits to crecalculators.com or other websites. Google’s use of advertising cookies enables it and its partners to serve personalized or non-personalized ads to visitors. Visitors located in the European Economic Area (EEA), the United Kingdom, and Switzerland are presented with a Google-certified Consent Management Platform (CMP) banner upon arrival so you can grant, customize, or refuse consent before personalized advertising cookies are set. Specifically, cookies and storage on this site fall into three categories: (a) strictly necessary localStorage keys for your language and saved deal scenarios; (b) Cloudflare network security cookies used strictly for bot mitigation and CDN routing; and (c) Google Analytics and Google AdSense cookies used for aggregated traffic measurement, ad delivery, frequency capping, reporting, and—where consented—interest-based personalization. You can review or withdraw your consent at any time using the **"Cookie Settings"** link in our site footer, adjust browser-level cookie blocking in Chrome, Safari, Edge, or Firefox, visit [Google Ads Settings](https://adssettings.google.com) or [www.aboutads.info/choices](https://www.aboutads.info/choices/), or read [How Google uses information from sites or apps that use our services](https://policies.google.com/technologies/partner-sites).',
      },
      {
        title: '6. EEA, UK & Swiss Data Subject Rights (GDPR)',
        body:
          'Under the General Data Protection Regulation (GDPR) and UK GDPR, visitors in the EEA, UK, and Switzerland have the right to request access to, rectification of, erasure of, or restriction of processing concerning personal data, as well as the right to data portability and the right to object to processing. Because our financial calculators run 100% locally in your browser, your property underwriting inputs are never uploaded to or stored on our servers. Our legal basis for essential security and CDN delivery is legitimate interest, while analytics and advertising cookies rely strictly on your opt-in consent collected via our CMP.',
      },
      {
        title: '7. U.S. State Privacy Rights (CCPA / CPRA)',
        body:
          'Residents of California and other applicable U.S. states have the right under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA) to know what categories of personal information are collected, request deletion of personal information, and opt out of the "sale" or "sharing" of personal information for cross-context behavioral advertising. We do not sell user lists or financial inputs. To opt out of third-party ad-tech cookie sharing, use the **"Cookie Settings"** link in our footer, manage preferences at [Google Ads Settings](https://adssettings.google.com) or [www.aboutads.info/choices](https://www.aboutads.info/choices/), or enable Global Privacy Control (GPC) in your browser.',
      },
      {
        title: '8. Data Retention & Children’s Privacy',
        body:
          'Browser localStorage entries (such as saved calculator scenarios or language preferences) remain exclusively on your own device until you clear your browser data. Voluntary emails sent to our support inbox are retained only as long as necessary to resolve your inquiry and maintain audit records, typically no longer than 24 months. crecalculators.com is a professional commercial real estate modeling resource intended for adults (18+) and is not directed to children under 13 (or under 16 in the EEA); we do not knowingly collect personal information from minors.',
      },
      {
        title: '9. Privacy Inquiries, Policy Updates & Data Controller Contact',
        body:
          'If you have questions about this Privacy Policy, third-party advertising cookie disclosures, or wish to exercise your statutory privacy rights under GDPR, UK GDPR, or CCPA/CPRA, please contact independent site operator Peter directly by email at hello@crecalculators.com or via our [Contact page](/en/contact/). Please include your browser type and request details so we can assist promptly. We respond to verified privacy requests within 30 calendar days, and any material updates to this policy will be reflected on this page with an updated effective date.',
      },
    ],
  },
  zh: {
    metaTitle: '隐私政策 | CRE Calculators',
    metaDescription:
      '了解 CRE Calculators 如何保护您的隐私：所有财务计算器 100% 在浏览器本地运行，不上传测算输入，并透明披露站点分析与 Google AdSense 广告 Cookie 政策。',
    badge: '隐私声明',
    h1: '隐私政策',
    effectiveDate: '生效日期：2026 年 12 月',
    commitmentTitle: '核心隐私承诺：100% 浏览器本地计算',
    commitmentDesc:
      '当您在 Cap Rate、NOI、DSCR 或 Deal Analyzer 等计算器中输入房价、租金、运营费用或贷款参数时，全部数学计算仅在您的浏览器本地执行，您的财务测算数据绝不会上传或存储至我们的服务器。同时，本页完整披露站点运行所涉及的基础设施日志、匿名统计及 Google AdSense 广告 Cookie 政策。',
    sec1Title: '1. 信息收集与匿名统计',
    sec1Desc:
      '使用全站任意计算器均无需注册账号或填写个人联系方式。本站使用启用了 IP 匿名化与 Google Consent Mode v2 的 Google Analytics 4（GA4）统计匿名汇总访问量与页面浏览体验（严格遵守欧洲经济区、英国与瑞士访客在同意管理平台 CMP 中的授权选择），绝不上传任何计算器财务测算输入。您可随时通过页脚 **「Cookie 设置」** 入口或 [Google Analytics 停用浏览器插件](https://tools.google.com/dlpage/gaoptout) 退出统计。',
    sec2Title: '2. 本地存储与必要偏好',
    sec2Desc:
      '我们使用浏览器 LocalStorage 保存您的本地偏好设置（例如语言切换状态以及您主动在本地保存的 Deal Analyzer 测算案例）。这些数据仅保存在您本机，您可随时通过浏览器设置清除。',
    sec3Title: '3. 第三方基础设施服务',
    sec3Desc:
      '本站托管于 Cloudflare 边缘节点网络。Cloudflare 可能会处理标准网络层访问元数据（如 IP 地址与请求头），用于抵御 DDoS 攻击、防范恶意爬虫并提供 CDN 加速。',
    sec4Title: '4. 广告展示与 Google AdSense Cookie 披露',
    sec4Desc:
      '本站使用 **Google AdSense** 展示广告。包括 Google 在内的第三方供应商会使用 Cookie（含 DoubleClick Cookie），根据您此前访问本网站（crecalculators.com）或互联网上其他网站的记录向您投放广告。Google 使用广告 Cookie 以便 Google 及其合作伙伴能够根据您对本站和/或其他网站的访问记录，向您展示个性化广告。您可随时访问 [Google 广告设置（Google Ads Settings）](https://adssettings.google.com) 退订 Google 个性化广告，亦可访问第三方退订入口 [www.aboutads.info/choices](https://www.aboutads.info/choices/) 退订其他第三方供应商的个性化广告 Cookie。',
    extraSections: [
      {
        id: 'cookie-choices',
        title: '5. 基于兴趣的个性化广告（IBA）与同意管理平台（CMP）',
        body:
          '包括 Google 在内的第三方供应商会使用 Cookie、网络信标及类似标识符，根据您此前访问 crecalculators.com 或其他网站的记录向您展示广告；Google 通过广告 Cookie 与其合作伙伴协同提供个性化或非个性化广告。对于来自欧洲经济区（EEA）、英国与瑞士的访客，本站通过经 Google 认证的同意管理平台（CMP）弹窗征求您的明确同意；在您授予同意前，不会启用个性化广告或统计类 Cookie。本站使用的 Cookie 与本地存储分为三类：（1）严格必要的本地存储（语言偏好与本地保存案例）；（2）Cloudflare 网络安全与 CDN 路由 Cookie；（3）Google Analytics 匿名统计与 Google AdSense 广告投放、频控及（经授权后的）个性化广告 Cookie。您可随时点击页脚 **「Cookie 设置」** 入口修改或撤回授权，也可通过 [Google 广告设置](https://adssettings.google.com)、[www.aboutads.info/choices](https://www.aboutads.info/choices/) 管理退订，或查阅 [Google 合作伙伴网站隐私说明](https://policies.google.com/technologies/partner-sites)。',
      },
      {
        title: '6. 欧洲经济区、英国与瑞士访客权利（GDPR）',
        body:
          '根据《通用数据保护条例》（GDPR / UK GDPR），欧洲经济区、英国及瑞士访客享有访问、更正、删除、限制处理、数据可携及反对处理的法定权利。由于本站全部商业地产财务计算均 100% 在您的浏览器本地执行，我们的服务器不存储您的任何财务测算输入。基础网络安全防护基于合法利益原则，而分析与广告类 Cookie 则严格以您在 CMP 中的主动同意作为法律基础。',
      },
      {
        title: '7. 美国加州及各州隐私权利（CCPA / CPRA）',
        body:
          '加利福尼亚州及其他适用美国州的居民依据 CCPA / CPRA 享有知情权、删除权，以及拒绝为跨情境行为广告目的“出售”或“共享”个人信息的权利。本站绝不出售用户名单或财务测算输入；如需退出第三方广告技术 Cookie 共享，请点击页脚 **「Cookie 设置」** 入口，或通过 [Google 广告设置](https://adssettings.google.com)、[www.aboutads.info/choices](https://www.aboutads.info/choices/) 及浏览器的全局隐私控制（GPC）信号行使退订权。',
      },
      {
        title: '8. 数据保留期限与未成年人保护',
        body:
          '保存在浏览器 localStorage 中的偏好设置与本地测算记录仅留存于您的个人设备，直至您手动清除浏览器缓存。您主动发送至联系邮箱的反馈邮件仅在解决咨询与保留必要记录期间留存（通常不超过 24 个月）。本站面向年满 18 周岁的商业地产从业者与投资者，不面向 13 周岁（或欧洲经济区 16 周岁）以下未成年人提供服务，亦不会故意收集未成年人个人信息。',
      },
      {
        title: '9. 隐私事务联系方式与政策更新',
        body:
          '如您对本隐私政策、Google AdSense 广告 Cookie 披露或行使 GDPR / CCPA 隐私权利有任何疑问，请直接发送邮件至独立维护者 Peter 的邮箱 hello@crecalculators.com，或通过本站 [联系与反馈页面](/zh/contact/) 提交。我们将在收到核实请求后的 30 个自然日内答复，任何重大政策修订均会在本页同步更新生效日期。',
      },
    ],
  },
  es: {
    metaTitle: 'Política de Privacidad | CRE Calculators',
    metaDescription:
      'Conozca cómo CRE Calculators protege su privacidad: los cálculos financieros se ejecutan 100% localmente y detallamos nuestras políticas de cookies y Google AdSense.',
    badge: 'Política de Privacidad',
    h1: 'Política de Privacidad',
    effectiveDate: 'Fecha de entrada en vigor: Diciembre de 2026',
    commitmentTitle: 'Compromiso Principal: Procesamiento 100% Local en su Navegador',
    commitmentDesc:
      'Cuando ingresa datos financieros (precio de compra, rentas, gastos o préstamos) en nuestras calculadoras o en el Deal Analyzer, todo el cálculo se ejecuta exclusivamente en su navegador y nunca se sube a nuestros servidores.',
    sec1Title: '1. Recopilación de Información',
    sec1Desc:
      'No exigimos el registro de cuentas ni datos personales para utilizar nuestras herramientas. Utilizamos Google Analytics 4 (GA4) con anonimización de IP y Google Consent Mode v2 (respetando las elecciones de consentimiento CMP en el EEE, Reino Unido y Suiza) para medir el tráfico agregado sin transmitir sus cifras financieras. Puede inhabilitarlo en cualquier momento desde **"Configuración de Cookies"** en el pie de página o mediante [el complemento de inhabilitación de Google Analytics](https://tools.google.com/dlpage/gaoptout).',
    sec2Title: '2. Cookies y Almacenamiento Local',
    sec2Desc:
      'Utilizamos el almacenamiento local del navegador (LocalStorage) únicamente para recordar sus preferencias de idioma y los escenarios que decida guardar voluntariamente en su dispositivo. Puede borrar estos datos en cualquier momento desde la configuración de su navegador.',
    sec3Title: '3. Servicios de Infraestructura de Terceros',
    sec3Desc:
      'Nuestro sitio web está alojado en la infraestructura de red de Cloudflare. Cloudflare puede procesar registros técnicos de red estándar para protección contra ataques DDoS y aceleración mediante CDN.',
    sec4Title: '4. Publicidad y Cookies de Google AdSense',
    sec4Desc:
      'Utilizamos **Google AdSense** para mostrar anuncios en crecalculators.com. Proveedores externos, incluido Google, utilizan cookies (incluida la cookie de DoubleClick) para publicar anuncios basados en sus visitas previas a este u otros sitios web. El uso de cookies publicitarias por parte de Google permite a Google y a sus socios mostrar anuncios personalizados según sus visitas a este sitio y/o a otros sitios de Internet. Puede inhabilitar la publicidad personalizada en [Configuración de anuncios de Google](https://adssettings.google.com) o mediante el portal de terceros [www.aboutads.info/choices](https://www.aboutads.info/choices/).',
    extraSections: [
      {
        id: 'cookie-choices',
        title: '5. Publicidad Basada en Intereses (IBA) y Gestión de Consentimiento (CMP)',
        body:
          'Proveedores externos, incluido Google, utilizan cookies y balizas web para mostrar anuncios según sus visitas anteriores a crecalculators.com u otros sitios. Para visitantes del Espacio Económico Europeo (EEE), Reino Unido y Suiza, mostramos un banner de Plataforma de Gestión de Consentimiento (CMP) certificada por Google antes de activar cookies publicitarias personalizadas. Puede revisar o revocar su consentimiento en cualquier momento desde el enlace **"Configuración de Cookies"** en el pie de página, en [Configuración de anuncios de Google](https://adssettings.google.com), en [www.aboutads.info/choices](https://www.aboutads.info/choices/) o consultar [cómo usa Google la información de sitios asociados](https://policies.google.com/technologies/partner-sites).',
      },
      {
        title: '6. Derechos de los Usuarios en el EEE, Reino Unido y Suiza (RGPD / GDPR)',
        body:
          'Conforme al RGPD, los usuarios del EEE, Reino Unido y Suiza tienen derecho a solicitar acceso, rectificación, supresión o limitación del tratamiento, así como portabilidad y oposición. Dado que nuestras calculadoras se ejecutan al 100% en su navegador, sus cifras inmobiliarias nunca se suben ni almacenan en servidores. La seguridad CDN se basa en interés legítimo y las cookies publicitarias dependen estrictamente de su consentimiento mediante la CMP.',
      },
      {
        title: '7. Derechos de Privacidad Estatales en EE. UU. (CCPA / CPRA)',
        body:
          'Los residentes de California y otros estados aplicables tienen derecho bajo CCPA/CPRA a conocer qué categorías de datos se recopilan, solicitar su eliminación y oponerse a la venta o intercambio para publicidad conductual entre contextos. No vendemos listas de usuarios ni datos financieros; puede gestionar sus preferencias desde **"Configuración de Cookies"** en el pie de página o mediante Global Privacy Control (GPC).',
      },
      {
        title: '8. Conservación de Datos y Privacidad de Menores',
        body:
          'Las entradas de localStorage permanecen únicamente en su dispositivo hasta que borre los datos del navegador. Los correos enviados voluntariamente a soporte se conservan solo el tiempo necesario para atender su consulta (habitualmente no más de 24 meses). crecalculators.com está dirigido a adultos (18+) y no a menores de 13 años (o menores de 16 en el EEE).',
      },
      {
        title: '9. Contacto sobre Privacidad',
        body:
          'Si tiene consultas sobre esta Política de Privacidad o desea ejercer sus derechos, escriba directamente al operador independiente Peter a hello@crecalculators.com o mediante nuestra [página de Contacto](/es/contact/). Respondemos a solicitudes verificadas dentro de los 30 días naturales.',
      },
    ],
  },
  pt: {
    metaTitle: 'Política de Privacidade | CRE Calculators',
    metaDescription:
      'Saiba como o CRE Calculators protege sua privacidade: os cálculos financeiros rodam 100% localmente no navegador e detalhamos nossas políticas de cookies e Google AdSense.',
    badge: 'Política de Privacidade',
    h1: 'Política de Privacidade',
    effectiveDate: 'Data de vigência: Dezembro de 2026',
    commitmentTitle: 'Compromisso Principal: Processamento 100% Local no Navegador',
    commitmentDesc:
      'Quando você insere dados financeiros (preço de compra, aluguéis, despesas ou financiamentos) em nossas calculadoras ou no Deal Analyzer, todo o processamento ocorre exclusivamente no seu navegador e seus números nunca são enviados aos nossos servidores.',
    sec1Title: '1. Coleta de Informações',
    sec1Desc:
      'Não exigimos criação de conta nem dados pessoais para utilizar qualquer ferramenta. Utilizamos o Google Analytics 4 (GA4) com anonimização de IP e Google Consent Mode v2 (respeitando as escolhas de consentimento CMP no EEE, Reino Unido e Suíça) para medir o tráfego agregado sem transmitir seus valores financeiros. Você pode desativar a qualquer momento em **"Configurações de Cookies"** no rodapé ou via [complemento de desativação do Google Analytics](https://tools.google.com/dlpage/gaoptout).',
    sec2Title: '2. Cookies e Armazenamento Local',
    sec2Desc:
      'Utilizamos o armazenamento local do navegador (LocalStorage) estritamente para lembrar suas preferências de idioma e os cenários que você optar por salvar no próprio dispositivo. Você pode limpar esses dados a qualquer momento no seu navegador.',
    sec3Title: '3. Serviços de Infraestrutura de Terceiros',
    sec3Desc:
      'Nosso site é hospedado na infraestrutura de rede da Cloudflare. A Cloudflare pode processar métricas técnicas de requisição em nível de rede para proteção contra ataques DDoS e aceleração via CDN.',
    sec4Title: '4. Publicidade e Cookies do Google AdSense',
    sec4Desc:
      'Utilizamos o **Google AdSense** para exibir anúncios no crecalculators.com. Fornecedores terceiros, incluindo o Google, utilizam cookies (como o cookie DoubleClick) para veicular anúncios com base em visitas anteriores a este ou a outros sites. O uso de cookies de publicidade permite que o Google e seus parceiros exibam anúncios personalizados com base em suas visitas a este site e/ou a outros sites na internet. Você pode desativar a publicidade personalizada nas [Configurações de Anúncios do Google](https://adssettings.google.com) ou pelo portal de terceiros [www.aboutads.info/choices](https://www.aboutads.info/choices/).',
    extraSections: [
      {
        id: 'cookie-choices',
        title: '5. Publicidade Baseada em Interesses (IBA) e Gestão de Consentimento (CMP)',
        body:
          'Fornecedores terceiros, incluindo o Google, utilizam cookies e identificadores semelhantes para veicular anúncios com base em visitas anteriores ao crecalculators.com ou a outros sites. Para visitantes do Espaço Econômico Europeu (EEE), Reino Unido e Suíça, exibimos um banner de Plataforma de Gestão de Consentimento (CMP) certificada pelo Google antes de definir cookies de publicidade personalizada. Você pode revisar ou revogar seu consentimento a qualquer momento pelo link **"Configurações de Cookies"** no rodapé, nas [Configurações de Anúncios do Google](https://adssettings.google.com), em [www.aboutads.info/choices](https://www.aboutads.info/choices/) ou consultar [como o Google utiliza dados de sites parceiros](https://policies.google.com/technologies/partner-sites).',
      },
      {
        title: '6. Direitos dos Titulares no EEE, Reino Unido e Suíça (GDPR)',
        body:
          'Nos termos do GDPR e UK GDPR, visitantes dessas regiões têm direito de acesso, retificação, exclusão, restrição, portabilidade e oposição ao tratamento. Como nossas calculadoras executam 100% localmente no navegador, seus dados imobiliários nunca são enviados nem armazenados em servidores. A proteção de rede baseia-se em interesse legítimo, enquanto os cookies publicitários dependem exclusivamente do seu consentimento opt-in via CMP.',
      },
      {
        title: '7. Direitos de Privacidade nos EUA (CCPA / CPRA)',
        body:
          'Residentes da Califórnia e outros estados aplicáveis têm direito, sob a CCPA/CPRA, de saber quais categorias de dados são coletadas, solicitar exclusão e optar por não compartilhar dados para publicidade comportamental. Não vendemos listas de usuários nem dados financeiros; utilize **"Configurações de Cookies"** no rodapé ou o sinal Global Privacy Control (GPC) do seu navegador.',
      },
      {
        title: '8. Retenção de Dados e Privacidade de Menores',
        body:
          'Os registros de localStorage permanecem exclusivamente no seu dispositivo até você limpar os dados do navegador. E-mails enviados voluntariamente ao suporte são mantidos apenas pelo prazo necessário para resolver sua solicitação (normalmente até 24 meses). O crecalculators.com destina-se a adultos (18+) e não é voltado a menores de 13 anos (ou menores de 16 no EEE).',
      },
      {
        title: '9. Contato sobre Privacidade',
        body:
          'Para dúvidas sobre esta Política de Privacidade ou exercício de direitos, entre em contato diretamente com o operador independente Peter pelo e-mail hello@crecalculators.com ou pela nossa [página de Contato](/pt/contact/). Respondemos a solicitações verificadas em até 30 dias corridos.',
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
          <p className="text-base font-bold text-emerald-950">
            {copy.commitmentTitle}
          </p>
          <p className="text-xs text-emerald-800 leading-relaxed">
            {copy.commitmentDesc}
          </p>
        </div>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm leading-relaxed space-y-6">
        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">{copy.sec1Title}</h2>
          <p className="text-slate-600">{parseInline(copy.sec1Desc)}</p>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">{copy.sec2Title}</h2>
          <p className="text-slate-600">{parseInline(copy.sec2Desc)}</p>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">{copy.sec3Title}</h2>
          <p className="text-slate-600">{parseInline(copy.sec3Desc)}</p>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">{copy.sec4Title}</h2>
          <p className="text-slate-600">{parseInline(copy.sec4Desc)}</p>
        </section>

        {copy.extraSections.map((sec) => (
          <section
            key={sec.title}
            id={sec.id}
            className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3"
          >
            <h2 className="text-base font-bold text-slate-900">{sec.title}</h2>
            <p className="text-slate-600">
              {sec.body.includes('hello@crecalculators.com')
                ? sec.body.split('hello@crecalculators.com').map((part, idx, arr) => (
                    <React.Fragment key={idx}>
                      {parseInline(part)}
                      {idx < arr.length - 1 && <EmailOffText text="hello@crecalculators.com" />}
                    </React.Fragment>
                  ))
                : parseInline(sec.body)}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
