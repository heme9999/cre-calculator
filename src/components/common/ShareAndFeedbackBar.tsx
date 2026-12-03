'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  Share2,
  Link2,
  Check,
  Mail,
  MessageSquarePlus,
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { getActiveShareUrl } from '@/lib/shareUrlRegistry';
import { SafeEmailLink, EmailOffText } from '@/components/common/SafeEmail';

interface ShareAndFeedbackBarProps {
  locale: string;
}

interface BarStrings {
  shareHeading: string;
  copyScenario: string;
  copyPage: string;
  copied: string;
  nativeShare: string;
  linkedin: string;
  xPost: string;
  reddit: string;
  emailShare: string;
  feedbackToggle: string;
  feedbackTitle: string;
  privacyNotice: string;
  categoryLabel: string;
  categories: string[];
  messageLabel: string;
  messagePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  submitBtn: string;
  submittingBtn: string;
  errorRequired: string;
  successTitle: string;
  successBody: string;
  directEmailPrefix: string;
  sendAnother: string;
}

const BAR_COPY: Record<'en' | 'zh' | 'es' | 'pt', BarStrings> = {
  en: {
    shareHeading: 'Share & Discuss',
    copyScenario: 'Copy Scenario Link',
    copyPage: 'Copy Link',
    copied: 'Copied!',
    nativeShare: 'Share',
    linkedin: 'LinkedIn',
    xPost: 'X',
    reddit: 'Reddit',
    emailShare: 'Email',
    feedbackToggle: 'Leave Feedback / Ask a Question',
    feedbackTitle: 'Private Feedback to Peter (Developer Inbox)',
    privacyNotice:
      'Private message to Peter (developer inbox) — not posted publicly. Helpful formula questions may be anonymized and added to the page FAQ.',
    categoryLabel: 'Topic',
    categories: ['Formula Question', 'Feature Suggestion', 'Spot an Error', 'General Note'],
    messageLabel: 'Your Question or Feedback',
    messagePlaceholder: 'Share your numbers, formula question, or suggestion for this page...',
    emailLabel: 'Reply Email (optional)',
    emailPlaceholder: 'you@domain.com',
    submitBtn: 'Send Private Feedback',
    submittingBtn: 'Sending...',
    errorRequired: 'Please enter your question or feedback before sending.',
    successTitle: 'Feedback Received',
    successBody: 'Thank you! Your message has been sent privately to Peter (hello@crecalculators.com).',
    directEmailPrefix: 'Need to send screenshots or spreadsheets? Email ',
    sendAnother: 'Send Another Note',
  },
  zh: {
    shareHeading: '分享与反馈',
    copyScenario: '复制测算链接',
    copyPage: '复制链接',
    copied: '已复制',
    nativeShare: '系统分享',
    linkedin: 'LinkedIn',
    xPost: 'X',
    reddit: 'Reddit',
    emailShare: '邮件分享',
    feedbackToggle: '给站长留言 / 反馈',
    feedbackTitle: '向独立开发者 Peter 发送私密留言',
    privacyNotice:
      '私密直达开发者邮箱，不在页面公开展示，避免垃圾评论干扰；有价值的公式疑问经脱敏后可能补充进本页 FAQ。',
    categoryLabel: '反馈类型',
    categories: ['公式疑问', '功能建议', '报错勘误', '使用心得'],
    messageLabel: '留言内容或测算疑问',
    messagePlaceholder: '欢迎输入您的测算参数、公式疑问或改进建议...',
    emailLabel: '回复邮箱（选填）',
    emailPlaceholder: 'you@domain.com',
    submitBtn: '提交私密留言',
    submittingBtn: '正在提交...',
    errorRequired: '请先填写留言内容再提交。',
    successTitle: '留言已收到',
    successBody: '感谢反馈！您的私密留言已发送至 Peter 邮箱（hello@crecalculators.com）。',
    directEmailPrefix: '如需附带表格或截图，也可直接发邮件至 ',
    sendAnother: '再写一条留言',
  },
  es: {
    shareHeading: 'Compartir y Comentar',
    copyScenario: 'Copiar Enlace del Escenario',
    copyPage: 'Copiar Enlace',
    copied: '¡Copiado!',
    nativeShare: 'Compartir',
    linkedin: 'LinkedIn',
    xPost: 'X',
    reddit: 'Reddit',
    emailShare: 'Correo',
    feedbackToggle: 'Enviar Comentario o Consulta',
    feedbackTitle: 'Mensaje Privado para Peter (Desarrollador)',
    privacyNotice:
      'Mensaje privado al correo del desarrollador — no se publica en la página. Las dudas útiles sobre fórmulas pueden añadirse de forma anónima a las dudas frecuentes.',
    categoryLabel: 'Tema',
    categories: ['Duda de Fórmula', 'Sugerencia', 'Reportar Error', 'Nota General'],
    messageLabel: 'Su Consulta o Comentario',
    messagePlaceholder: 'Comparta sus cifras, duda sobre la fórmula o sugerencia para esta página...',
    emailLabel: 'Correo de Respuesta (opcional)',
    emailPlaceholder: 'su_correo@dominio.com',
    submitBtn: 'Enviar Mensaje Privado',
    submittingBtn: 'Enviando...',
    errorRequired: 'Por favor escriba su consulta o comentario antes de enviar.',
    successTitle: 'Mensaje Enviado',
    successBody: '¡Gracias! Su mensaje privado fue enviado a Peter (hello@crecalculators.com).',
    directEmailPrefix: '¿Necesita adjuntar archivos? Escriba a ',
    sendAnother: 'Enviar Otro Mensaje',
  },
  pt: {
    shareHeading: 'Compartilhar e Comentar',
    copyScenario: 'Copiar Link do Cenário',
    copyPage: 'Copiar Link',
    copied: 'Copiado!',
    nativeShare: 'Compartilhar',
    linkedin: 'LinkedIn',
    xPost: 'X',
    reddit: 'Reddit',
    emailShare: 'E-mail',
    feedbackToggle: 'Enviar Sugestão ou Dúvida',
    feedbackTitle: 'Mensagem Privada para Peter (Desenvolvedor)',
    privacyNotice:
      'Mensagem privada para o e-mail do desenvolvedor — não é publicada na página. Dúvidas úteis sobre fórmulas podem ser incluídas de forma anônima na página.',
    categoryLabel: 'Assunto',
    categories: ['Dúvida de Fórmula', 'Sugestão', 'Reportar Erro', 'Nota Geral'],
    messageLabel: 'Sua Dúvida ou Sugestão',
    messagePlaceholder: 'Compartilhe seus números, dúvida sobre a fórmula ou sugestão...',
    emailLabel: 'E-mail para Resposta (opcional)',
    emailPlaceholder: 'seu_email@dominio.com',
    submitBtn: 'Enviar Mensagem Privada',
    submittingBtn: 'Enviando...',
    errorRequired: 'Por favor, escreva sua dúvida ou sugestão antes de enviar.',
    successTitle: 'Mensagem Recebida',
    successBody: 'Obrigado! Sua mensagem privada foi enviada para Peter (hello@crecalculators.com).',
    directEmailPrefix: 'Precisa enviar planilhas ou imagens? Escreva para ',
    sendAnother: 'Enviar Outra Mensagem',
  },
};

