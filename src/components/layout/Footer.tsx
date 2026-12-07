import React from 'react';
import Link from 'next/link';
import { getContent } from '@/content';
import { Building2, ShieldAlert } from 'lucide-react';
import { getUiTranslations } from '@/lib/translations';

interface FooterProps {
  locale: string;
}

export function Footer({ locale }: FooterProps) {
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';
  const content = getContent(locale);
  const nav = content.nav;
  const t = getUiTranslations(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-sm mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 font-bold text-lg text-white">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <span>{nav.brandName}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              {t.footer.brandDesc}
            </p>
          </div>

          {/* Calculators Nav */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              {t.footer.calculatorsHeader}
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href={`/${locale}/tools/deal-analyzer/`} className="hover:text-emerald-400 transition-colors font-bold text-emerald-400">
                  Deal Analyzer ({t.footer.fullUnderwriting})
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/cap-rate/`} className="hover:text-emerald-400 transition-colors">
                  {nav.capRate}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/noi/`} className="hover:text-emerald-400 transition-colors">
                  {nav.noi}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/cash-on-cash/`} className="hover:text-emerald-400 transition-colors">
                  {nav.cashOnCash}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/loan-payment/`} className="hover:text-emerald-400 transition-colors">
                  {nav.loanPayment}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/apartment-building-mortgage/`} className="hover:text-emerald-400 transition-colors">
                  {nav.apartmentBuildingMortgage}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/free-rental-property-calculator/`} className="hover:text-emerald-400 transition-colors">
                  {nav.freeRentalProperty}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/dscr/`} className="hover:text-emerald-400 transition-colors">
                  {nav.dscr}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/debt-yield/`} className="hover:text-emerald-400 transition-colors">
                  {nav.debtYield}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/1031-exchange/`} className="hover:text-emerald-400 transition-colors">
                  {nav.exchange1031}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/lease-vs-buy/`} className="hover:text-emerald-400 transition-colors">
                  {nav.leaseVsBuy}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/break-even-ratio/`} className="hover:text-emerald-400 transition-colors">
                  {nav.breakEvenRatio}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/irr/`} className="hover:text-emerald-400 transition-colors">
                  {nav.irr}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/calculators/yield-on-cost/`} className="hover:text-emerald-400 transition-colors">
                  {nav.yieldOnCost}
                </Link>
              </li>
            </ul>
          </div>

          {/* Guides Nav */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              {t.footer.guidesHeader}
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href={`/${locale}/glossary/`} className="hover:text-emerald-400 transition-colors font-semibold text-emerald-400">
                  {t.footer.glossaryLink}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/guides/cap-rate-benchmarks-by-city/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.benchmarksLink}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/guides/how-to-estimate-noi/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.estimateNoiLink}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/guides/1031-exchange-process/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.exchange1031Link}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/guides/how-to-underwrite-a-deal/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.underwriteLink}
                </Link>
              </li>
            </ul>

            <div className="pt-4 space-y-3">
              <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                {isZh
                  ? '业态 Cap Rate 计算器'
                  : isEs
                  ? 'Cap Rate por Activo'
                  : isPt
                  ? 'Cap Rate por Imóvel'
                  : 'Property-Type Cap Rates'}
              </p>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href={`/${locale}/calculators/multifamily-cap-rate/`} className="hover:text-emerald-400 transition-colors">
                    {isZh ? '多户住宅 Cap Rate' : isEs ? 'Cap Rate Multifamiliar' : isPt ? 'Cap Rate Multifamiliar' : 'Multifamily Cap Rate'}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/calculators/industrial-cap-rate/`} className="hover:text-emerald-400 transition-colors">
                    {isZh ? '工业仓储 Cap Rate' : isEs ? 'Cap Rate Industrial' : isPt ? 'Cap Rate Industrial' : 'Industrial Cap Rate'}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/calculators/self-storage-cap-rate/`} className="hover:text-emerald-400 transition-colors">
                    {isZh ? '自助仓储 Cap Rate' : isEs ? 'Cap Rate Self-Storage' : isPt ? 'Cap Rate Self-Storage' : 'Self-Storage Cap Rate'}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/calculators/nnn-lease-cap-rate/`} className="hover:text-emerald-400 transition-colors">
                    {isZh ? '单租户 NNN Cap Rate' : isEs ? 'Cap Rate Neto NNN' : isPt ? 'Cap Rate Líquido NNN' : 'NNN Lease Cap Rate'}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Trust & Legal Nav */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              {t.footer.companyHeader}
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href={`/${locale}/about/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.aboutUs}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/methodology/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.methodology}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/editorial/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.editorialLink}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.contactUs}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/privacy/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/terms/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/disclaimer/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.disclaimerLink}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/authors/`} className="hover:text-emerald-400 transition-colors">
                  {t.footer.authorsLink}
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-emerald-400 transition-colors">
                  {t.footer.sitemapLink}
                </a>
              </li>
              <li
                dangerouslySetInnerHTML={{
                  __html: `<a href="javascript:googlefc.callbackQueue.push(googlefc.showRevocationMessage)" class="hover:text-emerald-400 transition-colors cursor-pointer">${t.footer.cookieSettings}</a>`,
                }}
              />
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="bg-slate-800/60 border border-slate-800 rounded-xl p-4 mb-8 text-xs text-slate-400 flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-medium text-slate-300">{t.footer.shortDisclaimer}</p>
            <p>{t.footer.disclaimer}</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © {year} {nav.brandName}{isZh ? '，版权所有。' : isEs ? '. Todos los derechos reservados.' : isPt ? '. Todos os direitos reservados.' : '. All rights reserved.'}
        </div>
      </div>
    </footer>
  );
}
