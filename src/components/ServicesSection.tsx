import React, { useEffect, useState } from 'react';
import { SERVICES } from '../data/siteContent';
import { PlatformChoice } from '../types';
import { ArrowUpRight, Plus, Sparkles } from 'lucide-react';
import { BrandSwoosh, Reveal, SectionTag } from './ui/Studio';

interface ServicesSectionProps {
  onSelectService: (platform: PlatformChoice) => void;
}

type Filter = 'all' | 'mobile' | 'ai' | 'backend';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'mobile', label: 'Mobile App Development' },
  { id: 'ai', label: 'AI Software Development' },
  { id: 'backend', label: 'Custom Business Software & Backend' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [filter, setFilter] = useState<Filter>('all');

  const filteredServices = SERVICES.filter((service) => {
    if (filter === 'all') return true;
    if (filter === 'mobile') return service.platform === 'Android' || service.platform === 'iOS' || service.id === 'stores';
    if (filter === 'ai') return service.id === 'ai-development';
    if (filter === 'backend') return service.id === 'software' || service.id === 'backend';
    return true;
  });

  const [openId, setOpenId] = useState<string>(filteredServices[0]?.id ?? '');

  useEffect(() => {
    setOpenId(filteredServices[0]?.id ?? '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  return (
    <section id="services" aria-labelledby="services-heading" className="px-2 sm:px-3">
      <div className="bg-sheet rounded-[28px] sm:rounded-[40px] border border-white/80 dark:border-white/5 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left: intro */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <SectionTag>Services</SectionTag>
                  <h2
                    id="services-heading"
                    className="mt-5 font-heading font-bold tracking-tight text-[#101827] dark:text-white text-4xl sm:text-5xl leading-[1.04]"
                  >
                    Mobile App &amp; Custom Software <span className="text-fade">Development Services</span>
                  </h2>
                  <p className="mt-5 text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    From early product architecture to store release, we build production-grade Android apps, iOS applications, Flutter builds, and custom business software tailored to your goals. 100% scratch-built code with milestone-based delivery.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter services">
                    {FILTERS.map((f) => {
                      const isActive = filter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFilter(f.id)}
                          aria-pressed={isActive}
                          className={`btn-pill text-xs px-4 py-2.5 ${
                            isActive ? 'btn-pill-ink' : 'btn-pill-light text-neutral-600 dark:text-neutral-300'
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Right: stacked accordion */}
            <div className="lg:col-span-7 flex flex-col gap-3.5">
              {filteredServices.map((service, index) => {
                const isOpen = openId === service.id;
                const num = String(SERVICES.indexOf(service) + 1).padStart(2, '0');
                return (
                  <Reveal key={service.id} delay={index * 60}>
                    <div
                      className={`rounded-[28px] transition-all duration-500 overflow-hidden ${
                        isOpen ? 'surface-ink' : 'surface hover:-translate-y-0.5'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? '' : service.id)}
                        aria-expanded={isOpen}
                        aria-controls={`service-panel-${service.id}`}
                        className="w-full text-left flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-7 pb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E11D48] rounded-[28px]"
                      >
                        <h3
                          className={`font-heading font-bold tracking-tight leading-[1.1] transition-all ${
                            isOpen ? 'text-white text-2xl sm:text-[32px]' : 'text-[#101827] dark:text-white text-lg sm:text-[22px]'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <span className="flex items-center gap-3 shrink-0 pt-1">
                          <span className={`text-sm font-mono ${isOpen ? 'text-white/70' : 'text-neutral-400'}`}>({num})</span>
                          {!isOpen && (
                            <span className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 inline-flex items-center justify-center text-neutral-600 dark:text-neutral-300">
                              <Plus className="w-4 h-4" aria-hidden="true" />
                            </span>
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div id={`service-panel-${service.id}`} className="px-6 sm:px-8 pb-7 sm:pb-8 animate-in fade-in duration-500">
                          <div className="grid grid-cols-1 sm:grid-cols-[1fr_180px] gap-6 items-start">
                            <p className="text-sm text-white/70 leading-relaxed">{service.description}</p>
                            <div className="hidden sm:block relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10">
                              <img
                                src={service.image}
                                alt=""
                                className="w-full h-full object-cover"
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = '/assets/taskmare/home-graphics.png';
                                }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                            </div>
                          </div>

                          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Key features of ${service.title}`}>
                            {service.features.map((feat) => (
                              <li key={feat} className="chip-ink">
                                {feat}
                              </li>
                            ))}
                          </ul>

                          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                            {service.badge && (
                              <span className="text-[11px] font-mono uppercase tracking-wider text-white/50">{service.badge}</span>
                            )}
                            <button
                              type="button"
                              onClick={() => onSelectService(service.platform)}
                              className="btn-pill btn-pill-brand text-xs sm:text-sm pl-5 pr-1.5 py-1.5"
                            >
                              Inquire for {service.platform === 'Both' ? 'Cross-Platform' : service.platform}
                              <span className="w-8 h-8 rounded-full bg-white/20 inline-flex items-center justify-center">
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                              </span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* AI banner */}
          <Reveal className="mt-16 sm:mt-24">
            <div className="relative overflow-hidden rounded-[32px] bg-[#0B0D11] text-white p-8 sm:p-12 border border-white/5">
              <BrandSwoosh className="absolute -right-[55%] sm:-right-40 lg:-right-10 -top-[45%] h-[190%] w-auto opacity-75" />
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
                  <button
                    type="button"
                    onClick={() => onSelectService('AI & Software')}
                    className="btn-pill btn-pill-brand text-sm px-6 py-3.5 self-start"
                  >
                    Discuss AI Integration
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-white/45 font-medium max-w-xs">
                    Models supported: OpenAI GPT-4o, Google Gemini 2.5/Flash, Anthropic &amp; Local Embeddings
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
