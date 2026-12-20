import React from 'react';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { BRAND, BRAND_ASSETS, WHAT_WE_STAND_FOR } from '../data/siteContent';
import { SectionTag } from './ui/Studio';
import { FadeUp, ScrollWords, SplitHeadline, Stagger, StaggerItem } from './ui/Motion';

interface AboutSectionProps {
  onOpenEnquiry: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <SectionTag>About Us</SectionTag>
        </FadeUp>
        <SplitHeadline
          id="about-heading"
          className="mt-5 font-heading font-bold tracking-tight text-[#101827] dark:text-white text-4xl sm:text-5xl lg:text-[64px] leading-[1.02] max-w-3xl"
          segments={['Built from scratch,', { text: 'one team, end to end.', className: 'text-fade' }]}
        />

        <Stagger className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5" gap={0.12}>
          {/* Location card */}
          <StaggerItem className="lg:col-span-7 lg:row-span-2">
            <div className="group relative h-full min-h-[420px] sm:min-h-[520px] overflow-hidden rounded-[32px] bg-[#0B0D11] text-white border border-white/5">
              <div className="relative z-10 flex flex-col items-center text-center px-6 pt-10 sm:pt-14">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300">
                  <span className="relative flex w-2 h-2">
                    <span className="ping-dot absolute inset-0 rounded-full bg-[#E11D48]" />
                    <span className="relative w-2 h-2 rounded-full bg-[#E11D48]" />
                  </span>
                  Working with founders &amp; teams across India
                </span>
                <p className="mt-4 text-2xl sm:text-[34px] font-bold tracking-tight leading-tight">
                  Based in <span className="text-[#E11D48]">Chandpur, Uttar Pradesh</span>
                </p>
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="btn-pill mt-6 px-5 py-2.5 text-sm bg-white/10 hover:bg-white hover:text-[#0B0D11] border border-white/15 text-white transition-colors"
                >
                  Start a Project
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                </button>
              </div>

              {/* Static dotted globe with a location ping */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 top-[48%] w-[620px] h-[620px] sm:w-[760px] sm:h-[760px] transition-transform duration-[1.4s] ease-out group-hover:-translate-y-4"
              >
                <div className="dot-globe absolute inset-0" />
                <div className="dot-globe-rim absolute inset-[15%]" />
                <span className="absolute left-[56%] top-[20%] flex w-3 h-3">
                  <span className="ping-dot absolute inset-0 rounded-full bg-[#E11D48]" />
                  <span className="relative w-3 h-3 rounded-full bg-[#E11D48] shadow-[0_0_0_4px_rgba(225,29,72,0.3)]" />
                </span>
              </div>
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0D11] to-transparent" />
            </div>
          </StaggerItem>

          {/* Ownership card */}
          <StaggerItem className="lg:col-span-5">
            <div className="surface relative h-full overflow-hidden rounded-[32px] p-7 sm:p-8 flex flex-col justify-between min-h-[240px] transition-transform duration-500 hover:-translate-y-1">
              <p className="text-[15px] font-semibold text-[#101827] dark:text-white max-w-[17rem] leading-snug">
                You own the full Git repository, design assets and store certificates — under a bilateral NDA signed before kickoff.
              </p>
              <div className="flex items-end justify-between gap-4 mt-8">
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
                <span aria-hidden="true" className="text-[72px] sm:text-[88px] font-black leading-[0.8] tracking-[-0.06em] bg-gradient-to-b from-[#E11D48]/50 to-[#E11D48]/0 bg-clip-text text-transparent select-none">
                  100%
                </span>
              </div>
            </div>
          </StaggerItem>

          {/* Store launch card */}
          <StaggerItem className="lg:col-span-5">
            <div className="surface h-full rounded-[32px] p-7 sm:p-8 flex flex-col justify-between min-h-[240px] transition-transform duration-500 hover:-translate-y-1">
              <div>
                <span className="text-xs font-mono font-bold text-[#E11D48]">05</span>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#101827] dark:text-white">{WHAT_WE_STAND_FOR[4].title}</h3>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{WHAT_WE_STAND_FOR[4].description}</p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <img src={BRAND_ASSETS.googlePlayBadge} alt="Google Play" className="h-10 w-auto transition-transform hover:-translate-y-0.5" loading="lazy" />
                <img src={BRAND_ASSETS.appStoreBadge} alt="Apple App Store" className="h-10 w-auto transition-transform hover:-translate-y-0.5" loading="lazy" />
              </div>
            </div>
          </StaggerItem>
        </Stagger>

        {/* Scroll-lit statement */}
        <div className="mt-24 sm:mt-32 max-w-5xl">
          <ScrollWords
            text={BRAND.shortBio}
            className="font-heading font-bold tracking-tight text-[#101827] dark:text-white text-2xl sm:text-4xl lg:text-[44px] leading-[1.2]"
          />
        </div>

        {/* Principles */}
        <Stagger className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-black/5 dark:bg-white/10 rounded-[28px] overflow-hidden border border-black/5 dark:border-white/10">
          {WHAT_WE_STAND_FOR.slice(0, 4).map((item) => (
            <StaggerItem key={item.number} className="bg-canvas">
              <div className="group h-full p-5 sm:p-7 transition-colors hover:bg-[var(--card)]">
                <span className="text-4xl sm:text-5xl font-black tracking-tighter text-outline transition-colors duration-300">{item.number}</span>
                <p className="mt-4 text-[15px] sm:text-base font-bold tracking-tight text-[#101827] dark:text-white">{item.title}</p>
                <p className="mt-1.5 text-xs sm:text-[13px] text-neutral-500 dark:text-neutral-400 leading-relaxed">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};