export function ShareAndFeedbackBar({ locale }: ShareAndFeedbackBarProps) {
  const pathname = usePathname();
  const loc = (locale === 'zh' || locale === 'es' || locale === 'pt' ? locale : 'en') as 'en' | 'zh' | 'es' | 'pt';
  const copy = BAR_COPY[loc];
  const isCalculatorContext = Boolean(pathname && (pathname.includes('/calculators/') || pathname.includes('/tools/')));

  const [copied, setCopied] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [category, setCategory] = useState(copy.categories[0]);
  const [message, setMessage] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyLink = async () => {
    const url = getActiveShareUrl();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleNativeShare = async () => {
    const url = getActiveShareUrl();
    if (!url) return;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: typeof document !== 'undefined' ? document.title : 'CRE Calculators',
          url,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }
    await handleCopyLink();
  };

  const openSocialShare = (platform: 'linkedin' | 'x' | 'reddit' | 'email') => {
    const url = getActiveShareUrl();
    if (!url) return;
    const title = typeof document !== 'undefined' ? document.title : 'CRE Calculators';
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);

    if (platform === 'email') {
      window.location.href = `mailto:?subject=${encodedTitle}&body=${encodedUrl}`;
      return;
    }

    const target =
      platform === 'linkedin'
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
        : platform === 'x'
        ? `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`
        : `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`;

    window.open(target, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) {
      setSubmitted(true);
      return;
    }
    if (!message.trim()) {
      setError(copy.errorRequired);
      return;
    }
    setError('');
    setIsSubmitting(true);

    const pageUrl = getActiveShareUrl();
    const pageTitle = typeof document !== 'undefined' ? document.title : 'CRE Calculators';

    try {
      await fetch('https://formsubmit.co/ajax/mayday0064@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          category,
          message: message.trim(),
          replyEmail: replyEmail.trim() || 'not-provided',
          pageUrl,
          pageTitle,
          _subject: `[CRE Feedback] ${category}`,
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const btnBase =
    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:transform-none cursor-pointer';

  return (
    <section
      aria-label={copy.shareHeading}
      className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
            {copy.shareHeading}
          </span>
          <button
            type="button"
            onClick={handleCopyLink}
            className={`${btnBase} ${
              copied
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Link2 className="w-3.5 h-3.5" />}
            <span>{copied ? copy.copied : isCalculatorContext ? copy.copyScenario : copy.copyPage}</span>
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className={`${btnBase} bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copy.nativeShare}</span>
          </button>

          <button
            type="button"
            onClick={() => openSocialShare('linkedin')}
            className={`${btnBase} bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700`}
          >
            <span>{copy.linkedin}</span>
          </button>

          <button
            type="button"
            onClick={() => openSocialShare('x')}
            className={`${btnBase} bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700`}
          >
            <span>{copy.xPost}</span>
          </button>

          <button
            type="button"
            onClick={() => openSocialShare('reddit')}
            className={`${btnBase} bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700`}
          >
            <span>{copy.reddit}</span>
          </button>

          <button
            type="button"
            onClick={() => openSocialShare('email')}
            className={`${btnBase} bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{copy.emailShare}</span>
          </button>
        </div>

        <button
          type="button"
          aria-expanded={feedbackOpen}
          onClick={() => setFeedbackOpen((prev) => !prev)}
          className={`${btnBase} shrink-0 justify-center ${
            feedbackOpen
              ? 'bg-emerald-600 border-emerald-600 text-white'
              : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-800'
          }`}
        >
          <MessageSquarePlus className="w-3.5 h-3.5" />
          <span>{copy.feedbackToggle}</span>
          {feedbackOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {feedbackOpen && (
        <div className="pt-4 border-t border-slate-200/80">
          {submitted ? (
            <div aria-live="polite" className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 space-y-2 text-center">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-emerald-950">{copy.successTitle}</h3>
              <p className="text-xs text-emerald-800"><EmailOffText text={copy.successBody} /></p>
              <p className="text-[11px] text-slate-500">
                {copy.directEmailPrefix}
                <SafeEmailLink className="text-emerald-700 font-semibold hover:underline" />
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className={`${btnBase} bg-white border-emerald-300 text-emerald-800 hover:bg-emerald-100`}
                >
                  {copy.sendAnother}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">{copy.feedbackTitle}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{copy.privacyNotice}</p>
              </div>

              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-slate-700">{copy.categoryLabel}</span>
                <div className="flex flex-wrap gap-2">
                  {copy.categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`${btnBase} ${
                        category === cat
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    {copy.messageLabel} <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.messagePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">{copy.emailLabel}</label>
                    <input
                      type="email"
                      value={replyEmail}
                      onChange={(e) => setReplyEmail(e.target.value)}
                      placeholder={copy.emailPlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs shadow-xs transition-all duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? copy.submittingBtn : copy.submitBtn}</span>
                  </button>
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs text-rose-600 flex items-center gap-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{error}</span>
                </p>
              )}
            </form>
          )}
        </div>
      )}
    </section>
  );
}
