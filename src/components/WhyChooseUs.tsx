import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/siteContent';
import { SectionTag } from './ui/Studio';
import { AnimatePresence, motion } from 'motion/react';
import { EASE, FadeUp, Magnetic, Stagger, StaggerItem } from './ui/Motion';
import {
  ArrowUpRight,
  Check,
  X,
  Compass,
  Palette,
  Terminal,
  ShieldCheck,
  Rocket,
  Zap,
  Code2,
  Lock,
  Users,
  Award,
  GitBranch,
} from 'lucide-react';

interface WhyChooseUsProps {
  onOpenEnquiry: () => void;
}

interface StudioGuarantee {
  id: string;
  tag: string;
  title: string;
  summary: string;
  icon: React.ElementType;
  accent: string;
  highlights: string[];
  deliverableProof: string;
}

interface StepDetail {
  number: string;
  name: string;
  badge: string;
  timeline: string;
  deliverable: string;
  icon: React.ElementType;
  highlights: string[];
}

const STUDIO_GUARANTEES: StudioGuarantee[] = [
  {
    id: 'scratch-built',
    tag: 'Engineering Purity',
    title: '100% Scratch-Built Architecture',
    summary: 'Every line of Swift, Kotlin, React, or Python is written custom for your product specification. Zero recycled themes, zero sluggish WebViews, zero third-party template lock-in.',
    icon: Code2,
    accent: 'text-[#E11D48]',
    highlights: [
      'Sub-16ms native frame times (solid 60/120 FPS)',
      'Strict TypeScript & typed backend data contracts',
      'Clean modular architecture ready for your future in-house team'
    ],
    deliverableProof: 'Production Git repository with clean architecture documentation.'
  },
  {
    id: 'direct-access',
    tag: 'No Middlemen',
    title: 'Direct Senior Engineer Line',
    summary: 'You communicate directly with the senior engineers writing your codebase via WhatsApp, Slack, and weekly Google Meet demos. No account managers or sales translation errors.',
    icon: Users,
    accent: 'text-emerald-400',
    highlights: [
      'Real-time WhatsApp & Slack developer workspace',
      'Immediate technical answers without multi-day PM delays',
      'Weekly interactive sprint builds you can test on real devices'
    ],
    deliverableProof: 'Direct engineer access with weekly live deployment walkthroughs.'
  },
  {
    id: 'ip-ownership',
    tag: 'Total Ownership',
    title: '100% IP & Git Transfer from Day 1',
    summary: 'You own every asset from the moment it is written. Bilateral NDA signed before kickoff, GitHub organization transfer, and zero proprietary agency licensing fees.',
    icon: Lock,
    accent: 'text-sky-400',
    highlights: [
      'Bilateral Mutual Non-Disclosure Agreement (Indian legal NDA)',
      'Transparent milestone invoicing with fixed INR (₹) sprint pricing',
      'Direct GitHub organization admin collaborator & transfer rights',
      'Figma design tokens, environment variables & cloud key handoff'
    ],
    deliverableProof: 'Complete intellectual property assignment & sovereign repository rights.'
  },
  {
    id: 'store-approval',
    tag: 'Store Clearance',
    title: 'Guaranteed App Store Launch Clearance',
    summary: 'We handle all Google Play Console 20-tester requirements, Apple App Store Connect provisioning, privacy manifests, and human reviewer guideline compliance.',
    icon: Award,
    accent: 'text-amber-400',
    highlights: [
      'Full closed-track testing with 20 real device testers managed',
      'Apple Human Interface & Google Play policy pre-audits',
      'Zero-cost rejection remediation guarantee until your app is live'
    ],
    deliverableProof: 'Live production releases on Google Play and Apple App Store.'
  }
];

