'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getContent } from '@/content';
import { Building2, Globe, ChevronDown, Menu, X, Check, ArrowRight } from 'lucide-react';

interface HeaderProps {
  locale: string;
}

const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh', label: '中文', short: '中' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'pt', label: 'Português', short: 'PT' },
] as const;

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const content = getContent(locale);
  const nav = content.nav;
  const isZh = locale === 'zh';
  const isEs = locale === 'es';
  const isPt = locale === 'pt';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCalcOpen, setMobileCalcOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const [calcMenuOpen, setCalcMenuOpen] = useState(false);
  const calcMenuRef = useRef<HTMLDivElement>(null);
  const calcMenuBtnRef = useRef<HTMLButtonElement>(null);

  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const aboutMenuRef = useRef<HTMLDivElement>(null);
  const aboutMenuBtnRef = useRef<HTMLButtonElement>(null);

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const langMenuBtnRef = useRef<HTMLButtonElement>(null);

  const calculatorGroups = [
    {
      title: isZh ? '核心回报' : isEs ? 'Retornos Clave' : isPt ? 'Retornos Principais' : 'Core Returns',
      items: [
        { href: `/${locale}/calculators/cap-rate/`, label: nav.capRate },
        { href: `/${locale}/calculators/noi/`, label: nav.noi },
        { href: `/${locale}/calculators/cash-on-cash/`, label: nav.cashOnCash },
        { href: `/${locale}/calculators/irr/`, label: nav.irr },
        { href: `/${locale}/calculators/yield-on-cost/`, label: nav.yieldOnCost },
      ],
    },
    {
      title: isZh ? '债务与承销' : isEs ? 'Deuda y Suscripción' : isPt ? 'Dívida e Subscrição' : 'Debt & Underwriting',
      items: [
        { href: `/${locale}/calculators/dscr/`, label: nav.dscr },
        { href: `/${locale}/calculators/debt-yield/`, label: nav.debtYield },
        { href: `/${locale}/calculators/loan-payment/`, label: nav.loanPayment },
        { href: `/${locale}/calculators/apartment-building-mortgage/`, label: nav.apartmentBuildingMortgage },
        { href: `/${locale}/calculators/break-even-ratio/`, label: nav.breakEvenRatio },
      ],
    },
    {
      title: isZh ? '策略与税务' : isEs ? 'Estrategia e Impuestos' : isPt ? 'Estratégia e Impostos' : 'Strategy & Tax',
      items: [
        { href: `/${locale}/calculators/1031-exchange/`, label: nav.exchange1031 },
        { href: `/${locale}/calculators/lease-vs-buy/`, label: nav.leaseVsBuy },
        { href: `/${locale}/calculators/free-rental-property-calculator/`, label: nav.freeRentalProperty },
      ],
    },
  ];

  const aboutItems = [
    {
      href: `/${locale}/about/`,
      label: isZh ? '关于本站' : isEs ? 'Acerca de' : isPt ? 'Sobre Nós' : 'About',
    },
    {
      href: `/${locale}/methodology/`,
      label: isZh ? '计算方法论' : isEs ? 'Metodología' : isPt ? 'Metodologia' : 'Methodology',
    },
    {
      href: `/${locale}/authors/`,
      label: isZh ? '作者与核验' : isEs ? 'Autores' : isPt ? 'Autores' : 'Authors',
    },
    {
      href: `/${locale}/editorial/`,
      label: isZh ? '编辑与公式标准' : isEs ? 'Normas Editoriales' : isPt ? 'Padrões Editoriais' : 'Editorial',
    },
    {
      href: `/${locale}/contact/`,
      label: isZh ? '联系与反馈' : isEs ? 'Contacto' : isPt ? 'Contato' : 'Contact',
    },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calcMenuRef.current && !calcMenuRef.current.contains(event.target as Node)) {
        setCalcMenuOpen(false);
      }
      if (aboutMenuRef.current && !aboutMenuRef.current.contains(event.target as Node)) {
        setAboutMenuOpen(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (calcMenuOpen) {
          setCalcMenuOpen(false);
          calcMenuBtnRef.current?.focus();
        }
        if (aboutMenuOpen) {
          setAboutMenuOpen(false);
          aboutMenuBtnRef.current?.focus();
        }
        if (langMenuOpen) {
          setLangMenuOpen(false);
          langMenuBtnRef.current?.focus();
        }
      }
    }
    if (calcMenuOpen || aboutMenuOpen || langMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [calcMenuOpen, aboutMenuOpen, langMenuOpen]);

  function handleCalcBlur(event: React.FocusEvent<HTMLDivElement>) {
    const nextFocused = event.relatedTarget as Node | null;
    if (!calcMenuRef.current?.contains(nextFocused)) {
      setCalcMenuOpen(false);
    }
  }

  function handleAboutBlur(event: React.FocusEvent<HTMLDivElement>) {
    const nextFocused = event.relatedTarget as Node | null;
    if (!aboutMenuRef.current?.contains(nextFocused)) {
      setAboutMenuOpen(false);
    }
  }

  function handleLangBlur(event: React.FocusEvent<HTMLDivElement>) {
    const nextFocused = event.relatedTarget as Node | null;
    if (!langMenuRef.current?.contains(nextFocused)) {
      setLangMenuOpen(false);
    }
  }

  // Determine target localized path for any locale
  function getLocalizedPath(targetLocale: string) {
    if (!pathname || pathname.includes('_not-found') || pathname === '/404' || pathname === '/404/') {
      return `/${targetLocale}/`;
    }
    let newPath = pathname.replace(/^\/(en|zh|es|pt)/, `/${targetLocale}`);
    if (!newPath.startsWith(`/${targetLocale}`)) {
      newPath = `/${targetLocale}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
    }
    // Handle single-language guide: redirect to DSCR calculator if switching away from Chinese-only DSCR guide
    if (newPath.includes('dscr-loan-guide-chinese-investors') && targetLocale !== 'zh') {
      newPath = `/${targetLocale}/calculators/dscr/`;
    }
    if (!newPath.endsWith('/')) {
      newPath += '/';
    }
    return newPath;
  }

  const currentLang = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

  const glossaryLabel = isZh ? '词汇表' : isEs ? 'Glosario' : isPt ? 'Glossário' : 'Glossary';
  const guidesLabel = isZh ? '指南' : isEs ? 'Guías' : isPt ? 'Guias' : 'Guides';
  const aboutLabel = isZh ? '关于' : isEs ? 'Acerca' : isPt ? 'Sobre' : 'About';
  const allCalculatorsLabel = isZh
    ? '查看全部 17 个计算器'
    : isEs
    ? 'Ver las 17 Calculadoras'
    : isPt
    ? 'Ver Todas as 17 Calculadoras'
    : 'View All 17 Calculators';

  const selectLanguageAria = isZh
    ? `切换语言 (${currentLang.label})`
    : isEs
    ? `Seleccionar idioma (${currentLang.label})`
    : isPt
    ? `Selecionar idioma (${currentLang.label})`
    : `Select Language (${currentLang.label})`;

  const toggleMenuAria = isZh
    ? mobileMenuOpen
      ? '关闭导航菜单'
      : '打开导航菜单'
    : isEs
    ? mobileMenuOpen
      ? 'Cerrar menú de navegación'
      : 'Abrir menú de navegación'
    : isPt
    ? mobileMenuOpen
      ? 'Fechar menu de navegação'
      : 'Abrir menu de navegação'
    : mobileMenuOpen
    ? 'Close Navigation Menu'
    : 'Open Navigation Menu';

  const isAboutActive =
    pathname?.includes('/about/') ||
    pathname?.includes('/methodology/') ||
    pathname?.includes('/authors/') ||
    pathname?.includes('/editorial/') ||
    pathname?.includes('/contact/');

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800/80 text-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <Link href={`/${locale}/`} className="active-press flex items-center gap-1.5 sm:gap-2 md:gap-2.5 font-bold text-sm sm:text-base md:text-lg text-white hover:text-emerald-400 transition-colors shrink-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_2px_8px_rgba(16,185,129,0.3)] shrink-0">
            <Building2 className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
          <span className="tracking-tight whitespace-nowrap">{nav.brandName}</span>
        </Link>

        {/* Desktop Navigation Links — 5 Clean Top-Level Entries */}
        <nav aria-label={isZh ? '主导航' : isEs ? 'Navegación principal' : isPt ? 'Navegação principal' : 'Primary Navigation'} className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-slate-300">
          {/* 1. Calculators Grouped Disclosure Dropdown */}
          <div
            className="relative"
            ref={calcMenuRef}
            onBlur={handleCalcBlur}
          >
            <button
              ref={calcMenuBtnRef}
              type="button"
              onClick={() => {
                setCalcMenuOpen((prev) => !prev);
                setAboutMenuOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={calcMenuOpen}
              aria-controls="calculators-navigation"
              className={`hover:text-white transition-colors flex items-center gap-1 py-4 text-sm font-medium whitespace-nowrap ${
                pathname?.includes('/calculators/') ? 'text-emerald-400 font-semibold' : ''
              }`}
            >
              <span>{nav.calculators}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${calcMenuOpen ? 'rotate-180 text-emerald-400' : 'text-slate-400'}`} />
            </button>

            <div
              id="calculators-navigation"
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[620px] max-w-[92vw] bg-slate-900/98 backdrop-blur-xl rounded-2xl shadow-[0_16px_48px_-12px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)] border border-slate-700/70 p-4 grid grid-cols-3 gap-4 origin-top transition-[opacity,transform] duration-180 ease-out ${calcMenuOpen ? 'opacity-100 scale-100 visible pointer-events-auto' : 'opacity-0 scale-95 invisible pointer-events-none'}`}
            >
              {calculatorGroups.map((group) => (
                <section key={group.title} className="space-y-1.5">
                  <p className="px-2.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400/90">
                    {group.title}
                  </p>
                  <ul className="space-y-0.5">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          tabIndex={calcMenuOpen ? undefined : -1}
                          onClick={() => setCalcMenuOpen(false)}
                          className="block px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-emerald-300 hover:bg-slate-800/80 active:scale-[0.98] transition-[background-color,color,transform] duration-120 ease-out outline-none"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              <section className="col-span-3 pt-2.5 mt-1 border-t border-slate-800 flex items-center justify-end">
                <Link
                  href={`/${locale}/calculators/`}
                  tabIndex={calcMenuOpen ? undefined : -1}
                  onClick={() => setCalcMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-300 hover:text-emerald-200 hover:bg-emerald-500/10 transition-colors outline-none"
                >
                  <span>{allCalculatorsLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </section>
            </div>
          </div>

          {/* 2. Deal Analyzer */}
          <Link
            href={`/${locale}/tools/deal-analyzer/`}
            className="active-press hover:text-white transition-colors flex items-center gap-1.5 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 hover:text-emerald-200 px-3 py-1.5 rounded-full border border-emerald-500/35 font-semibold text-xs whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
          >
            <span>{isZh ? 'Deal Analyzer' : nav.dealAnalyzer}</span>
            <span className="text-[10px] bg-emerald-500 text-slate-950 px-1.5 py-0.2 rounded font-black uppercase">
              {isZh ? '综合尽调' : 'Suite'}
            </span>
          </Link>

          {/* 3. Guides */}
          <Link href={`/${locale}/guides/`} className={`hover:text-white transition-colors whitespace-nowrap ${pathname?.includes('/guides/') ? 'text-emerald-400 font-semibold' : ''}`}>
            {guidesLabel}
          </Link>

          {/* 4. Glossary */}
          <Link href={`/${locale}/glossary/`} className={`hover:text-white transition-colors whitespace-nowrap ${pathname?.includes('/glossary/') ? 'text-emerald-400 font-semibold' : ''}`}>
            {glossaryLabel}
          </Link>

          {/* 5. About Disclosure Dropdown */}
          <div
            className="relative"
            ref={aboutMenuRef}
            onBlur={handleAboutBlur}
          >
            <button
              ref={aboutMenuBtnRef}
              type="button"
              onClick={() => {
                setAboutMenuOpen((prev) => !prev);
                setCalcMenuOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={aboutMenuOpen}
              aria-controls="about-navigation"
              className={`hover:text-white transition-colors flex items-center gap-1 py-4 text-sm font-medium whitespace-nowrap ${
                isAboutActive ? 'text-emerald-400 font-semibold' : ''
              }`}
            >
              <span>{aboutLabel}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${aboutMenuOpen ? 'rotate-180 text-emerald-400' : 'text-slate-400'}`} />
            </button>

            <div
              id="about-navigation"
              className={`absolute top-full right-0 mt-1 w-48 bg-slate-900/98 backdrop-blur-xl rounded-2xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)] border border-slate-700/70 p-1.5 flex flex-col origin-top-right transition-[opacity,transform] duration-150 ease-out ${aboutMenuOpen ? 'opacity-100 scale-100 visible pointer-events-auto' : 'opacity-0 scale-95 invisible pointer-events-none'}`}
            >
              {aboutItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={aboutMenuOpen ? undefined : -1}
                  onClick={() => setAboutMenuOpen(false)}
                  className="px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-emerald-300 hover:bg-slate-800/80 active:scale-[0.98] transition-[background-color,color,transform] duration-120 ease-out outline-none"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Right Section: Multi-Language Switcher & Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Accessible Language Switcher Dropdown */}
          <div className="relative" ref={langMenuRef} onBlur={handleLangBlur}>
            <button
              ref={langMenuBtnRef}
              type="button"
              onClick={() => {
                setLangMenuOpen((prev) => !prev);
                setCalcMenuOpen(false);
                setAboutMenuOpen(false);
              }}
              aria-expanded={langMenuOpen}
              aria-controls="languages-navigation"
              aria-label={selectLanguageAria}
              className="active-press flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-all shadow-xs"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="hidden sm:inline">{currentLang.label}</span>
              <span className="sm:hidden">{currentLang.short}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${langMenuOpen ? 'rotate-180 text-emerald-400' : ''}`} />
            </button>

            <div
              id="languages-navigation"
              className={`absolute top-full right-0 mt-2 w-40 bg-slate-900/98 backdrop-blur-xl rounded-2xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)] border border-slate-700/80 p-1.5 flex flex-col origin-top-right transition-[opacity,transform] duration-150 ease-out z-50 ${
                langMenuOpen ? 'opacity-100 scale-100 visible pointer-events-auto' : 'opacity-0 scale-95 invisible pointer-events-none'
              }`}
            >
              {LANGUAGES.map((lang) => {
                const isSelected = lang.code === locale;
                return (
                  <Link
                    key={lang.code}
                    href={getLocalizedPath(lang.code)}
                    tabIndex={langMenuOpen ? undefined : -1}
                    onClick={() => setLangMenuOpen(false)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors outline-none ${
                      isSelected
                        ? 'bg-emerald-500/20 text-emerald-300 font-bold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                    }`}
                  >
                    <span>{lang.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="active-press lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
            aria-label={toggleMenuAria}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-slate-900/98 backdrop-blur-xl border-b border-slate-800/80 px-4 py-4 space-y-2.5 max-h-[calc(100vh-4rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-150"
        >
          {/* Mobile Language Switcher Row */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-800/80 rounded-xl border border-slate-700/80">
            {LANGUAGES.map((lang) => {
              const isSelected = lang.code === locale;
              return (
                <Link
                  key={lang.code}
                  href={getLocalizedPath(lang.code)}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-all ${
                    isSelected ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang.short}
                </Link>
              );
            })}
          </div>

          {/* Primary Deal Analyzer CTA */}
          <Link
            href={`/${locale}/tools/deal-analyzer/`}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-semibold text-sm transition-colors"
          >
            <span>{isZh ? 'Deal Analyzer 综合尽调' : nav.dealAnalyzer}</span>
            <ArrowRight className="w-4 h-4 text-emerald-400" />
          </Link>

          {/* Collapsible Calculators Group */}
          <div className="rounded-xl border border-slate-800 bg-slate-800/40 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileCalcOpen((prev) => !prev)}
              aria-expanded={mobileCalcOpen}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800/70 transition-colors"
            >
              <span>{nav.calculators}</span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobileCalcOpen ? 'rotate-180 text-emerald-400' : ''}`} />
            </button>
            {mobileCalcOpen && (
              <div className="px-3 pb-3 pt-1 space-y-3 border-t border-slate-800/80">
                {calculatorGroups.map((group) => (
                  <div key={group.title} className="space-y-1">
                    <p className="px-2 pt-1 text-[11px] font-bold uppercase tracking-wider text-emerald-400/90">
                      {group.title}
                    </p>
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          pathname === item.href ? 'bg-emerald-500/15 text-emerald-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link
                  href={`/${locale}/calculators/`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/15 transition-colors"
                >
                  <span>{allCalculatorsLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Guides & Glossary */}
          <Link
            href={`/${locale}/guides/`}
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              pathname?.includes('/guides/') ? 'bg-emerald-500/15 text-emerald-400 font-semibold' : 'text-slate-200 hover:bg-slate-800'
            }`}
          >
            {guidesLabel}
          </Link>

          <Link
            href={`/${locale}/glossary/`}
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              pathname?.includes('/glossary/') ? 'bg-emerald-500/15 text-emerald-400 font-semibold' : 'text-slate-200 hover:bg-slate-800'
            }`}
          >
            {glossaryLabel}
          </Link>

          {/* Collapsible About Group */}
          <div className="rounded-xl border border-slate-800 bg-slate-800/40 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileAboutOpen((prev) => !prev)}
              aria-expanded={mobileAboutOpen}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800/70 transition-colors"
            >
              <span>{aboutLabel}</span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobileAboutOpen ? 'rotate-180 text-emerald-400' : ''}`} />
            </button>
            {mobileAboutOpen && (
              <div className="px-3 pb-3 pt-1 space-y-1 border-t border-slate-800/80">
                {aboutItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      pathname === item.href ? 'bg-emerald-500/15 text-emerald-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
