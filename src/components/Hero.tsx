import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import {
  ArrowRight,
  Smartphone,
  Rocket,
  Cpu,
  Code2,
  CreditCard,
  Database,
  IndianRupee,
  Cloud,
  MessageSquare,
  GitBranch,
  ShieldCheck,
  Globe,
} from 'lucide-react';
import { TECH_STACK } from '../data/siteContent';
import { EASE, Magnetic, Marquee } from './ui/Motion';

interface HeroProps {
  onOpenEnquiry: (platform?: 'Android' | 'iOS' | 'Both') => void;
}

const MARQUEE_ITEMS = TECH_STACK.flatMap((t) => t.items.slice(0, 3));

const PROOF = [
  { icon: MessageSquare, label: 'Senior developers on WhatsApp' },
  { icon: GitBranch, label: 'Staging builds every two weeks' },
  { icon: ShieldCheck, label: '100% source code ownership' },
  { icon: Globe, label: 'Clients in India, UAE, US & UK' },
];

/* Inline dark pill with a tilted white icon tile (decorative). */
const InlinePill: React.FC<{ icon: React.ElementType; delay: number; tileSide?: 'left' | 'right' }> = ({
  icon: Icon,
  delay,
  tileSide = 'right',
}) => (
  <span aria-hidden="true" className="relative inline-block align-middle mx-[0.14em] -translate-y-[0.05em] h-[0.78em] w-[1.7em]">
    <motion.span
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={`absolute inset-0 rounded-full bg-gradient-to-b from-[#3A3D44] via-[#16181D] to-[#050608] shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_18px_30px_-14px_rgba(0,0,0,0.6)] dark:from-[#F4F4F5] dark:via-[#E4E4E7] dark:to-[#C9C9CF] ${
        tileSide === 'right' ? 'origin-left' : 'origin-right'
      }`}
    />
    <motion.span
      initial={{ scale: 0, rotate: tileSide === 'right' ? -40 : 40 }}
      animate={{ scale: 1, rotate: tileSide === 'right' ? 12 : -12 }}
      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: delay + 0.45 }}
      className={`absolute top-[-0.12em] w-[0.66em] h-[0.66em] rounded-[0.18em] bg-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] border border-black/5 flex items-center justify-center ${
        tileSide === 'right' ? 'right-[0.1em]' : 'left-[0.1em]'
      }`}
    >
      <Icon className="w-[52%] h-[52%] text-[#0B0D11]" strokeWidth={2.2} />
    </motion.span>
  </span>
);

/* Floating icon tiles with depth (mouse parallax + gentle bob). */
type Tile = {
  icon: React.ElementType;
  pos: React.CSSProperties;
  size: number;
  rotate: number;
  depth: number;
  blur?: number;
  accent?: boolean;
  mobile?: boolean;
};

const TILES: Tile[] = [
  { icon: Smartphone, pos: { top: '13%', left: '9%' }, size: 62, rotate: -14, depth: 38 },
  { icon: Code2, pos: { top: '9%', left: '47%' }, size: 48, rotate: 10, depth: 22, blur: 2.5 },
  { icon: Cpu, pos: { top: '17%', right: '9%' }, size: 70, rotate: 12, depth: 55, accent: true },
  { icon: CreditCard, pos: { top: '47%', left: '2.5%' }, size: 46, rotate: -8, depth: 18, blur: 3.5 },
  { icon: Database, pos: { top: '44%', right: '3%' }, size: 54, rotate: -10, depth: 32, blur: 1.5 },
  { icon: IndianRupee, pos: { bottom: '34%', left: '58%' }, size: 42, rotate: 16, depth: 60 },
  { icon: Cloud, pos: { bottom: '36%', right: '22%' }, size: 38, rotate: -18, depth: 14, blur: 4 },
];

