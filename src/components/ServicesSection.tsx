import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { SERVICES } from '../data/siteContent';
import { PlatformChoice, ServiceItem } from '../types';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { BrandSwoosh, SectionTag } from './ui/Studio';
import { FadeUp, Magnetic, SplitHeadline } from './ui/Motion';

interface ServicesSectionProps {
  onSelectService: (platform: PlatformChoice) => void;
}

const ServiceCard: React.FC<{
  service: ServiceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onSelect: (p: PlatformChoice) => void;
}> = ({ service, index, total, progress, onSelect }) => {
  const dark = index % 2 === 0;
  // Each card shrinks a little once the cards after it start stacking on top.
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.035]);
  const num = String(index + 1).padStart(2, '0');

  return (
    <div className="lg:sticky lg:h-[min(78vh,620px)]" style={{ top: `calc(96px + ${index * 18}px)` }}>
      <motion.article
        style={{ scale }}
        className={`origin-top h-full rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] will-change-transform ${
          dark ? 'surface-ink' : 'surface'
        }`}
      >
        <div className="p-7 sm:p-10 flex flex-col">
          <div className="flex items-center justify-between gap-4">
            <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${dark ? 'text-[#FB7185]' : 'text-[#E11D48]'}`}>
              {service.badge}
            </span>
            <span className={`text-5xl sm:text-6xl font-black tracking-tighter leading-none ${dark ? 'text-white/10' : 'text-black/[0.06] dark:text-white/10'}`}>
              {num}
            </span>
          </div>
          <h3 className={`mt-4 font-heading font-bold tracking-tight leading-[1.06] text-2xl sm:text-[34px] ${dark ? 'text-white' : 'text-[#101827] dark:text-white'}`}>
            {service.title}
          </h3>
          <p className={`mt-4 text-sm sm:text-[15px] leading-relaxed ${dark ? 'text-white/65' : 'text-neutral-600 dark:text-neutral-400'}`}>
            {service.description}
          </p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5" aria-label={`Key features of ${service.title}`}>
            {service.features.map((feat) => (
              <li key={feat} className={`flex items-start gap-2 text-[13px] leading-snug ${dark ? 'text-white/80' : 'text-neutral-700 dark:text-neutral-300'}`}>
                <Check className="w-4 h-4 text-[#E11D48] shrink-0 mt-px" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <Magnetic>
              <button
                type="button"
                onClick={() => onSelect(service.platform)}
                className="group btn-pill btn-pill-brand text-sm pl-6 pr-2 py-2"
              >
                Inquire for {service.platform === 'Both' ? 'Cross-Platform' : service.platform}
                <span className="w-9 h-9 rounded-full bg-white/20 inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="relative hidden lg:block m-3 ml-0 rounded-[24px] overflow-hidden">
          <img
            src={service.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/assets/taskmare/home-graphics.png';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <span className="absolute left-5 bottom-5 rounded-full bg-white/90 text-[#101827] px-3.5 py-1.5 text-xs font-bold">
            {service.platform === 'Both' ? 'Android + iOS' : service.platform}
          </span>
        </div>
      </motion.article>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });

  return (
    <section id="services" aria-labelledby="services-heading" className="px-2 sm:px-3">
      <div className="bg-sheet rounded-[28px] sm:rounded-[40px] border border-white/80 dark:border-white/5 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <FadeUp>
                <SectionTag>Services</SectionTag>
              </FadeUp>
              <SplitHeadline
                id="services-heading"
                className="mt-5 font-heading font-bold tracking-tight text-[#101827] dark:text-white text-4xl sm:text-5xl lg:text-[60px] leading-[1.02]"
                segments={['Mobile App & Custom Software', { text: 'Development Services', className: 'text-fade' }]}
              />
            </div>
            <FadeUp className="lg:col-span-5" delay={0.15}>
              <p className="text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                From early product architecture to store release, we build production-grade Android apps, iOS applications, Flutter builds, and custom business software tailored to your goals. 100% scratch-built code with milestone-based delivery.
              </p>
            </FadeUp>
          </div>

          {/* Stacking cards */}
          <div ref={stackRef} className="mt-12 sm:mt-16 flex flex-col gap-5 lg:gap-8">
            {SERVICES.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                total={SERVICES.length}
                progress={scrollYProgress}
                onSelect={onSelectService}
              />
            ))}
          </div>

          {/* AI banner */}
          <FadeUp className="mt-20 sm:mt-28">
            <div className="group relative overflow-hidden rounded-[32px] bg-[#0B0D11] text-white p-8 sm:p-12 border border-white/5">
              <div className="absolute -right-[55%] sm:-right-40 lg:-right-10 -top-[45%] h-[190%] aspect-square transition-transform duration-[1.6s] ease-out group-hover:-translate-x-6">
                <BrandSwoosh className="w-full h-full opacity-75" />
              </div>
              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FB7185]">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  AI Labs · Generative AI Studio
                </span>
                <h3 className="mt-4 text-3xl sm:text-[40px] font-bold tracking-tight leading-[1.08]">
                  OpenAI, Gemini &amp; Custom LLM Integrations <span className="text-white/40">Built Into Your App</span>
                </h3>
                <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">
                  We don&apos;t just build generic wrappers. We integrate intelligent assistants, natural-language search, smart recommendations, and workflow automations into production apps with real user impact.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                  <Magnetic>
                    <button type="button" onClick={() => onSelectService('AI & Software')} className="btn-pill btn-pill-brand text-sm px-6 py-3.5">
                      Discuss AI Integration
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </Magnetic>
                  <span className="text-xs text-white/45 font-medium max-w-xs">
                    Models supported: OpenAI GPT-4o, Google Gemini 2.5/Flash, Anthropic &amp; Local Embeddings
                  </span>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};