const COMPARISON_ROWS = [
  {
    aspect: 'Code Architecture',
    taskmare: '100% scratch-built native code tailored to your exact product spec',
    agencies: 'Often repackaged boilerplate or recycled themes with high markup',
    freelancers: 'Inconsistent quality, frequently copied or unmaintained snippets'
  },
  {
    aspect: 'Communication',
    taskmare: 'Direct line to senior developer on WhatsApp, Slack & weekly Google Meet',
    agencies: 'Filtered through junior account managers & non-technical sales reps',
    freelancers: 'Timezone gaps, slow replies, and risk of ghosting mid-sprint'
  },
  {
    aspect: 'Git & IP Ownership',
    taskmare: 'Full GitHub repository ownership & bilateral NDA from Day 1',
    agencies: 'Code held as hostage until final invoice or locked in proprietary CMS',
    freelancers: 'Vague licensing terms with no formal intellectual property assignment'
  },
  {
    aspect: 'Pricing & Sprints',
    taskmare: 'Transparent milestone pricing tied strictly to working deliverables',
    agencies: 'Bloated hourly retainers with constant scope-creep overages',
    freelancers: 'Unpredictable hourly billing or abandoned low-bid projects'
  },
  {
    aspect: 'Store Approval Guarantee',
    taskmare: 'Complete 20-tester Play Store track & Apple approval included',
    agencies: 'Billed as a high extra add-on service ($2,000+ line item)',
    freelancers: 'Typically drops off once APK/IPA is delivered, leaving you to handle rejections'
  },
  {
    aspect: 'Post-Launch Warranty',
    taskmare: 'Included technical bug-fix warranty & direct developer hotline',
    agencies: 'Expensive recurring monthly maintenance contracts ($3k+/mo)',
    freelancers: 'Zero availability once contract closes; hard to re-engage'
  }
];

const LIFECYCLE_STEPS: StepDetail[] = [
  {
    number: '01',
    name: 'Plan & Discovery',
    badge: 'Discovery & Schemas',
    timeline: 'Sprint 1 (Days 1–5)',
    deliverable: 'Clickable PRD, Database ERD & Architecture Spec',
    icon: Compass,
    highlights: ['Bilateral NDA execution', 'Database schema modeling', 'Milestone timeline agreement']
  },
  {
    number: '02',
    name: 'UI/UX Design',
    badge: 'Prototyping',
    timeline: 'Sprint 2 (Days 6–12)',
    deliverable: 'Production Figma UI with Design System & User Flows',
    icon: Palette,
    highlights: ['Native iOS & Android components', 'Dark & Light mode tokens', 'Interactive prototype review']
  },
  {
    number: '03',
    name: 'Native Build',
    badge: 'Core Engineering',
    timeline: 'Sprints 3–5 (Weeks 2–6)',
    deliverable: 'Bi-Weekly Staging Releases on TestFlight & Firebase App Distribution',
    icon: Terminal,
    highlights: ['Kotlin / Swift / Next.js', 'Real-time WebSocket/REST APIs', 'Bi-weekly testable builds']
  },
  {
    number: '04',
    name: 'Quality & Audit',
    badge: 'Security & QA',
    timeline: 'Sprint 6 (Week 6–7)',
    deliverable: '100% Policy Clearance & Security Pen-Test Report',
    icon: ShieldCheck,
    highlights: ['Device fragmentation testing', 'Google Play policy pre-check', 'Sub-16ms latency profiling']
  },
  {
    number: '05',
    name: 'Store Launch',
    badge: 'Production Live',
    timeline: 'Sprint 7 (Week 7–8)',
    deliverable: 'Live Google Play & Apple App Store Production Releases',
    icon: Rocket,
    highlights: ['20-tester closed track complete', 'Store listing metadata setup', 'Production cloud scaling']
  },
  {
    number: '06',
    name: 'Scale & Armor',
    badge: 'Post-Launch Care',
    timeline: 'Ongoing Support',
    deliverable: 'Included Warranty & Direct Engineer Maintenance Hotline',
    icon: Zap,
    highlights: ['Zero-cost bug remediation', 'OS update compatibility', 'Continuous direct developer support']
  }
];



