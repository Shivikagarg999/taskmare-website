import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { BRAND, BRAND_ASSETS } from '../data/siteContent';
import { Menu, X, Sun, Moon, Phone, MessageSquare, ArrowRight, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onOpenEnquiry: (platform?: 'Android' | 'iOS' | 'Both') => void;
  onNavigateHome?: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'FAQ', href: '#faq' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenEnquiry, onNavigateHome }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('#hero');
  const { scrollY } = useScroll();
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

  // Hide the bar while scrolling down, bring it back on any upward scroll.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const scrolled = y > 24;
    if (scrolled !== isScrolled) setIsScrolled(scrolled);
    const shouldHide = y > 320 && y > prev + 4;
    const shouldShow = y < prev - 4 || y < 320;
    if (shouldHide && !hidden) setHidden(true);
    else if (shouldShow && hidden) setHidden(false);
  });

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const goToSection = (e: React.MouseEvent, href: string) => {
    // On inner pages the sections don't exist yet: go home first, then scroll.
    if (!document.querySelector(href) && onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
      window.setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 80);
    }
  };

  const Logo = ({ size = 'h-8' }: { size?: string }) => (
    <img
      src={theme === 'dark' ? BRAND_ASSETS.logoDark : BRAND_ASSETS.logo}
      onError={(e) => {
        e.currentTarget.src = BRAND_ASSETS.logoTransparent;
      }}
      alt=""
      className={`${size} w-auto object-contain`}
      loading="eager"
    />
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden && !mobileMenuOpen ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-40 px-3 sm:px-5 pt-3 sm:pt-5 pointer-events-none"
      >
        <div
          className={`pointer-events-auto mx-auto max-w-5xl flex items-center justify-between gap-3 rounded-full pl-2.5 pr-2 py-2 transition-all duration-300 border ${
            isScrolled
              ? 'bg-white/90 dark:bg-[#10141C]/90 backdrop-blur-md border-black/5 dark:border-white/10 shadow-[0_12px_32px_-16px_rgba(16,24,39,0.35)]'
              : 'bg-white/75 dark:bg-white/[0.04] backdrop-blur-sm border-white/80 dark:border-white/10 shadow-[0_8px_24px_-18px_rgba(16,24,39,0.4)]'
          }`}
        >
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            aria-label="Taskmare Labs - Home"
          >
            <Logo />
            <span className="hidden sm:inline text-[15px] font-extrabold tracking-tight text-[#101827] dark:text-white">
              Taskmare<span className="text-[#E11D48]">.</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 text-[13.5px] font-semibold">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => goToSection(e, link.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`px-3.5 py-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                    isActive
                      ? 'text-[#E11D48]'
                      : 'text-neutral-600 dark:text-neutral-300 hover:text-[#101827] dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full text-neutral-700 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px] text-amber-400" aria-hidden="true" /> : <Moon className="w-[18px] h-[18px]" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="btn-pill btn-pill-ink text-[13px] pl-4 pr-1.5 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E11D48]"
            >
              <span className="hidden sm:inline">Submit Inquiry</span>
              <span className="sm:hidden">Inquire</span>
              <span className="w-7 h-7 rounded-full bg-[#E11D48] text-white inline-flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full bg-black/5 dark:bg-white/10 text-neutral-900 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation Menu">
          <div className="fixed inset-0 bg-neutral-950/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />

          <div className="relative m-3 rounded-[28px] bg-canvas p-5 shadow-2xl border border-black/5 dark:border-white/10 max-h-[calc(100vh-24px)] overflow-y-auto">
            <div className="flex items-center justify-between pb-4">
              <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2" aria-label="Taskmare Labs - Home">
                <Logo />
                <span className="text-[15px] font-extrabold tracking-tight text-[#101827] dark:text-white">
                  Taskmare<span className="text-[#E11D48]">.</span>
                </span>
              </a>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white dark:bg-white/10 text-neutral-700 dark:text-neutral-200"
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white dark:bg-white/10 text-neutral-800 dark:text-white"
                  aria-label="Close navigation drawer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav className="flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    goToSection(e, link.href);
                  }}
                  className="flex items-center justify-between py-3.5 border-b border-black/5 dark:border-white/10 text-2xl font-bold tracking-tight text-[#101827] dark:text-white"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-mono text-neutral-400">0{i + 1}</span>
                </a>
              ))}
            </nav>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">Quick Inquiries</p>
              <div className="flex flex-wrap gap-2">
                {(['Android', 'iOS', 'Both'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenEnquiry(p);
                    }}
                    className="btn-pill btn-pill-light text-xs px-4 py-2.5"
                  >
                    {p === 'Both' ? 'Android + iOS (Cross-Platform)' : `${p} App`}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="btn-pill btn-pill-brand w-full py-3.5 text-sm"
              >
                <span>Submit Project Inquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <a href={`tel:${BRAND.phoneRaw}`} className="btn-pill btn-pill-light py-3 text-xs">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
                <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-pill btn-tactile-whatsapp py-3 text-xs">
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <p className="pt-2 text-[11px] text-center text-neutral-500 dark:text-neutral-400">{BRAND.address}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
