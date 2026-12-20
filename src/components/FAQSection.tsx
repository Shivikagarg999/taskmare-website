import React, { useState, useMemo } from 'react';
import { FAQ_ITEMS, BRAND } from '../data/siteContent';
import { FAQItem } from '../types';
import { 
  ChevronDown, 
  HelpCircle, 
  Search, 
  MessageSquare, 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  X
} from 'lucide-react';
import { SectionTag } from './ui/Studio';
import { AnimatePresence, motion } from 'motion/react';
import { EASE, FadeUp, Magnetic, SplitHeadline } from './ui/Motion';

interface FAQSectionProps {
  onOpenEnquiry: () => void;
}

type CategoryFilter = 'All' | 'Pricing & Timelines' | 'Ownership & Legal' | 'Tech & Stores' | 'Process & Support';

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenEnquiry }) => {
  // State for active open questions (store set of IDs to allow multiple or single)
  const [openIds, setOpenIds] = useState<string[]>(['faq-pricing', 'faq-ownership']);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: CategoryFilter[] = [
    'All',
    'Pricing & Timelines',
    'Ownership & Legal',
    'Tech & Stores',
    'Process & Support',
  ];

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setOpenIds(filteredFaqs.map((faq) => faq.id));
  };

  const collapseAll = () => {
    setOpenIds([]);
  };

  // Filter FAQs based on category and search query
  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((faq) => {
      const matchesCategory =
        activeCategory === 'All' || faq.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (faq.highlight && faq.highlight.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Schema.org FAQPage structured data for rich snippets in Google search
  const faqSchema = useMemo(() => {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
  }, []);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 sm:py-28">
      {/* Injected FAQPage Structured Data for Google SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <FadeUp>
            <SectionTag>Frequently Asked Questions</SectionTag>
          </FadeUp>
          <SplitHeadline
            id="faq-heading"
            className="mt-5 font-heading font-bold tracking-tight text-[#101827] dark:text-white text-3xl sm:text-5xl leading-[1.06]"
            segments={['Clear answers about mobile app', { text: '& custom software development', className: 'text-fade' }]}
          />
          <FadeUp delay={0.15}>
          <p className="mt-5 text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Whether you are evaluating native Android, Flutter app development, or custom business software, here are clear answers about our pricing in INR (₹), timelines, Google Play approvals, and 100% source code ownership.
          </p>
          </FadeUp>
        </div>

        {/* Search + categories */}
        <FadeUp className="mt-10 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g., pricing, Flutter, NDA, App Store)..."
                className="surface w-full pl-12 pr-11 py-3.5 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#E11D48]/30 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                aria-label="Search frequently asked questions"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button type="button" onClick={expandAll} className="btn-pill btn-pill-light text-xs px-4 py-2.5">
                Expand All
              </button>
              <button type="button" onClick={collapseAll} className="btn-pill btn-pill-light text-xs px-4 py-2.5">
                Collapse All
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  className={`btn-pill text-xs px-4 py-2 whitespace-nowrap ${
                    isActive ? 'btn-pill-ink' : 'text-neutral-600 dark:text-neutral-400 hover:text-[#101827] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Accordion */}
        <div className="mt-6 space-y-3" role="list">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  role="listitem"
                  className={`surface overflow-hidden transition-[border-radius,transform] duration-500 hover:-translate-y-0.5 ${isOpen ? 'rounded-[28px]' : 'rounded-[28px] sm:rounded-[40px]'}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left px-6 sm:px-8 py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E11D48] rounded-[inherit]"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    id={`faq-question-${faq.id}`}
                  >
                    <h3 className="text-[15px] sm:text-base font-bold text-[#101827] dark:text-white leading-snug">{faq.question}</h3>
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full inline-flex items-center justify-center transition-all duration-300 ${
                        isOpen ? 'rotate-180 bg-[#E11D48] text-white' : 'bg-black/5 dark:bg-white/10 text-neutral-600 dark:text-neutral-300'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                    <div id={`faq-answer-${faq.id}`} role="region" aria-labelledby={`faq-question-${faq.id}`} className="px-6 sm:px-8 pb-7 -mt-1">
                      <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">{faq.answer}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-neutral-500 dark:text-neutral-400">{faq.category}</span>
                        {faq.highlight && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            {faq.highlight}
                          </span>
                        )}
                      </div>
                    </div>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="surface text-center py-12 px-6 rounded-[28px]">
              <HelpCircle className="w-10 h-10 mx-auto text-neutral-400 mb-3" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#101827] dark:text-white mb-1">No matching answers found</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto mb-4">
                We haven&apos;t listed this specific question yet, but our engineering team can answer it directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="text-xs font-bold text-[#E11D48] hover:underline"
              >
                Clear filters and view all questions
              </button>
            </div>
          )}
        </div>

        {/* Direct support */}
        <FadeUp className="mt-10">
          <div className="surface-ink relative overflow-hidden rounded-[32px] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FB7185]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Have a Custom Technical Requirement?
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight">Discuss architecture, APIs, or timelines directly with our lead engineer</h3>
              <p className="mt-2 text-sm text-white/60">
                No sales pitches. Send over your preliminary notes, API specs, or wireframes for a straightforward feasibility evaluation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
              <Magnetic>
                <button type="button" onClick={onOpenEnquiry} className="btn-pill btn-pill-brand text-sm px-6 py-3.5">
                  Submit Project Scope
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </Magnetic>
              <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-pill text-sm px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white">
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};
