import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/siteContent';
import { SectionTag } from './ui/Studio';
import { AnimatePresence, motion } from 'motion/react';
import { EASE, FadeUp, SplitHeadline, Stagger, StaggerItem } from './ui/Motion';
import { 
  ArrowRight, 
  Maximize2, 
  X, 
  Check, 
  Sparkles,
  Eye,
  Compass,
  Palette,
  Terminal,
  ShieldCheck,
  Rocket,
  Zap,
  Code2,
  Lock,
  GitBranch,
  Users,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  Layers,
  Award
} from 'lucide-react';

interface WhyChooseUsProps {
  onOpenEnquiry: () => void;
}

type WhyUsTab = 'guarantees' | 'comparison' | 'process';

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


const TABS: { id: WhyUsTab; label: string; icon: React.ElementType }[] = [
  { id: 'guarantees', label: 'Core Guarantees', icon: ShieldCheck },
  { id: 'comparison', label: 'Comparison Matrix', icon: Layers },
  { id: 'process', label: '6-Step Roadmap', icon: GitBranch },
];

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenEnquiry }) => {
  const [activeTab, setActiveTab] = useState<WhyUsTab>('guarantees');
  const [activeStep, setActiveStep] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const currentStep = LIFECYCLE_STEPS[activeStep];
  const StepIcon = currentStep.icon;

  return (
    <section id="why-us" aria-labelledby="why-us-heading" className="px-2 sm:px-3">
      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] bg-[#0B0D11] text-white border border-white/5 py-20 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 w-[640px] h-[420px] bg-[#E11D48]/15 blur-[140px] rounded-full" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1.2px)] [background-size:28px_28px] [mask-image:linear-gradient(180deg,#000,transparent_60%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
              <SectionTag>Why Choose Our Software Development Company</SectionTag>
            </FadeUp>
            <SplitHeadline
              id="why-us-heading"
              className="mt-5 font-heading font-bold tracking-tight text-4xl sm:text-5xl lg:text-[60px] leading-[1.04]"
              segments={['Why founders choose our', { text: 'software development company.', className: 'text-white/35' }]}
            />
            <FadeUp delay={0.15}>
            <p className="mt-5 text-[15px] sm:text-base text-white/60 leading-relaxed">
              We combine senior engineering speed with predictable, milestone-based delivery in INR (₹). You get direct access to developers, bi-weekly testable builds, 100% source code ownership, and zero agency bureaucracy.
            </p>

            <div role="tablist" aria-label="Why choose us views" className="mt-9 inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-full bg-white/[0.06] border border-white/10">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative btn-pill text-xs sm:text-[13px] px-4 sm:px-5 py-2.5 ${
                      isActive ? 'text-[#0B0F17]' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="why-tab-pill"
                        className="absolute inset-0 rounded-full bg-white shadow-lg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <Icon className={`relative w-3.5 h-3.5 ${isActive ? 'text-[#E11D48]' : ''}`} aria-hidden="true" />
                    <span className="relative">{tab.label}</span>
                  </button>
                );
              })}
            </div>
            </FadeUp>
          </div>

          <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-12 sm:mt-14"
          >
            {/* TAB 1: Guarantees */}
            {activeTab === 'guarantees' && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5" gap={0.1}>
                  {STUDIO_GUARANTEES.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <StaggerItem key={item.id} className="h-full">
                      <div className="group relative h-full overflow-hidden rounded-[28px] p-7 sm:p-8 bg-white/[0.035] border border-white/[0.08] hover:border-[#E11D48]/40 hover:-translate-y-1 transition-all duration-500 flex flex-col">
                        <span aria-hidden="true" className="absolute -right-3 -bottom-10 text-[120px] font-black leading-none tracking-[-0.06em] text-white/[0.03] select-none">
                          0{i + 1}
                        </span>
                        <div className="flex items-center justify-between gap-3">
                          <span className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 inline-flex items-center justify-center">
                            <Icon className={`w-5 h-5 ${item.accent}`} aria-hidden="true" />
                          </span>
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/45">{item.tag}</span>
                        </div>
                        <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-tight">{item.title}</h3>
                        <p className="mt-3 text-sm text-white/60 leading-relaxed">{item.summary}</p>
                        <ul className="mt-6 space-y-2.5">
                          {item.highlights.map((hl) => (
                            <li key={hl} className="flex items-start gap-2.5 text-[13px] text-white/75">
                              <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-auto pt-6 text-[11px] font-mono text-white/45">
                          Proof: <span className="text-white/80">{item.deliverableProof}</span>
                        </p>
                      </div>
                      </StaggerItem>
                    );
                  })}
                </Stagger>

                <div className="rounded-[28px] sm:rounded-full p-6 sm:pl-6 sm:pr-2.5 sm:py-2.5 bg-white/[0.05] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#E11D48]/15 inline-flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-[#E11D48]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold">Need a signed bilateral legal NDA &amp; project quote before sharing your pitch?</p>
                      <p className="text-xs text-white/50">We execute our bilateral mutual legal NDA within 2 business hours.</p>
                    </div>
                  </div>
                  <button type="button" onClick={onOpenEnquiry} className="btn-pill btn-pill-brand text-xs px-5 py-3 shrink-0 self-start sm:self-auto">
                    Request NDA &amp; Scope Call (₹ INR)
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: Comparison */}
            {activeTab === 'comparison' && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <div className="rounded-[28px] bg-white/[0.035] border border-white/[0.08] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
                      <thead>
                        <tr className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                          <th className="py-5 px-6 font-bold">Evaluation Criteria</th>
                          <th className="py-5 px-6 font-bold bg-[#E11D48]/10">
                            <span className="inline-flex items-center gap-1.5 text-[#FB7185]">
                              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                              Taskmare Labs
                            </span>
                          </th>
                          <th className="py-5 px-6 font-bold">Traditional Agency</th>
                          <th className="py-5 px-6 font-bold">Freelance Marketplaces</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06]">
                        {COMPARISON_ROWS.map((row) => (
                          <tr key={row.aspect} className="hover:bg-white/[0.02] transition-colors">
                            <td className="py-4 px-6 font-bold text-white">{row.aspect}</td>
                            <td className="py-4 px-6 bg-[#E11D48]/[0.06] font-semibold text-white">
                              <span className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                                {row.taskmare}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-white/50">
                              <span className="flex items-start gap-2">
                                <XCircle className="w-4 h-4 text-white/30 shrink-0 mt-0.5" aria-hidden="true" />
                                {row.agencies}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-white/50">
                              <span className="flex items-start gap-2">
                                <XCircle className="w-4 h-4 text-rose-500/60 shrink-0 mt-0.5" aria-hidden="true" />
                                {row.freelancers}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-[28px] sm:rounded-full p-6 sm:pl-7 sm:pr-2.5 sm:py-2.5 bg-white/[0.05] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-white/60">
                  <span>Looking for a transparent software studio that works like an extension of your own company?</span>
                  <button type="button" onClick={onOpenEnquiry} className="btn-pill btn-pill-brand text-xs px-5 py-3 shrink-0 self-start sm:self-auto">
                    Discuss Your Project With an Engineer
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: Process */}
            {activeTab === 'process' && (
              <div className="animate-in fade-in duration-300">
                {/* Step rail */}
                <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
                  <div aria-hidden="true" className="hidden sm:block absolute left-[8.33%] right-[8.33%] top-[22px] h-px bg-white/10">
                    <motion.div
                      className="h-full origin-left bg-gradient-to-r from-[#FB7185] to-[#E11D48]"
                      animate={{ scaleX: activeStep / (LIFECYCLE_STEPS.length - 1) }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </div>
                  {LIFECYCLE_STEPS.map((step, idx) => {
                    const isActive = activeStep === idx;
                    const Icon = step.icon;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        aria-pressed={isActive}
                        className="relative flex flex-col items-center text-center gap-2.5 py-1 group"
                      >
                        <span
                          className={`w-11 h-11 rounded-full inline-flex items-center justify-center border transition-all ${
                            isActive
                              ? 'bg-gradient-to-b from-[#FB7185] to-[#BE123C] border-transparent text-white shadow-[0_10px_26px_-6px_rgba(225,29,72,0.9)] scale-110'
                              : 'bg-[#15181F] border-white/10 text-white/50 group-hover:text-white'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-[#FB7185]' : 'text-white/35'}`}>{step.number}</span>
                        <span className={`text-xs sm:text-[13px] font-bold leading-tight ${isActive ? 'text-white' : 'text-white/55'}`}>{step.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
                  {/* Active step */}
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="lg:col-span-7 rounded-[28px] p-7 sm:p-9 bg-white/[0.035] border border-white/[0.08] flex flex-col"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="w-10 h-10 rounded-2xl bg-[#E11D48]/15 inline-flex items-center justify-center">
                          <StepIcon className="w-5 h-5 text-[#E11D48]" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-mono font-bold text-[#FB7185]">
                          PHASE {currentStep.number} · {currentStep.name.toUpperCase()}
                        </span>
                      </span>
                      <span className="chip-ink !text-[11px] gap-1.5">
                        <Clock className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                        {currentStep.timeline}
                      </span>
                    </div>
                    <span className="mt-6 text-[11px] font-mono uppercase tracking-wider text-white/40">{currentStep.badge}</span>
                    <p className="mt-2 text-2xl sm:text-[28px] font-bold tracking-tight leading-tight">{currentStep.deliverable}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {currentStep.highlights.map((hl) => (
                        <span key={hl} className="chip-ink gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
                          {hl}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-8">
                      <button type="button" onClick={onOpenEnquiry} className="btn-pill btn-pill-brand text-sm px-6 py-3.5">
                        Build With This Process
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>

                  {/* Infographic */}
                  <div className="lg:col-span-5 rounded-[28px] p-5 bg-white/[0.035] border border-white/[0.08] flex flex-col">
                    <div className="flex items-center justify-between text-xs font-mono text-white/45 px-1">
                      <span>Official Lifecycle Diagram</span>
                      <button type="button" onClick={() => setIsZoomed(true)} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                        <Eye className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
                        Inspect HD
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsZoomed(true)}
                      className="mt-3 flex-1 rounded-2xl bg-black/60 border border-white/5 p-4 flex items-center justify-center group"
                      aria-label="View full-resolution roadmap"
                    >
                      <img
                        src={BRAND_ASSETS.aboutPlan}
                        alt="Taskmare Labs full product development lifecycle roadmap infographic"
                        className="w-full h-auto max-h-64 object-contain group-hover:scale-[1.02] transition-transform duration-300"
                        loading="lazy"
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
          </AnimatePresence>

          {/* Trust anchors */}
          <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-white/50">
            <span className="flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
              100% Scratch-built native architecture
            </span>
            <span className="flex items-center gap-2.5 sm:justify-center">
              <GitBranch className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              Direct senior developer communication
            </span>
            <span className="flex items-center gap-2.5 sm:justify-end">
              <Lock className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
              100% Git IP &amp; Bilateral NDA
            </span>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setIsZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Product Lifecycle Roadmap Diagram"
        >
          <div
            className="relative max-w-2xl w-full max-h-[92vh] bg-[#0B0D11] rounded-[28px] shadow-2xl border border-white/10 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-base text-white">Full-Lifecycle Product Journey Roadmap</h4>
                <p className="text-xs text-white/45 font-mono">Plan · Design · Develop · Audit · Launch · Scale</p>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-[#E11D48] transition-colors inline-flex items-center justify-center"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto p-5 sm:p-6 flex justify-center">
              <img
                src={BRAND_ASSETS.aboutPlan}
                alt="Our steps: plan, design, develop, test, launch and support"
                className="w-full max-w-lg h-auto object-contain rounded-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
