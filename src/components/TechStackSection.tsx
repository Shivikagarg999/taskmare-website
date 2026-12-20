import React from 'react';
import { TECH_STACK } from '../data/siteContent';
import { Smartphone, Globe, Server, Sparkles, CreditCard, Truck, ArrowUpRight } from 'lucide-react';
import { SectionTag } from './ui/Studio';
import { FadeUp, Magnetic, Marquee, SplitHeadline, Stagger, StaggerItem } from './ui/Motion';

interface TechStackSectionProps {
  onOpenEnquiry?: () => void;
}

const ICONS: Record<string, React.ElementType> = {
  'Mobile & Android': Smartphone,
  'Web & SaaS': Globe,
  'Backend & APIs': Server,
  'Indian Fintech & Rails': CreditCard,
  'AI & Bharat Intelligence': Sparkles,
  'Data & Logistics': Truck,
};

const FEATURED = 'AI & Bharat Intelligence';
const ALL_ITEMS = TECH_STACK.flatMap((t) => t.items);
const HALF = Math.ceil(ALL_ITEMS.length / 2);

export const TechStackSection: React.FC<TechStackSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="tech-stack" aria-labelledby="tech-stack-heading" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <FadeUp>
            <SectionTag>Tech Stack &amp; Web Development Best Practices</SectionTag>
          </FadeUp>
          <SplitHeadline
            id="tech-stack-heading"
            className="mt-5 font-heading font-bold tracking-tight text-[#101827] dark:text-white text-4xl sm:text-5xl lg:text-[60px] leading-[1.04]"
            segments={['Battle-tested frameworks.', { text: 'Built for scale.', className: 'text-fade' }]}
          />
          <FadeUp delay={0.2}>
          <p className="mt-5 text-[15px] sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            From native Android and Flutter app development to Next.js, Python microservices, and Google Gemini AI—we select the right architecture for your product, not recycled templates.
          </p>
          </FadeUp>
        </div>
      </div>

      {/* Tech marquee rows (full-bleed) */}
      <div className="mt-12 sm:mt-16 space-y-3" aria-hidden="true">
        <Marquee
          items={ALL_ITEMS.slice(0, HALF)}
          speed={70}
          separator=""
          itemClassName="surface rounded-full px-5 py-2.5 text-sm font-semibold text-[#101827] dark:text-white whitespace-nowrap"
        />
        <Marquee
          items={ALL_ITEMS.slice(HALF)}
          speed={70}
          reverse
          separator=""
          itemClassName="rounded-full px-5 py-2.5 text-sm font-semibold text-neutral-500 dark:text-neutral-400 border border-black/10 dark:border-white/10 whitespace-nowrap"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Stagger className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TECH_STACK.map((tech, i) => {
            const Icon = ICONS[tech.category] ?? Server;
            const featured = tech.category === FEATURED;
            return (
              <StaggerItem key={tech.category}>
                <div
                  className={`group h-full rounded-[28px] p-6 sm:p-7 flex flex-col transition-transform duration-300 hover:-translate-y-1 ${
                    featured ? 'surface-ink' : 'surface'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`w-12 h-12 rounded-2xl inline-flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110 ${
                        featured
                          ? 'bg-gradient-to-b from-[#FB7185] to-[#BE123C] text-white shadow-[0_10px_24px_-8px_rgba(225,29,72,0.8)]'
                          : 'bg-[#E11D48]/8 text-[#E11D48] dark:bg-[#E11D48]/15'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className={`text-sm font-mono ${featured ? 'text-white/50' : 'text-neutral-400'}`}>
                      ({String(i + 1).padStart(2, '0')})
                    </span>
                  </div>

                  <h3 className={`mt-6 text-xl font-bold tracking-tight ${featured ? 'text-white' : 'text-[#101827] dark:text-white'}`}>
                    {tech.category}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tech.items.map((item) => (
                      <span
                        key={item}
                        className={
                          featured
                            ? 'chip-ink !text-[11.5px]'
                            : 'inline-flex items-center px-3 py-1.5 rounded-full text-[11.5px] font-semibold text-neutral-600 dark:text-neutral-300 bg-black/[0.035] dark:bg-white/[0.06] border border-black/[0.04] dark:border-white/[0.06]'
                        }
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className={`mt-auto pt-6 flex items-center justify-between text-[11px] font-mono ${featured ? 'text-white/50' : 'text-neutral-400'}`}>
                    <span>Stack Tier</span>
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#E11D48]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" />
                      Production Ready
                    </span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <FadeUp className="mt-10">
          <div className="surface rounded-[28px] sm:rounded-full p-6 sm:pl-9 sm:pr-3 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#E11D48]">From idea to launch, and beyond</span>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                Planning, development, integrations, deployment and post-launch support handled as one connected product journey.
              </p>
            </div>
            {onOpenEnquiry && (
              <Magnetic className="shrink-0 self-start sm:self-auto"><button type="button" onClick={onOpenEnquiry} className="btn-pill btn-pill-ink text-sm pl-6 pr-2 py-2">
                Discuss Your Stack
                <span className="w-9 h-9 rounded-full bg-[#E11D48] text-white inline-flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button></Magnetic>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  );
};