const FloatingTile: React.FC<{ tile: Tile; index: number; mx: MotionValue<number>; my: MotionValue<number> }> = ({
  tile,
  index,
  mx,
  my,
}) => {
  const x = useTransform(mx, (v) => v * tile.depth);
  const y = useTransform(my, (v) => v * tile.depth);
  const Icon = tile.icon;
  return (
    <motion.div
      aria-hidden="true"
      style={{ ...tile.pos, x, y }}
      className={`absolute z-0 will-change-transform ${tile.mobile ? '' : 'hidden md:block'}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.4, rotate: tile.rotate - 30 }}
        animate={{ opacity: 1, scale: 1, rotate: tile.rotate }}
        transition={{ type: 'spring', stiffness: 140, damping: 15, delay: 0.5 + index * 0.08 }}
      >
        <div className={index % 2 ? 'bob-slow' : 'bob'} style={{ filter: tile.blur ? `blur(${tile.blur}px)` : undefined }}>
          <div
            className="rounded-[26%] bg-white dark:bg-[#1A1D24] border border-black/[0.06] dark:border-white/10 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.35)] flex items-center justify-center"
            style={{ width: tile.size, height: tile.size }}
          >
            <Icon
              className={tile.accent ? 'text-[#E11D48]' : 'text-[#0B0D11] dark:text-white'}
              style={{ width: tile.size * 0.42, height: tile.size * 0.42 }}
              strokeWidth={2}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* Word that rises from behind a mask. */
const Word: React.FC<{ children: React.ReactNode; delay: number; className?: string }> = ({ children, delay, className = '' }) => (
  <span className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
    <motion.span
      className={`inline-block will-change-transform ${className}`}
      initial={{ y: '110%' }}
      animate={{ y: '0%' }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  </span>
);

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry }) => {
  const ref = useRef<HTMLElement>(null);

  // Mouse parallax (motion values only; no React re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const headY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const headOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const w = (i: number) => 0.12 + i * 0.07;
  const muted = 'text-neutral-400 dark:text-neutral-500';

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" onPointerMove={onMove} className="relative px-2 sm:px-3 pt-2 sm:pt-3">
      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] bg-white dark:bg-[#0B0D11] border border-black/[0.04] dark:border-white/5">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,transparent_55%,rgba(0,0,0,0.035))] dark:bg-[radial-gradient(80%_60%_at_50%_40%,transparent_55%,rgba(0,0,0,0.5))]"
        />

        {TILES.map((tile, i) => (
          <FloatingTile key={i} tile={tile} index={i} mx={mx} my={my} />
        ))}

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-14 pt-32 sm:pt-36 lg:pt-40">
          <motion.div style={{ y: headY, opacity: headOpacity }}>
            <h1
              id="hero-heading"
              className="font-heading font-semibold text-[#0B0D11] dark:text-white leading-[0.98] tracking-[-0.045em]! text-[42px] sm:text-[6.3vw] xl:text-[98px]"
            >
              <span className="block">
                <Word delay={w(0)}>Custom</Word> <Word delay={w(1)}>Mobile</Word> <Word delay={w(2)}>App</Word>
                <InlinePill icon={Smartphone} delay={0.45} />
              </span>
              <span className="block sm:pl-[0.9em]">
                <Word delay={w(3)}>&amp;</Word> <Word delay={w(4)}>Software</Word> <Word delay={w(5)}>Development</Word>
              </span>
              <span className="block">
                <InlinePill icon={Rocket} delay={0.75} tileSide="left" />
                <Word delay={w(6)}>Company</Word> <Word delay={w(7)} className={muted}>in</Word>{' '}
                <Word delay={w(8)} className={muted}>
                  India<span className="text-[#E11D48]">.</span>
                </Word>
              </span>
            </h1>
          </motion.div>

          {/* Bottom row */}
          <div className="mt-10 sm:mt-14 lg:mt-16 pb-10 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1 }}
              className="lg:col-span-6"
            >
              <p className="text-[14px] sm:text-[15px] text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-md">
                We design and engineer custom Android mobile apps, iOS applications, Flutter builds, and custom business software from scratch. Speak directly with senior developers on WhatsApp, test interactive staging builds on your phone every two weeks, and own 100% of your source code from day one.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry()}
                    className="group btn-pill w-full bg-[#0B0D11] text-white dark:bg-white dark:text-[#0B0D11] text-sm sm:text-[15px] pl-6 pr-2 py-2 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2"
                  >
                    <span className="whitespace-nowrap">Get Free Project Estimate (₹ INR)</span>
                    <span className="w-9 h-9 rounded-full bg-white text-[#0B0D11] dark:bg-[#0B0D11] dark:text-white inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </Magnetic>
                <a
                  href="#services"
                  className="whitespace-nowrap text-sm sm:text-[15px] font-bold text-[#0B0D11] dark:text-white px-4 py-3 text-center underline decoration-black/20 dark:decoration-white/30 underline-offset-[6px] hover:decoration-[#E11D48] transition-colors"
                >
                  Explore Services
                </a>
              </div>
            </motion.div>

            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.15 } } }}
              className="lg:col-span-5 lg:col-start-8 flex flex-col gap-3 lg:items-end"
            >
              {PROOF.map(({ icon: Icon, label }) => (
                <motion.li
                  key={label}
                  variants={{ hidden: { opacity: 0, x: 12 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}
                  className="flex items-center gap-2.5 text-[13px] font-semibold text-neutral-600 dark:text-neutral-300"
                >
                  <span className="w-7 h-7 rounded-full border border-black/10 dark:border-white/15 inline-flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  {label}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>

        {/* Tech marquee */}
        <div className="relative z-10 border-t border-black/[0.06] dark:border-white/10 py-5">
          <Marquee
            items={MARQUEE_ITEMS}
            speed={55}
            itemClassName="text-sm sm:text-base font-semibold text-neutral-400 dark:text-neutral-500 whitespace-nowrap"
            separator={<span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-600" />}
          />
        </div>
      </div>
    </section>
  );
};
