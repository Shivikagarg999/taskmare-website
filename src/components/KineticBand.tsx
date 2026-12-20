import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SERVICES, TECH_STACK } from '../data/siteContent';

const SERVICE_WORDS = SERVICES.map((s) => s.badge ?? s.title);
const TECH_WORDS = TECH_STACK.map((t) => t.category);

const Row: React.FC<{ words: string[]; className: string; textClass: string }> = ({ words, className, textClass }) => {
  const repeated = [...words, ...words, ...words];
  return (
    <div className={`flex w-max items-center ${className}`}>
      {repeated.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className={`whitespace-nowrap ${textClass}`}>{w}</span>
          <span className="mx-6 sm:mx-10 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-current opacity-60" />
        </span>
      ))}
    </div>
  );
};

/** Two crossing, tilted bands that slide in opposite directions with scroll. */
export const KineticBand: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const xA = useTransform(scrollYProgress, [0, 1], ['-8%', '-38%']);
  const xB = useTransform(scrollYProgress, [0, 1], ['-40%', '-10%']);

  return (
    <div ref={ref} aria-hidden="true" className="relative h-[230px] sm:h-[340px] overflow-hidden select-none">
      <div className="absolute inset-x-[-10%] top-1/2 -translate-y-1/2 -rotate-[4deg]">
        <motion.div style={{ x: xB }} className="will-change-transform">
          <Row
            words={TECH_WORDS}
            className="bg-[#101827] dark:bg-white py-3 sm:py-4"
            textClass="text-xl sm:text-3xl font-bold tracking-tight text-white/80 dark:text-[#101827]/80"
          />
        </motion.div>
      </div>
      <div className="absolute inset-x-[-10%] top-1/2 -translate-y-1/2 rotate-[3deg]">
        <motion.div style={{ x: xA }} className="will-change-transform">
          <Row
            words={SERVICE_WORDS}
            className="bg-[#E11D48] py-4 sm:py-6 text-white shadow-[0_24px_60px_-20px_rgba(225,29,72,0.7)]"
            textClass="text-3xl sm:text-5xl font-extrabold tracking-tight"
          />
        </motion.div>
      </div>
    </div>
  );
};
