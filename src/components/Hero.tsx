import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Smartphone, Sparkles, Code2, CreditCard, Server, Database, MessageSquare, GitBranch, ShieldCheck } from 'lucide-react';
import { BRAND_ASSETS, TECH_STACK } from '../data/siteContent';
import { BrandSwoosh } from './ui/Studio';
import { EASE, Magnetic, Marquee, SplitHeadline } from './ui/Motion';

interface HeroProps {
  onOpenEnquiry: (platform?: 'Android' | 'iOS' | 'Both') => void;
}

const MARQUEE_ITEMS = TECH_STACK.flatMap((t) => t.items.slice(0, 3));

const PROOF = [
  { icon: MessageSquare, label: 'Senior developers on WhatsApp' },
  { icon: GitBranch, label: 'Staging builds every two weeks' },
  { icon: ShieldCheck, label: '100% source code ownership' },
];

/** Icon badge that sits on an orbit ring and counter-rotates to stay upright. */
const OrbitBadge: React.FC<{
  icon: React.ElementType;
  pos: string;
  duration: number;
  ringReversed?: boolean;
  tone?: 'brand' | 'light';
  label?: string;
  labelTone?: 'ink' | 'light';
}> = ({ icon: Icon, pos, duration, ringReversed = false, tone = 'light', label, labelTone = 'light' }) => (
  <span className={`absolute -translate-x-1/2 -translate-y-1/2 ${pos}`}>
    <span
      className="orbit-counter block"
      style={{ animationDuration: `${duration}s`, animationDirection: ringReversed ? 'normal' : 'reverse' }}
    >
      <span
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-[0_14px_30px_-12px_rgba(16,24,39,0.45)] ${
          tone === 'brand'
            ? 'bg-gradient-to-b from-[#FB7185] to-[#BE123C] text-white'
            : 'bg-white text-[#E11D48] dark:bg-[#1A1F2B] border border-black/5 dark:border-white/10'
        }`}
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
      </span>
      {label && (
        <span
          className={`absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] sm:text-xs font-bold shadow-lg ${
            labelTone === 'ink'
              ? 'bg-[#101827] text-white dark:bg-white dark:text-[#101827]'
              : 'bg-white text-[#101827] dark:bg-[#1A1F2B] dark:text-white border border-black/5 dark:border-white/10'
          }`}
        >
          {label}
        </span>
      )}
    </span>
  </span>
);

const Orbit: React.FC = () => (
  <div className="relative aspect-square w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[520px] mx-auto">
    {/* Outer ring */}
    <div className="orbit-ring z-10 border border-dashed border-black/10 dark:border-white/10" style={{ animationDuration: '60s' }}>
      <OrbitBadge icon={Smartphone} pos="left-1/2 top-0" duration={60} tone="brand" label="Android & iOS" labelTone="ink" />
      <OrbitBadge icon={CreditCard} pos="left-[6.7%] top-[75%]" duration={60} label="UPI · Razorpay" />
      <OrbitBadge icon={Database} pos="left-[93.3%] top-[75%]" duration={60} label="Cloud & APIs" />
    </div>
    {/* Inner ring */}
    <div className="orbit-ring inset-[19%] border border-black/[0.07] dark:border-white/[0.08]" style={{ animationDuration: '38s', animationDirection: 'reverse' }}>
      <OrbitBadge icon={Sparkles} pos="left-[93.3%] top-[25%]" duration={38} ringReversed />
      <OrbitBadge icon={Code2} pos="left-[6.7%] top-[25%]" duration={38} ringReversed />
      <OrbitBadge icon={Server} pos="left-1/2 top-full" duration={38} ringReversed tone="brand" />
    </div>
    {/* Core */}
    <div className="absolute inset-[34%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#FFD1D9_0%,#FB7185_18%,#E11D48_46%,#881337_80%,#3B0716_100%)] shadow-[0_40px_80px_-20px_rgba(225,29,72,0.7),inset_0_-12px_30px_rgba(0,0,0,0.35),inset_0_10px_24px_rgba(255,255,255,0.35)] flex items-center justify-center">
      <span className="w-[46%] h-[46%] rounded-[30%] bg-white/95 shadow-xl flex items-center justify-center rotate-[-8deg]">
        <img src={BRAND_ASSETS.logo} alt="" className="w-[70%] h-[70%] object-contain" />
      </span>
    </div>
  </div>
);

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const swooshY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative px-2 sm:px-3 pt-2 sm:pt-3">
      <div className="hero-sheet relative overflow-hidden rounded-[28px] sm:rounded-[40px] border border-white/70 dark:border-white/5">
        <motion.div style={{ y: swooshY }} className="absolute -right-[70%] top-[52%] h-[62%] sm:-right-[20%] sm:top-[-12%] sm:h-[110%] lg:-right-[6%] aspect-square pointer-events-none">
          <BrandSwoosh className="w-full h-full opacity-80 dark:opacity-70" />
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 grid-bg-light opacity-50 [mask-image:radial-gradient(60%_60%_at_30%_45%,#000,transparent)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* Copy */}
          <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="section-tag"
            >
              Android · iOS · AI · Custom Software
            </motion.span>

            <SplitHeadline
              as="h1"
              id="hero-heading"
              animateOnMount
              delay={0.15}
              className="mt-6 font-heading font-bold text-[#101827] dark:text-white tracking-tight leading-[1.02] text-[40px] sm:text-6xl xl:text-[78px]"
              segments={[
                'Custom Mobile App &',
                { text: 'Software Development', className: 'text-[#E11D48]' },
                'Company',
                { text: 'in India', className: 'text-fade' },
              ]}
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
              className="mt-6 text-[15px] sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-xl"
            >
              We design and engineer custom Android mobile apps, iOS applications, Flutter builds, and custom business software from scratch. Speak directly with senior developers on WhatsApp, test interactive staging builds on your phone every two weeks, and own 100% of your source code from day one.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <Magnetic>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry()}
                  className="group btn-pill btn-pill-ink w-full text-sm sm:text-[15px] pl-6 pr-2 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
                >
                  <span>Get Free Project Estimate (₹ INR)</span>
                  <span className="w-9 h-9 rounded-full bg-[#E11D48] text-white inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              </Magnetic>
              <Magnetic>
                <a href="#services" className="btn-pill btn-pill-light w-full text-sm sm:text-[15px] px-6 py-3.5">
                  Explore Services
                </a>
              </Magnetic>
            </motion.div>

            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.05 } } }}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3"
            >
              {PROOF.map(({ icon: Icon, label }) => (
                <motion.li
                  key={label}
                  variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}
                  className="flex items-center gap-2 text-[13px] font-semibold text-neutral-600 dark:text-neutral-300"
                >
                  <span className="w-7 h-7 rounded-full bg-[#E11D48]/10 text-[#E11D48] inline-flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  {label}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Orbit visual */}
          <motion.div
            style={{ y: orbitY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.3 }}
            className="lg:col-span-5 px-6 sm:px-0"
          >
            <Orbit />
          </motion.div>
        </div>

        {/* Tech marquee */}
        <div className="relative z-10 border-t border-black/5 dark:border-white/10 py-5 mt-6">
          <Marquee
            items={MARQUEE_ITEMS}
            speed={55}
            itemClassName="text-sm sm:text-base font-bold text-neutral-500 dark:text-neutral-400 whitespace-nowrap"
            separator={<span className="text-[#E11D48]">✦</span>}
          />
        </div>
      </div>
    </section>
  );
};