/** Inline rise-in for headline fragments. */
const Rise: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => (
  <motion.span
    className={`inline-block ${className}`}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -60px 0px' }}
    transition={{ duration: 0.9, ease: EASE, delay }}
  >
    {children}
  </motion.span>
);

/* ---------- small visuals, one per guarantee card ---------- */

const CodeVisual: React.FC = () => (
  <div aria-hidden="true" className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 font-mono text-[11.5px] leading-[1.9] text-white/70 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
    <div className="flex gap-1.5 mb-2">
      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
    </div>
    <div><span className="text-[#FB7185]">class</span> CheckoutScreen : <span className="text-sky-300">Fragment</span>() {'{'}</div>
    <div className="pl-4"><span className="text-[#FB7185]">val</span> pay = <span className="text-sky-300">UpiIntent</span>(amount)</div>
    <div className="pl-4"><span className="text-[#FB7185]">fun</span> render() = draw(<span className="text-amber-300">60</span>.fps)</div>
    <div>{'}'}<span className="inline-block w-2 h-3.5 bg-[#E11D48] ml-1 align-[-2px] animate-pulse" /></div>
  </div>
);

const ChatVisual: React.FC = () => (
  <div aria-hidden="true" className="space-y-2.5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
    <div className="flex justify-end">
      <span className="max-w-[85%] rounded-2xl rounded-br-md bg-[#0B0D11] text-white dark:bg-white dark:text-[#0B0D11] px-4 py-2.5 text-[13px] font-semibold">
        Can we add Hindi to the app?
      </span>
    </div>
    <div className="flex items-end gap-2">
      <span className="w-7 h-7 rounded-full bg-[#E11D48] text-white text-[10px] font-bold inline-flex items-center justify-center shrink-0">Dev</span>
      <span className="max-w-[85%] rounded-2xl rounded-bl-md bg-[#F3F2EF] dark:bg-white/[0.08] text-[#0B0D11] dark:text-white px-4 py-2.5 text-[13px]">
        Yes, it'll be in this week's test build.
      </span>
    </div>
  </div>
);

const GitVisual: React.FC = () => (
  <div aria-hidden="true" className="rounded-2xl bg-[#F6F5F3] dark:bg-white/[0.05] p-4 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
      <span>github.com/your-org/app</span>
      <span className="rounded-full bg-[#0B0D11] text-white dark:bg-white dark:text-[#0B0D11] px-2 py-0.5 font-bold">Owner · You</span>
    </div>
    <svg viewBox="0 0 260 54" className="mt-3 w-full h-auto" fill="none">
      <path d="M8 38 H252" className="stroke-neutral-300 dark:stroke-white/20" strokeWidth="2" />
      <path d="M70 38 C 90 38, 90 14, 112 14 H 170 C 192 14, 192 38, 212 38" stroke="#E11D48" strokeWidth="2" />
      {[8, 40, 70, 212, 252].map((x) => (
        <circle key={x} cx={x} cy="38" r="5" className="fill-[#0B0D11] dark:fill-white" />
      ))}
      {[112, 141, 170].map((x) => (
        <circle key={x} cx={x} cy="14" r="5" fill="#E11D48" />
      ))}
    </svg>
  </div>
);

