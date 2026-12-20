import React, { useMemo, useState } from 'react';
import { FAQ_ITEMS } from '../data/siteContent';
import { Plus, ArrowUpRight } from 'lucide-react';
import { SectionTag } from './ui/Studio';
import { AnimatePresence, motion } from 'motion/react';
import { EASE, FadeUp, Magnetic, SplitHeadline, Stagger, StaggerItem } from './ui/Motion';

interface FAQSectionProps {
  onOpenEnquiry: () => void;
}

// The five questions people ask most, in this order.
const FEATURED_IDS = ['faq-pricing', 'faq-timeline', 'faq-cross-platform', 'faq-ownership', 'faq-warranty'];
const FAQS = FEATURED_IDS.map((id) => FAQ_ITEMS.find((f) => f.id === id)).filter(
  (f): f is (typeof FAQ_ITEMS)[number] => Boolean(f)
);

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenEnquiry }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  // Schema.org FAQPage structured data for the questions shown on the page
  const faqSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    }),
    []
  );

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 sm:py-28 px-2 sm:px-3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="max-w-6xl mx-auto rounded-[28px] sm:rounded-[36px] bg-white dark:bg-[#0F1217] border border-black/[0.05] dark:border-white/[0.07] shadow-[0_30px_80px_-50px_rgba(16,24,39,0.35)] p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-14 gap-y-10">
          {/* Left: heading + contact */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <FadeUp>
              <SectionTag>FAQ</SectionTag>
            </FadeUp>
            <SplitHeadline
              id="faq-heading"
              className="mt-5 font-heading font-bold tracking-[-0.035em] text-[#0B0D11] dark:text-white text-4xl sm:text-5xl leading-[1.04]"
              segments={['Frequently asked', { text: 'questions', className: 'text-fade' }]}
            />

          </div>

          <div className="order-last lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 self-end">
            <FadeUp delay={0.15}>
              <h3 className="text-lg font-bold tracking-tight text-[#0B0D11] dark:text-white">Still have a question?</h3>
              <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-xs">
                Talk directly with our lead engineer about your scope, stack or timeline. The consultation is free.
              </p>
              <Magnetic className="mt-6 inline-block">
                <button type="button" onClick={onOpenEnquiry} className="group btn-pill btn-pill-brand text-sm pl-6 pr-2 py-2">
                  Contact Us
                  <span className="w-9 h-9 rounded-full bg-white/20 inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              </Magnetic>
            </FadeUp>
          </div>

          {/* Right: accordion */}
          <Stagger className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 space-y-3" gap={0.07}>
            {FAQS.map((faq, i) => {
              const isOpen = openId === faq.id;
              return (
                <StaggerItem key={faq.id}>
                  <div
                    className={`rounded-2xl transition-colors duration-300 ${
                      isOpen
                        ? 'bg-[#F6F5F3] dark:bg-white/[0.06]'
                        : 'bg-[#FAFAF9] dark:bg-white/[0.03] hover:bg-[#F6F5F3] dark:hover:bg-white/[0.05]'
                    } border border-black/[0.04] dark:border-white/[0.06]`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full text-left px-5 sm:px-6 py-5 flex items-center gap-4 sm:gap-6 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${faq.id}`}
                      id={`faq-question-${faq.id}`}
                    >
                      <span className="shrink-0 text-sm font-mono text-neutral-400">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1 text-[15px] sm:text-base font-semibold text-[#0B0D11] dark:text-white leading-snug">{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center transition-all duration-300 ${
                          isOpen ? 'rotate-45 bg-[#E11D48] text-white' : 'text-[#0B0D11] dark:text-white'
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div
                            id={`faq-answer-${faq.id}`}
                            role="region"
                            aria-labelledby={`faq-question-${faq.id}`}
                            className="pl-[3.25rem] sm:pl-[4.25rem] pr-6 sm:pr-14 pb-6 -mt-1"
                          >
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
};
