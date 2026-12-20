import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SectionTag } from './ui/Studio';
import { EASE, FadeUp, Magnetic, Stagger, StaggerItem } from './ui/Motion';

interface GlobalSectionProps {
  onOpenEnquiry: () => void;
}

const REGIONS = [
  { code: 'IN', country: 'India', city: 'Home base · Chandpur', tz: 'Asia/Kolkata', home: true },
  { code: 'AE', country: 'Dubai, UAE', city: 'Middle East', tz: 'Asia/Dubai' },
  { code: 'UK', country: 'United Kingdom', city: 'London time', tz: 'Europe/London' },
  { code: 'US', country: 'United States', city: 'New York time', tz: 'America/New_York' },
];

/** UTC offset of a time zone in minutes, e.g. Asia/Kolkata -> 330. */
const offsetMinutes = (tz: string, at: Date) => {
  const part = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' })
    .formatToParts(at)
    .find((p) => p.type === 'timeZoneName')?.value;
  const m = part?.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!m) return 0;
  const mins = Number(m[2]) * 60 + Number(m[3] ?? 0);
  return m[1] === '-' ? -mins : mins;
};

const diffFromIST = (tz: string, at: Date) => {
  const d = offsetMinutes(tz, at) - offsetMinutes('Asia/Kolkata', at);
  if (d === 0) return 'IST';
  const sign = d > 0 ? '+' : '−';
  const abs = Math.abs(d);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `IST ${sign}${h}${m ? `:${String(m).padStart(2, '0')}` : 'h'}`;
};

const useNow = (ms = 30000) => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return now;
};

export const GlobalSection: React.FC<GlobalSectionProps> = ({ onOpenEnquiry }) => {
  const now = useNow();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const globeY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const globeRotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <section id="global" aria-labelledby="global-heading" className="px-2 sm:px-3 py-10 sm:py-14">
      <div
        ref={ref}
        className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] bg-[#0B0D11] text-white border border-white/5"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-0 w-[620px] h-[420px] bg-[#E11D48]/20 blur-[140px] rounded-full" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Copy */}
          <div className="lg:col-span-6">
            <FadeUp>
              <SectionTag className="!bg-white/5 !border-white/10 !text-[#FB7185] !shadow-none">Global Clients</SectionTag>
            </FadeUp>
            <FadeUp delay={0.05}>
              <h2
                id="global-heading"
                className="mt-6 font-heading font-semibold tracking-[-0.045em] leading-[1.02] text-[40px] sm:text-[56px] lg:text-[60px]"
              >
                Built in India<span className="text-[#E11D48]">.</span>
                <br />
                <span className="text-white/40">Shipped to Dubai, the US &amp; the UK.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.12}>
              <p className="mt-6 max-w-lg text-[15px] text-white/60 leading-relaxed">
                We don&apos;t only work with Indian businesses. Our team has delivered projects for clients in Dubai (UAE), the
                United States and the United Kingdom, with the same direct engineer access, NDAs and milestone-based delivery,
                working across time zones.
              </p>
            </FadeUp>

            {/* Regions with live local time */}
            <Stagger className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-2.5" gap={0.08}>
              {REGIONS.map((r) => (
                <StaggerItem key={r.code}>
                  <div
                    className={`group flex items-center gap-3.5 rounded-2xl px-4 py-3.5 border transition-colors duration-300 ${
                      r.home
                        ? 'bg-[#E11D48] border-transparent'
                        : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl inline-flex items-center justify-center font-mono text-[12px] font-bold shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg] ${
                        r.home ? 'bg-white text-[#E11D48]' : 'bg-white text-[#0B0D11]'
                      }`}
                    >
                      {r.code}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-[14px] font-bold tracking-tight truncate">{r.country}</span>
                      <span className={`block text-[11.5px] truncate ${r.home ? 'text-white/80' : 'text-white/45'}`}>{r.city}</span>
                    </span>
                    <span className="text-right shrink-0">
                      <span className="block font-mono text-[13px] font-medium tabular-nums">
                        {now.toLocaleTimeString('en-GB', { timeZone: r.tz, hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <span className={`block text-[10.5px] ${r.home ? 'text-white/80' : 'text-white/40'}`}>
                        {r.home ? 'IST' : diffFromIST(r.tz, now)}
                      </span>
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <FadeUp delay={0.1} className="mt-9">
              <Magnetic className="inline-block">
                <button type="button" onClick={onOpenEnquiry} className="group btn-pill text-sm pl-6 pr-2 py-2 bg-white text-[#0B0D11]">
                  Start a Project From Anywhere
                  <span className="w-9 h-9 rounded-full bg-[#E11D48] text-white inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              </Magnetic>
            </FadeUp>
          </div>

          {/* Globe */}
          <div className="lg:col-span-6 relative">
            <motion.img
              src="/assets/taskmare/art/global.png"
              alt="Map showing Taskmare Labs in India connected to client projects in Dubai, the United Kingdom and the United States"
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1.1, ease: EASE }}
              style={{ y: globeY, rotate: globeRotate }}
              className="w-full h-auto max-w-[560px] lg:max-w-none lg:w-[128%] lg:-ml-[6%] mx-auto select-none [mask-image:radial-gradient(circle_at_50%_50%,#000_62%,transparent_76%)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
