import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BRAND, BRAND_ASSETS } from '../data/siteContent';
import { Mail, Phone, MapPin, ArrowUp, ArrowUpRight, Lock } from 'lucide-react';
import { BrandSwoosh } from './ui/Studio';
import { FadeUp, Magnetic, SplitHeadline } from './ui/Motion';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenEnquiry: () => void;
  isAdmin?: boolean;
  onOpenAdminAuth: () => void;
}

const SERVICE_LINKS = [
  'Android App Development',
  'iOS App Development',
  'AI App Development',
  'Custom Software & SaaS',
  'Backend & API Development',
  'Play Store & App Store Support',
];

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#services' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Engineering Principles', href: '#why-us' },
  { label: 'Project FAQs', href: '#faq' },
];

const linkClass = 'text-sm text-neutral-600 dark:text-neutral-400 hover:text-[#E11D48] dark:hover:text-white transition-colors';

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms, onOpenEnquiry, isAdmin, onOpenAdminAuth }) => {
  const markRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: markRef, offset: ['start end', 'end end'] });
  const markX = useTransform(scrollYProgress, [0, 1], ['18%', '0%']);
  const markOpacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  return (
    <footer className="px-2 sm:px-3 pb-2 sm:pb-3 pt-8">
      {/* Closing CTA */}
      <div className="hero-sheet relative overflow-hidden rounded-[28px] sm:rounded-[40px] border border-white/70 dark:border-white/5">
        <div className="absolute -right-[40%] sm:-right-[12%] -top-[30%] h-[170%] aspect-square"><BrandSwoosh className="w-full h-full opacity-90" /></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-16 sm:py-24">
          <FadeUp>
            <span className="section-tag">Ready to Launch Your Next App?</span>
          </FadeUp>
          <SplitHeadline
            className="mt-6 font-heading font-bold tracking-tight text-[#101827] dark:text-white text-4xl sm:text-6xl lg:text-[80px] leading-[1.0] max-w-4xl"
            segments={["Let's build your idea", { text: 'with precision and craft.', className: 'text-fade' }]}
          />
          <FadeUp delay={0.3} className="mt-9 flex flex-col sm:flex-row gap-3">
            <Magnetic className="self-start">
              <button type="button" onClick={onOpenEnquiry} className="group btn-pill btn-pill-ink text-sm sm:text-[15px] pl-6 pr-2 py-2">
                Start Your Project Inquiry
                <span className="w-9 h-9 rounded-full bg-[#E11D48] text-white inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </Magnetic>
            <Magnetic className="self-start">
              <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-light text-sm sm:text-[15px] px-6 py-3.5">
                Chat on WhatsApp
              </a>
            </Magnetic>
          </FadeUp>
        </div>
      </div>

      {/* Main footer */}
      <div className="mt-2 sm:mt-3 bg-sheet relative overflow-hidden rounded-[28px] sm:rounded-[40px] border border-white/80 dark:border-white/5">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-14 sm:pt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2.5">
                <img
                  src={BRAND_ASSETS.logo}
                  onError={(e) => {
                    e.currentTarget.src = BRAND_ASSETS.logoTransparent;
                  }}
                  alt="Taskmare Labs"
                  className="h-10 w-auto object-contain"
                />
                <span className="text-lg font-extrabold tracking-tight text-[#101827] dark:text-white">
                  Taskmare Labs<span className="text-[#E11D48]">.</span>
                </span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
                Taskmare Labs is a custom software development company and mobile app development agency in India. We engineer native Android &amp; iOS mobile apps, custom business software, and production AI platforms for startups and scaling enterprises across India.
              </p>
              <div className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BRAND.address}</span>
                </p>
                <a href={`tel:${BRAND.phoneRaw}`} className="flex items-center gap-2.5 hover:text-[#E11D48] transition-colors">
                  <Phone className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                  {BRAND.phone}
                </a>
                <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2.5 hover:text-[#E11D48] transition-colors">
                  <Mail className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                  {BRAND.email}
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-4">Services</h3>
              <ul className="space-y-2.5">
                {SERVICE_LINKS.map((label) => (
                  <li key={label}>
                    <a href="#services" className={linkClass}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-4">Quick Navigation</h3>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={() => onOpenEnquiry()} className={linkClass}>
                    Start Project Inquiry
                  </button>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-4">Connect With Us</h3>
              <div className="flex flex-wrap gap-2">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full surface inline-flex items-center justify-center text-pink-500 hover:-translate-y-0.5 transition-transform"
                  aria-label="Follow Taskmare Labs on Instagram"
                >
                  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href={BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full surface inline-flex items-center justify-center text-blue-500 hover:-translate-y-0.5 transition-transform"
                  aria-label="Follow Taskmare Labs on Facebook"
                >
                  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full surface inline-flex items-center justify-center text-emerald-500 hover:-translate-y-0.5 transition-transform"
                  aria-label="Chat on WhatsApp with Taskmare Labs"
                >
                  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.031 0C5.394 0 0 5.394 0 12.031c0 2.119.553 4.186 1.602 6.012L.073 24l6.143-1.611a11.96 11.96 0 0 0 5.815 1.495h.005c6.635 0 12.03-5.394 12.03-12.032.001-3.212-1.248-6.231-3.52-8.503C18.27 1.25 15.247 0 12.031 0zm-.005 22.015h-.004a9.988 9.988 0 0 1-5.086-1.39l-.365-.216-3.777.991 1.008-3.682-.237-.377a9.96 9.96 0 0 1-1.534-5.31c0-5.514 4.486-10 10.003-10 2.67 0 5.18 1.04 7.069 2.929a9.945 9.945 0 0 1 2.93 7.073c-.002 5.513-4.488 9.996-10.004 9.996zm5.474-7.478c-.3-.15-1.776-.877-2.051-.977-.276-.1-.476-.15-.676.15-.2.3-.776.977-.951 1.177-.176.2-.351.226-.651.076-.3-.15-1.267-.467-2.413-1.489-.892-.795-1.494-1.777-1.669-2.077-.175-.3-.019-.462.131-.611.135-.135.3-.35.45-.526.151-.175.201-.3.301-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.628-.926-2.23-.243-.586-.49-.506-.676-.516l-.576-.01c-.2 0-.525.075-.8.375s-1.05 1.026-1.05 2.502c0 1.477 1.076 2.903 1.226 3.103.15.2 2.118 3.234 5.132 4.536.717.31 1.277.495 1.713.633.72.228 1.376.196 1.894.119.578-.086 1.776-.726 2.026-1.428.251-.701.251-1.302.176-1.428-.076-.125-.276-.2-.576-.35z" />
                  </svg>
                </a>
              </div>
              <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                @taskmare_labs
                <br />
                WhatsApp: {BRAND.phone}
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 pt-6 border-t border-black/5 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-2 text-center md:text-left">
              <span>
                &copy; {new Date().getFullYear()} Taskmare Labs. All rights reserved. 100% Source Code &amp; Bilateral Legal NDA Protected.
              </span>
              <button
                type="button"
                onClick={onOpenAdminAuth}
                className="text-neutral-400 hover:text-neutral-600 transition-colors p-1 rounded"
                title="Admin Portal"
                aria-label="Admin Portal Access"
              >
                <Lock className="w-3 h-3 opacity-40 hover:opacity-100" />
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button type="button" onClick={onOpenTerms} className="btn-pill btn-pill-light px-4 py-2 text-xs font-semibold">
                Terms &amp; Conditions
              </button>
              <button type="button" onClick={onOpenPrivacy} className="btn-pill btn-pill-light px-4 py-2 text-xs font-semibold">
                Privacy Policy
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdminAuth}
                  className="text-red-500 font-mono text-[11px] font-bold inline-flex items-center gap-1.5 bg-red-500/10 px-3 py-2 rounded-full border border-red-500/20 hover:bg-red-500/20"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  Admin: SEO &amp; Scripts
                </button>
              )}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-9 h-9 rounded-full bg-[#E11D48] text-white inline-flex items-center justify-center hover:-translate-y-0.5 transition-transform"
                aria-label="Scroll back to top of page"
              >
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div ref={markRef} aria-hidden="true" className="overflow-hidden mt-6 -mb-[0.12em] px-4">
          <motion.div style={{ x: markX, opacity: markOpacity }} className="wordmark text-center text-[22vw] lg:text-[260px] will-change-transform">
            Taskmare
          </motion.div>
        </div>
      </div>

    </footer>
  );
};
