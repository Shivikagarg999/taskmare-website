import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';

/** Shared easing: fast start, long soft landing. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade + rise when scrolled into view (runs once). */
export const FadeUp: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}> = ({ children, className = '', delay = 0, y = 28 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    transition={{ duration: 0.9, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/** Parent that staggers its <StaggerItem> children into view. */
export const Stagger: React.FC<{ children: React.ReactNode; className?: string; gap?: number }> = ({
  children,
  className = '',
  gap = 0.08,
}) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <motion.div
    className={className}
    variants={{
      hidden: { opacity: 0, y: 32, scale: 0.98 },
      show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
    }}
  >
    {children}
  </motion.div>
);

/**
 * Headline whose words slide up from behind a mask, one after another.
 * Pass plain strings or { text, className } segments to colour parts differently.
 */
export const SplitHeadline: React.FC<{
  segments: (string | { text: string; className?: string })[];
  className?: string;
  as?: 'h1' | 'h2';
  id?: string;
  delay?: number;
  animateOnMount?: boolean;
}> = ({ segments, className = '', as = 'h2', id, delay = 0, animateOnMount = false }) => {
  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    const text = typeof seg === 'string' ? seg : seg.text;
    const cls = typeof seg === 'string' ? undefined : seg.className;
    text.split(' ').filter(Boolean).forEach((w) => words.push({ word: w, className: cls }));
  });
  const Tag = motion[as];
  const trigger = animateOnMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };

  return (
    <Tag
      id={id}
      className={className}
      aria-label={words.map((w) => w.word).join(' ')}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`inline-block will-change-transform ${w.className ?? ''}`}
            variants={{
              hidden: { y: '105%', rotate: 4 },
              show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE } },
            }}
          >
            {w.word}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </Tag>
  );
};

/** A word whose opacity follows scroll progress (used by ScrollWords). */
const ScrollWord: React.FC<{ progress: MotionValue<number>; range: [number, number]; children: string }> = ({
  progress,
  range,
  children,
}) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {children}
    </motion.span>
  );
};

/** Paragraph that "lights up" word by word as it scrolls through the viewport. */
export const ScrollWords: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </ScrollWord>
        ))}
      </span>
    </p>
  );
};

/** Wrapper that pulls its child slightly toward the cursor (desktop only, no re-renders). */
export const Magnetic: React.FC<{ children: React.ReactNode; className?: string; strength?: number }> = ({
  children,
  className = '',
  strength = 0.25,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ x: sx, y: sy }} className={`inline-flex ${className}`}>
      {children}
    </motion.div>
  );
};

/** Infinite CSS marquee (compositor-only transform animation). */
export const Marquee: React.FC<{
  items: string[];
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  separator?: React.ReactNode;
  speed?: number;
}> = ({ items, reverse = false, className = '', itemClassName = '', separator = '✦', speed = 40 }) => {
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className={itemClassName}>{item}</span>
          {separator === '' ? <span className="w-3" /> : <span className="mx-6 sm:mx-8 opacity-60">{separator}</span>}
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {row}
        {row}
      </div>
    </div>
  );
};
