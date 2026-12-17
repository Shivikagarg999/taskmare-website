import React from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { BRAND, BRAND_ASSETS, WHAT_WE_STAND_FOR } from '../data/siteContent';
import { Reveal, SectionTag } from './ui/Studio';

interface AboutSectionProps {
  onOpenEnquiry: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTag>About Us</SectionTag>
          <h2
            id="about-heading"
            className="mt-5 font-heading font-bold tracking-tight text-[#101827] dark:text-white text-4xl sm:text-5xl lg:text-[64px] leading-[1.02]"
          >
            Built from scratch,
            <br />
            <span className="text-fade">one team, end to end.</span>
          </h2>
        </Reveal>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Location / globe card */}
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <div className="relative h-full min-h-[440px] sm:min-h-[520px] overflow-hidden rounded-[32px] bg-[#0B0D11] text-white border border-white/5 shadow-[0_40px_80px_-40px_rgba(16,24,39,0.7)]">
              <div className="relative z-10 flex flex-col items-center text-center px-6 pt-10 sm:pt-14">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] shadow-[0_0_0_4px_rgba(225,29,72,0.2)]" />
                  Working with founders &amp; teams across India
                </span>
                <p className="mt-4 text-2xl sm:text-[32px] font-bold tracking-tight leading-tight">
                  Based in <span className="text-[#E11D48]">Chandpur, Uttar Pradesh</span>
                </p>
                <button type="button" onClick={onOpenEnquiry} className="btn-pill mt-6 px-5 py-2.5 text-sm bg-white/10 hover:bg-white/15 border border-white/15 text-white">
                  Start a Project
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Dotted globe */}
              <div aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 top-[46%] sm:top-[44%] w-[620px] h-[620px] sm:w-[760px] sm:h-[760px]">
                <div className="dot-globe absolute inset-0" />
                <div className="dot-globe-rim absolute inset-[15%]" />
              </div>
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0D11] to-transparent" />
            </div>
          </Reveal>

          {/* Ownership stat card */}
          <Reveal className="lg:col-span-5" delay={80}>
            <div className="surface relative h-full overflow-hidden rounded-[32px] p-7 sm:p-8 flex flex-col justify-between min-h-[240px]">
              <p className="relative z-10 text-[15px] font-semibold text-[#101827] dark:text-white max-w-[17rem] leading-snug">
                You own the full Git repository, design assets and store certificates — under a bilateral NDA signed before kickoff.
              </p>
              <div className="relative z-10 flex items-end justify-between gap-4 mt-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Source code &amp; IP</span>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center gap-2 text-xs font-bold text-neutral-600 dark:text-neutral-300 hover:text-[#E11D48]"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    Direct line to
                    <br className="sm:hidden" /> senior developers
                  </a>
                </div>
                <span aria-hidden="true" className="text-[72px] sm:text-[88px] font-black leading-[0.8] tracking-[-0.06em] text-black/[0.08] dark:text-white/[0.08] select-none">
                  100%
                </span>
              </div>
            </div>
          </Reveal>
          {/* Store launch card */}
          <Reveal className="lg:col-span-5" delay={160}>
            <div className="surface h-full rounded-[32px] p-7 sm:p-8 flex flex-col justify-between min-h-[240px]">
              <div>
                <span className="text-xs font-mono font-bold text-[#E11D48]">05</span>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#101827] dark:text-white">{WHAT_WE_STAND_FOR[4].title}</h3>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{WHAT_WE_STAND_FOR[4].description}</p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <img src={BRAND_ASSETS.googlePlayBadge} alt="Google Play" className="h-10 w-auto" loading="lazy" />
                <img src={BRAND_ASSETS.appStoreBadge} alt="Apple App Store" className="h-10 w-auto" loading="lazy" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Principles strip */}
        <Reveal className="mt-12 sm:mt-16">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
            <p className="shrink-0 text-sm font-semibold text-neutral-500 dark:text-neutral-400 lg:w-40 leading-snug">
              What we
              <br className="hidden lg:block" /> stand for
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 flex-1 divide-x divide-black/5 dark:divide-white/10 border-y border-black/5 dark:border-white/10">
              {WHAT_WE_STAND_FOR.slice(0, 4).map((item) => (
                <div key={item.number} className="px-4 sm:px-5 py-5">
                  <span className="text-[11px] font-mono font-bold text-[#E11D48]">{item.number}</span>
                  <p className="mt-1 text-[15px] font-bold tracking-tight text-[#101827] dark:text-white">{item.title}</p>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
