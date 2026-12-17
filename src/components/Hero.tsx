import React from 'react';
import { ArrowRight, ArrowDown, Smartphone, Sparkles, Code2 } from 'lucide-react';
import { BrandSwoosh } from './ui/Studio';

interface HeroProps {
  onOpenEnquiry: (platform?: 'Android' | 'iOS' | 'Both') => void;
}

/** Red pill with tilted icon tiles, set inline in the headline (decorative). */
const HeadlinePill: React.FC = () => (
  <span
    aria-hidden="true"
    className="relative inline-flex align-middle items-center justify-center mx-2 sm:mx-3 -translate-y-[0.06em] h-[0.82em] w-[1.9em] rounded-full bg-gradient-to-b from-[#FB7185] via-[#E11D48] to-[#9F1239] shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_14px_30px_-10px_rgba(225,29,72,0.7)]"
  >
    <span className="absolute -left-[0.12em] top-[-0.18em] w-[0.5em] h-[0.5em] rounded-[0.14em] bg-white shadow-lg rotate-[-14deg] flex items-center justify-center">
      <Smartphone className="w-[60%] h-[60%] text-[#E11D48]" strokeWidth={2.4} />
    </span>
    <span className="absolute left-[0.62em] top-[0.2em] w-[0.5em] h-[0.5em] rounded-[0.14em] bg-white shadow-lg rotate-[10deg] flex items-center justify-center">
      <Sparkles className="w-[60%] h-[60%] text-[#101827]" strokeWidth={2.4} />
    </span>
    <span className="absolute right-[-0.1em] top-[-0.14em] w-[0.5em] h-[0.5em] rounded-[0.14em] bg-white shadow-lg rotate-[18deg] flex items-center justify-center">
      <Code2 className="w-[60%] h-[60%] text-[#E11D48]" strokeWidth={2.4} />
    </span>
  </span>
);

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative px-2 sm:px-3 pt-2 sm:pt-3">
      <div className="hero-sheet relative overflow-hidden rounded-[28px] sm:rounded-[40px] min-h-[640px] sm:min-h-[720px] lg:min-h-[min(92vh,860px)] flex items-center border border-white/70 dark:border-white/5">
        {/* Glossy ribbon */}
        <BrandSwoosh className="absolute -right-[38%] sm:-right-[22%] lg:-right-[8%] -top-[8%] h-[120%] w-auto opacity-90 dark:opacity-80" />
        {/* Soft left glow */}
        <div aria-hidden="true" className="absolute -left-40 bottom-0 w-[520px] h-[520px] rounded-full bg-white/70 dark:bg-[#E11D48]/5 blur-[120px]" />
        {/* Fine grain grid */}
        <div aria-hidden="true" className="absolute inset-0 grid-bg-light opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_50%,#000,transparent)]" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-28 sm:pt-32 text-center flex flex-col items-center">
          <span className="section-tag mb-6 sm:mb-8">Android · iOS · AI · Custom Software</span>

          <h1
            id="hero-heading"
            className="font-heading font-bold text-[#101827] dark:text-white tracking-tight leading-[1.04] text-[42px] sm:text-6xl lg:text-[84px] max-w-5xl"
          >
            Custom Mobile App &amp; Software
            <HeadlinePill />
            Development Company <span className="text-fade">in India</span>
          </h1>

          <p className="mt-6 sm:mt-8 text-[15px] sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
            We design and engineer custom Android mobile apps, iOS applications, Flutter builds, and custom business software from scratch. Speak directly with senior developers on WhatsApp, test interactive staging builds on your phone every two weeks, and own 100% of your source code from day one.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="btn-pill btn-pill-ink text-sm sm:text-[15px] pl-6 pr-2 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
            >
              <span>Get Free Project Estimate (₹ INR)</span>
              <span className="w-9 h-9 rounded-full bg-[#E11D48] text-white inline-flex items-center justify-center">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
            <a href="#services" className="btn-pill btn-pill-light text-sm sm:text-[15px] px-6 py-3.5">
              Explore Services
            </a>
          </div>
        </div>

        {/* "Scroll for more" notch */}
        <a
          href="#about"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5 rounded-t-[22px] bg-canvas pl-6 pr-2 pt-2.5 pb-2 text-[13px] font-semibold text-neutral-700 dark:text-neutral-300 group"
        >
          <span>Scroll for more</span>
          <span className="w-7 h-7 rounded-full bg-[#E11D48]/10 text-[#E11D48] inline-flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
};
