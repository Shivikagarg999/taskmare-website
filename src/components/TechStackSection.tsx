import React from 'react';
import { TECH_STACK } from '../data/siteContent';
import { Smartphone, Globe, Server, BrainCircuit, CreditCard, Truck, ArrowUpRight } from 'lucide-react';
import { SectionTag } from './ui/Studio';
import { FadeUp, Magnetic, Marquee, SplitHeadline, Stagger, StaggerItem } from './ui/Motion';

interface TechStackSectionProps {
  onOpenEnquiry?: () => void;
}

const LOOKS: Record<string, { icon: React.ElementType; bg: string; ink: string; tag: string }> = {
  'Mobile & Android': { icon: Smartphone, bg: 'from-[#6E9E98] to-[#B5D0CB]', ink: 'text-[#4E7F79]', tag: 'Mobile' },
  'Web & SaaS': { icon: Globe, bg: 'from-[#0F141B] to-[#26303D]', ink: 'text-[#101827]', tag: 'Web' },
  'Backend & APIs': { icon: Server, bg: 'from-[#B97C4B] to-[#E2B88E]', ink: 'text-[#9A5F31]', tag: 'Backend' },
  'Indian Fintech & Rails': { icon: CreditCard, bg: 'from-[#2F95CF] to-[#86C9EE]', ink: 'text-[#2386BF]', tag: 'Fintech' },
  'AI & Bharat Intelligence': { icon: BrainCircuit, bg: 'from-[#E9677D] to-[#F7B2BC]', ink: 'text-[#E11D48]', tag: 'AI' },
  'Data & Logistics': { icon: Truck, bg: 'from-[#4F9EE6] to-[#B4DAFA]', ink: 'text-[#2F7FC9]', tag: 'Data & Ops' },
};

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
        <Stagger className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:auto-rows-[300px]">
          {TECH_STACK.map((tech, i) => {
            const look = LOOKS[tech.category] ?? LOOKS['Backend & APIs'];
            const Icon = look.icon;
            const wide = i === 0 || i === TECH_STACK.length - 1;
            return (
              <StaggerItem key={tech.category} className={wide ? 'sm:col-span-2' : ''}>
                <article
                  className={`group relative h-full min-h-[280px] overflow-hidden rounded-[22px] p-6 sm:p-7 flex flex-col bg-gradient-to-br ${look.bg} shadow-[0_18px_40px_-24px_rgba(16,24,39,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5`}
                >
                  {/* soft light sweep */}
                  <span aria-hidden="true" className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 rounded-full bg-white/25 blur-3xl" />

                  <span className="relative text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">{look.tag}</span>
                  <h3 className={`relative mt-3 font-heading font-bold tracking-tight text-white leading-[1.12] text-[22px] sm:text-[24px] ${wide ? 'max-w-[15rem]' : 'max-w-[11rem]'}`}>
                    {tech.category}
                  </h3>
                  <p className={`relative mt-2.5 text-[12px] leading-relaxed text-white/80 ${wide ? 'max-w-[16rem]' : 'max-w-[10.5rem]'}`}>
                    {tech.items.slice(0, 3).join(' · ')}
                  </p>

                  <span className={`relative mt-auto self-start inline-flex items-center rounded-md bg-white px-3.5 py-2 text-[11px] font-semibold shadow-sm ${look.ink}`}>
                    {tech.items.length} technologies
                  </span>

                  {/* floating object */}
                  <span
                    aria-hidden="true"
                    className={`absolute inline-flex items-center justify-center rounded-[26px] bg-white shadow-[0_24px_40px_-18px_rgba(16,24,39,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:rotate-[-4deg] ${look.ink} ${
                      wide
                        ? 'right-6 sm:right-10 top-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 rotate-[10deg]'
                        : '-right-3 -bottom-3 w-24 h-24 sm:w-28 sm:h-28 rotate-[-12deg]'
                    }`}
                  >
                    <Icon className={wide ? 'w-10 h-10 sm:w-14 sm:h-14' : 'w-10 h-10 sm:w-12 sm:h-12'} strokeWidth={1.6} />
                  </span>
                </article>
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