const ReleaseVisual: React.FC = () => (
  <div aria-hidden="true" className="space-y-2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
    {[
      ['Internal testing', 'Done'],
      ['Closed testing · 20 testers', 'Done'],
      ['Production · Play & App Store', 'Live'],
    ].map(([label, state], i) => (
      <div
        key={label}
        style={{ marginLeft: `${i * 18}px` }}
        className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-[13px] font-semibold ${
          i === 2 ? 'bg-[#0B0D11] text-white' : 'bg-white/90 text-[#0B0D11]'
        }`}
      >
        <span className="inline-flex items-center gap-2.5">
          <span className={`w-5 h-5 rounded-full inline-flex items-center justify-center ${i === 2 ? 'bg-[#E11D48]' : 'bg-[#0B0D11]'}`}>
            <Check className="w-3 h-3 text-white" strokeWidth={3} />
          </span>
          {label}
        </span>
        <span className={`text-[11px] font-bold rounded-full px-2.5 py-0.5 ${i === 2 ? 'bg-[#E11D48] text-white' : 'bg-black/5 text-neutral-600'}`}>{state}</span>
      </div>
    ))}
  </div>
);

const VISUALS: Record<string, React.FC> = {
  'scratch-built': CodeVisual,
  'direct-access': ChatVisual,
  'ip-ownership': GitVisual,
  'store-approval': ReleaseVisual,
};

// Bento placement and surface for each guarantee card
const CARD_LOOK: Record<string, { span: string; surface: string; dark: boolean }> = {
  'scratch-built': { span: 'lg:col-span-7', surface: 'bg-[#0B0D11] text-white', dark: true },
  'direct-access': { span: 'lg:col-span-5', surface: 'bg-white dark:bg-[#12151B] text-[#0B0D11] dark:text-white', dark: false },
  'ip-ownership': { span: 'lg:col-span-5', surface: 'bg-white dark:bg-[#12151B] text-[#0B0D11] dark:text-white', dark: false },
  'store-approval': { span: 'lg:col-span-7', surface: 'bg-gradient-to-br from-[#F43F5E] to-[#BE123C] text-white', dark: true },
};

const SubHead: React.FC<{ index: string; title: string; note?: string }> = ({ index, title, note }) => (
  <FadeUp className="flex flex-wrap items-end justify-between gap-4 border-t border-black/10 dark:border-white/10 pt-6">
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-sm text-neutral-400">{index}</span>
      <h3 className="font-heading text-2xl sm:text-[34px] font-bold tracking-[-0.03em] text-[#0B0D11] dark:text-white">{title}</h3>
    </div>
    {note && <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm">{note}</p>}
  </FadeUp>
);

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenEnquiry }) => {
  const [activeStep, setActiveStep] = useState(0);
  const step = LIFECYCLE_STEPS[activeStep];
  const StepIcon = step.icon;

  return (
    <section id="why-us" aria-labelledby="why-us-heading" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ---------- Header ---------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-10 lg:gap-y-12 items-end">
          <div className="lg:col-span-12">
            <FadeUp>
              <SectionTag>Why Choose Our Software Development Company</SectionTag>
            </FadeUp>
            <h2
              id="why-us-heading"
              className="mt-6 font-heading font-semibold tracking-[-0.045em] leading-[1.0] text-[40px] sm:text-[58px] lg:text-[68px] text-[#0B0D11] dark:text-white"
            >
              <Rise>Why founders </Rise>
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0.2, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                className="relative inline-flex align-middle origin-left w-[1.5em] h-[0.78em] mx-[0.22em] -mt-[0.12em] rounded-full bg-gradient-to-b from-[#2A2D34] to-[#07080A] dark:from-white dark:to-[#E7E5E1] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)]"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -30 }}
                  whileInView={{ scale: 1, rotate: -8 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.55 }}
                  className="absolute right-[0.08em] top-[0.08em] w-[0.62em] h-[0.62em] rounded-[0.18em] bg-white dark:bg-[#0B0D11] inline-flex items-center justify-center shadow-lg"
                >
                  <ShieldCheck className="w-[0.34em] h-[0.34em] text-[#E11D48]" strokeWidth={2.2} />
                </motion.span>
              </motion.span>
              <Rise delay={0.1}> choose our </Rise>
              <Rise delay={0.2} className="text-neutral-400 dark:text-neutral-500">software development company<span className="text-[#E11D48]">.</span></Rise>
            </h2>
          </div>
          <FadeUp delay={0.2} className="lg:col-span-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <p className="max-w-xl text-[15px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
              We combine senior engineering speed with predictable, milestone-based delivery in INR (₹). You get direct access to developers, bi-weekly testable builds, 100% source code ownership, and zero agency bureaucracy.
            </p>
            <Magnetic className="inline-block shrink-0">
              <button type="button" onClick={onOpenEnquiry} className="group btn-pill btn-pill-ink text-sm pl-6 pr-2 py-2">
                Request NDA &amp; Scope Call
                <span className="w-9 h-9 rounded-full bg-white text-[#0B0D11] dark:bg-[#0B0D11] dark:text-white inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </Magnetic>
          </FadeUp>
        </div>

        {/* ---------- 01 · Guarantees bento ---------- */}
        <div className="mt-16 sm:mt-24">
          <SubHead index="01" title="Core guarantees" note="Four promises written into every engagement, not just the pitch deck." />
          <Stagger className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5" gap={0.1}>
            {STUDIO_GUARANTEES.map((item) => {
              const look = CARD_LOOK[item.id];
              const Visual = VISUALS[item.id];
              const Icon = item.icon;
              return (
                <StaggerItem key={item.id} className={look.span}>
                  <article
                    className={`group relative h-full overflow-hidden rounded-[28px] p-7 sm:p-8 flex flex-col ${look.surface} ${
                      look.dark ? '' : 'border border-black/[0.06] dark:border-white/[0.08]'
                    } shadow-[0_24px_60px_-40px_rgba(16,24,39,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${look.dark ? 'text-white/60' : 'text-neutral-400'}`}>{item.tag}</span>
                      <span
                        className={`w-10 h-10 rounded-xl inline-flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-10deg] ${
                          look.dark ? 'bg-white/10 text-white' : 'bg-[#0B0D11] text-white dark:bg-white dark:text-[#0B0D11]'
                        }`}
                      >
                        <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      </span>
                    </div>
                    <h4 className="mt-5 font-heading text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] leading-[1.1] max-w-md">{item.title}</h4>
                    <p className={`mt-3 text-sm leading-relaxed max-w-lg ${look.dark ? 'text-white/70' : 'text-neutral-500 dark:text-neutral-400'}`}>{item.summary}</p>

                    <div className="mt-7">{Visual && <Visual />}</div>

                    <ul className="mt-7 flex flex-wrap gap-1.5">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold ${
                            look.dark ? 'bg-white/10 text-white/85' : 'bg-black/[0.04] dark:bg-white/[0.07] text-neutral-600 dark:text-neutral-300'
                          }`}
                        >
                          {hl}
                        </li>
                      ))}
                    </ul>
                    <p className={`mt-auto pt-6 text-[12px] ${look.dark ? 'text-white/55' : 'text-neutral-400'}`}>
                      <span className="font-semibold">Proof:</span> {item.deliverableProof}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>

        {/* ---------- 02 · Comparison ---------- */}
        <div className="mt-20 sm:mt-28">
          <SubHead index="02" title="How we compare" note="The same project, three ways to build it." />

          {/* Desktop: table with a raised black Taskmare column */}
          <FadeUp className="mt-8 hidden md:block">
            <div className="relative rounded-[28px] bg-white dark:bg-[#12151B] border border-black/[0.06] dark:border-white/[0.08] p-3">
              <div className="grid grid-cols-[1.05fr_1.35fr_1fr_1fr]">
                {/* header */}
                <div className="px-5 py-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">Criteria</div>
                <div className="px-6 pt-6 pb-5 rounded-t-[22px] bg-[#0B0D11] text-white">
                  <span className="inline-flex items-center gap-2 text-[15px] font-bold">
                    <img src={BRAND_ASSETS.logo} alt="" className="h-5 w-auto" />
                    Taskmare Labs
                  </span>
                </div>
                <div className="px-5 py-5 text-[13px] font-bold text-neutral-500 dark:text-neutral-400">Traditional agency</div>
                <div className="px-5 py-5 text-[13px] font-bold text-neutral-500 dark:text-neutral-400">Freelance marketplaces</div>

                {COMPARISON_ROWS.map((row, i) => {
                  const last = i === COMPARISON_ROWS.length - 1;
                  const line = last ? '' : 'border-b border-black/[0.06] dark:border-white/[0.07]';
                  return (
                    <React.Fragment key={row.aspect}>
                      <div className={`px-5 py-5 text-sm font-bold text-[#0B0D11] dark:text-white ${line}`}>{row.aspect}</div>
                      <div className={`px-6 py-5 bg-[#0B0D11] text-white text-[13px] leading-relaxed ${last ? 'rounded-b-[22px]' : 'border-b border-white/10'}`}>
                        <span className="flex items-start gap-2.5">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E11D48] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                          </span>
                          {row.taskmare}
                        </span>
                      </div>
                      <div className={`px-5 py-5 text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400 ${line}`}>
                        <span className="flex items-start gap-2.5">
                          <X className="mt-0.5 w-4 h-4 text-neutral-300 dark:text-neutral-600 shrink-0" aria-hidden="true" />
                          {row.agencies}
                        </span>
                      </div>
                      <div className={`px-5 py-5 text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400 ${line}`}>
                        <span className="flex items-start gap-2.5">
                          <X className="mt-0.5 w-4 h-4 text-neutral-300 dark:text-neutral-600 shrink-0" aria-hidden="true" />
                          {row.freelancers}
                        </span>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </FadeUp>

          {/* Mobile: one card per criterion */}
          <Stagger className="mt-8 md:hidden space-y-3">
            {COMPARISON_ROWS.map((row) => (
              <StaggerItem key={row.aspect}>
                <div className="rounded-[22px] bg-white dark:bg-[#12151B] border border-black/[0.06] dark:border-white/[0.08] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{row.aspect}</p>
                  <p className="mt-3 flex items-start gap-2.5 rounded-2xl bg-[#0B0D11] text-white p-4 text-[13px] leading-relaxed">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E11D48] inline-flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {row.taskmare}
                  </p>
                  <p className="mt-3 text-[12.5px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    <span className="font-bold text-neutral-600 dark:text-neutral-300">Agency:</span> {row.agencies}
                  </p>
                  <p className="mt-1.5 text-[12.5px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    <span className="font-bold text-neutral-600 dark:text-neutral-300">Freelancers:</span> {row.freelancers}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* ---------- 03 · Roadmap ---------- */}
        <div className="mt-20 sm:mt-28">
          <SubHead index="03" title="6-step roadmap" note="Pick a step to see what happens and what you receive." />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            {/* step list */}
            <FadeUp className="lg:col-span-5">
              <div role="tablist" aria-label="Roadmap steps" className="rounded-[28px] bg-white dark:bg-[#12151B] border border-black/[0.06] dark:border-white/[0.08] p-2.5">
                {LIFECYCLE_STEPS.map((s, idx) => {
                  const active = idx === activeStep;
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.number}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveStep(idx)}
                      className={`relative w-full text-left flex items-center gap-4 rounded-[20px] px-4 py-3.5 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                        active ? 'text-white dark:text-[#0B0D11]' : 'text-[#0B0D11] dark:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="why-step-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                          className="absolute inset-0 rounded-[20px] bg-[#0B0D11] dark:bg-white"
                        />
                      )}
                      <span className={`relative font-mono text-xs ${active ? 'text-[#FB7185] dark:text-[#E11D48]' : 'text-neutral-400'}`}>{s.number}</span>
                      <span className="relative flex-1">
                        <span className="block text-[15px] font-bold tracking-tight">{s.name}</span>
                        <span className={`block text-[12px] ${active ? 'text-white/60 dark:text-black/50' : 'text-neutral-400'}`}>{s.timeline}</span>
                      </span>
                      <span
                        className={`relative w-9 h-9 rounded-xl inline-flex items-center justify-center ${
                          active ? 'bg-[#E11D48] text-white' : 'bg-black/[0.04] dark:bg-white/[0.07]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </FadeUp>

            {/* active step detail */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-[28px] bg-[#0B0D11] text-white p-7 sm:p-9 min-h-[420px] flex flex-col">
              <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#E11D48]/25 blur-3xl" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative flex-1 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-3">
                      <span className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#FB7185] to-[#BE123C] inline-flex items-center justify-center shadow-[0_12px_28px_-10px_rgba(225,29,72,0.9)]">
                        <StepIcon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold">{step.badge}</span>
                    </span>
                    <span aria-hidden="true" className="font-heading text-[88px] sm:text-[112px] font-black leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.18)]">
                      {step.number}
                    </span>
                  </div>
                  <h4 className="mt-4 font-heading text-3xl sm:text-[40px] font-bold tracking-[-0.035em] leading-[1.05]">{step.name}</h4>
                  <p className="mt-2 text-sm text-white/55">{step.timeline}</p>

                  <div className="mt-6 rounded-2xl bg-white/[0.06] border border-white/10 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">You receive</p>
                    <p className="mt-1.5 text-[15px] font-semibold">{step.deliverable}</p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {step.highlights.map((hl) => (
                      <li key={hl} className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-2 text-[12.5px] font-medium text-white/85">
                        <Check className="w-3.5 h-3.5 text-[#FB7185]" strokeWidth={3} aria-hidden="true" />
                        {hl}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8 flex items-center justify-between gap-4">
                    <div className="flex gap-1.5" aria-hidden="true">
                      {LIFECYCLE_STEPS.map((s, idx) => (
                        <span key={s.number} className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeStep ? 'w-8 bg-[#E11D48]' : idx < activeStep ? 'w-3 bg-white/50' : 'w-3 bg-white/15'}`} />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveStep((activeStep + 1) % LIFECYCLE_STEPS.length)}
                      className="group btn-pill text-[13px] pl-5 pr-1.5 py-1.5 bg-white text-[#0B0D11]"
                    >
                      {activeStep === LIFECYCLE_STEPS.length - 1 ? 'Start over' : 'Next step'}
                      <span className="w-8 h-8 rounded-full bg-[#0B0D11] text-white inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* lifecycle diagram */}
          <FadeUp className="mt-4 sm:mt-5">
            <div className="overflow-hidden rounded-[28px] bg-[#0B0D11] border border-white/5">
              <img
                src={BRAND_ASSETS.aboutPlan}
                alt="Our six steps: plan, design, develop, test, launch and support"
                loading="lazy"
                decoding="async"
                className="w-full h-auto"
              />
            </div>
          </FadeUp>
        </div>

        {/* ---------- NDA strip ---------- */}
        <FadeUp className="mt-10 sm:mt-14">
          <div className="rounded-[28px] sm:rounded-full bg-[#0B0D11] text-white p-6 sm:pl-7 sm:pr-2.5 sm:py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="w-10 h-10 rounded-full bg-white/10 inline-flex items-center justify-center shrink-0">
                <GitBranch className="w-[18px] h-[18px] text-[#FB7185]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold">Need a signed bilateral legal NDA &amp; project quote before sharing your pitch?</p>
                <p className="text-xs text-white/50">We execute our bilateral mutual legal NDA within 2 business hours.</p>
              </div>
            </div>
            <button type="button" onClick={onOpenEnquiry} className="group btn-pill btn-pill-brand text-[13px] pl-5 pr-1.5 py-1.5 shrink-0 self-start sm:self-auto">
              Request NDA &amp; Scope Call (₹ INR)
              <span className="w-8 h-8 rounded-full bg-white/20 inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};
