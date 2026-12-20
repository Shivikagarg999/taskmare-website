import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Smartphone, Sparkles, MessageSquare, GitBranch, ShieldCheck } from 'lucide-react';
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

/** Phones showcase with a mouse-follow 3D tilt and two pinned labels. */
const Showcase: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className="relative mx-auto w-full max-w-[560px] [perspective:1200px]">
      {/* Soft brand glow */}
      <div aria-hidden="true" className="absolute inset-[8%] rounded-[40px] bg-[#E11D48]/35 blur-[70px]" />

      <motion.div style={{ rotateX, rotateY }} className="relative will-change-transform [transform-style:preserve-3d]">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] border-[6px] border-white dark:border-white/10 bg-neutral-900 shadow-[0_40px_80px_-30px_rgba(16,24,39,0.55)] aspect-[4/3]">
          <img
            src={BRAND_ASSETS.heroGraphic}
            alt="Custom mobile apps designed and built by Taskmare Labs"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            decoding="async"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/assets/taskmare/home-graphics.png';
            }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        </div>

        {/* Pinned label: platforms */}
        <div
          style={{ transform: 'translateZ(40px)' }}
          className="absolute -left-3 sm:-left-8 top-6 sm:top-10 flex items-center gap-2.5 rounded-2xl bg-white dark:bg-[#1A1F2B] border border-black/5 dark:border-white/10 pl-2 pr-4 py-2 shadow-[0_18px_40px_-16px_rgba(16,24,39,0.45)]"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#FB7185] to-[#BE123C] text-white inline-flex items-center justify-center">
            <Smartphone className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-bold text-[#101827] dark:text-white">Android &amp; iOS</span>
            <span className="block text-[11px] font-medium text-neutral-500 dark:text-neutral-400">Kotlin · Swift · Flutter</span>
          </span>
        </div>

        {/* Pinned label: AI */}
        <div
          style={{ transform: 'translateZ(60px)' }}
          className="absolute -right-3 sm:-right-6 -bottom-5 sm:-bottom-6 flex items-center gap-2.5 rounded-2xl bg-[#101827] dark:bg-white pl-2 pr-4 py-2 shadow-[0_18px_40px_-16px_rgba(16,24,39,0.6)]"
        >
          <span className="w-9 h-9 rounded-xl bg-white/10 dark:bg-[#E11D48]/10 text-[#FB7185] dark:text-[#E11D48] inline-flex items-center justify-center">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-bold text-white dark:text-[#101827]">AI built in</span>
            <span className="block text-[11px] font-medium text-white/55 dark:text-neutral-500">Gemini · Claude · RAG</span>
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const swooshY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative px-2 sm:px-3 pt-2 sm:pt-3">
      <div className="hero-sheet relative overflow-hidden rounded-[28px] sm:rounded-[40px] border border-white/70 dark:border-white/5">
        <motion.div style={{ y: swooshY }} className="absolute -right-[70%] top-[52%] h-[62%] sm:-right-[20%] sm:top-[-12%] sm:h-[110%] lg:-right-[6%] aspect-square pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,#000_30%)] sm:[mask-image:none]">
          <BrandSwoosh className="w-full h-full opacity-80 dark:opacity-70" />
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 grid-bg-light opacity-50 [mask-image:radial-gradient(60%_60%_at_30%_45%,#000,transparent)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* Copy */}
          <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
            <SplitHeadline
              as="h1"
              id="hero-heading"
              animateOnMount
              delay={0.15}
              className="font-heading font-bold text-[#101827] dark:text-white tracking-tight leading-[1.02] text-[40px] sm:text-6xl xl:text-[78px]"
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
            <Showcase />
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
