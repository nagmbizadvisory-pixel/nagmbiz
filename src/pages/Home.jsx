import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Banknote,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  FileCheck2,
  Landmark,
  Layers,
  Megaphone,
  Plane,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import PageHead from '../components/PageHead';
import ServiceCard from '../components/ServiceCard';
import {
  AnimatedSection,
  StaggerGrid,
  StaggerItem,
} from '../components/AnimatedSection';
import { SERVICES } from '../data/services';
import { COMPANY_INFO } from '../data/company';

const PILLARS = [
  {
    title: 'Funding & Subsidies',
    description:
      'Scheme discovery, eligibility screening, DPR preparation, and structured filing support for grants and credit programmes.',
    icon: Landmark,
    to: '/grants',
  },
  {
    title: 'Business Documentation',
    description:
      'Udyam MSME, GST, Startup India, Trademark filings, and lender-ready financial project documentation.',
    icon: FileCheck2,
    to: '/services',
  },
  {
    title: 'Technology & Automation',
    description:
      'Corporate websites, custom web apps, CRM customization, and automated sales workflows built for scale.',
    icon: Code2,
    to: '/technology',
  },
  {
    title: 'Branding & Global Mobility',
    description:
      'Creative branding, digital lead acquisition, and organized visa & travel documentation assistance.',
    icon: Megaphone,
    to: '/digital-marketing',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Discovery & Eligibility Mapping',
    description:
      'We understand your business stage, sector, and goals—mapping applicable schemes, compliance requirements, or technology scope.',
  },
  {
    step: '02',
    title: 'Documentation & Architecture',
    description:
      'Our team compiles accurate project reports, financial models, application checklists, or technical wireframes.',
  },
  {
    step: '03',
    title: 'Submission, Build & Launch',
    description:
      'Whether filing applications on official portals or shipping custom CRM and web platforms, execution stays structured and transparent.',
  },
  {
    step: '04',
    title: 'Ongoing Growth Support',
    description:
      'Post-launch digital marketing, lead management systems, and advisory follow-through to keep operations moving.',
  },
];

const PARTICLES = [
  { top: '16%', left: '12%', size: 6, delay: 0, duration: 7 },
  { top: '28%', left: '84%', size: 5, delay: 1.2, duration: 8.5 },
  { top: '62%', left: '18%', size: 4, delay: 0.6, duration: 6.5 },
  { top: '74%', left: '76%', size: 7, delay: 1.8, duration: 9 },
  { top: '42%', left: '52%', size: 4, delay: 2.1, duration: 7.5 },
  { top: '18%', left: '64%', size: 5, delay: 0.9, duration: 8 },
];

export default function Home({ onOpenConsultation, onHeroScrolledPast }) {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);
  const sentinelRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  // Trigger contact popup once per session when visitor scrolls past homepage hero
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !onHeroScrolledPast) return;

    let hasScrolled = false;
    const onScroll = () => {
      if (window.scrollY > 120) {
        hasScrolled = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && hasScrolled) {
          onHeroScrolledPast();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [onHeroScrolledPast]);

  const featuredServices = SERVICES.slice(0, 6);

  return (
    <>
      <PageHead
        title="Your Business. Our Expertise."
        description="NAGMBIZ Advisory helps businesses navigate funding opportunities, documentation, technology, marketing and growth with professional support."
      />

      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center overflow-hidden bg-[#02024A] pt-24 pb-20 text-white"
      >
        {/* Parallax Background Layer */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: bgY }}
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute inset-0 bg-navy-grid opacity-75" />
          <div className="absolute -top-32 left-[-8%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(21,27,84,0.95)_0%,transparent_70%)]" />
          <div className="absolute top-[12%] right-[-6%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(200,154,58,0.18)_0%,transparent_68%)] blur-2xl" />
          <div className="absolute bottom-[-15%] left-[35%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(200,154,58,0.12)_0%,transparent_72%)] blur-2xl" />

          {/* Moving gold light particles */}
          {!prefersReducedMotion &&
            PARTICLES.map((p, i) => (
              <motion.span
                key={i}
                style={{
                  top: p.top,
                  left: p.left,
                  width: p.size,
                  height: p.size,
                }}
                animate={{
                  y: [0, -24, 0],
                  opacity: [0.25, 0.85, 0.25],
                  scale: [1, 1.25, 1],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-[#E9D9B5] shadow-[0_0_14px_rgba(200,154,58,0.9)]"
              />
            ))}

          {/* Architectural geometric ring */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
            className="hidden lg:block absolute right-[7%] top-[18%] h-[460px] w-[460px] rounded-full border border-[#C89A3A]/15 border-dashed"
          />
        </motion.div>

        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: contentY, opacity: contentOpacity }
          }
          className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="mb-6 flex flex-wrap items-center gap-4"
              >
                <div className="rounded-xl border border-[#C89A3A]/30 bg-white/5 px-3.5 py-2 backdrop-blur-sm">
                  <BrandLogo size="sm" theme="dark" />
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C89A3A]/35 bg-[#151B54]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D9B5]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C89A3A]" />
                  <span>Advisory &amp; Technology Partner</span>
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
              >
                Your Business.
                <span className="mt-1 block text-gold-gradient">
                  Our Expertise.
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                Helping businesses navigate funding opportunities, documentation,
                technology, marketing and growth with professional support.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.34 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-7 py-4 text-sm font-bold text-[#02024A] shadow-[0_14px_35px_rgba(200,154,58,0.32)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_18px_42px_rgba(200,154,58,0.48)]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => onOpenConsultation()}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[#E9D9B5]/35 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#C89A3A] hover:bg-white/10 cursor-pointer"
                >
                  <span>Talk to Our Team</span>
                </button>
              </motion.div>

              {/* Concise capability strip */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.48 }}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-slate-300"
              >
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#C89A3A]" />
                  Grants, Loans &amp; DPR Support
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#C89A3A]" />
                  Custom Software &amp; CRM
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#C89A3A]" />
                  Branding &amp; Visa Documentation
                </span>
              </motion.div>
            </div>

            {/* Right Visual Advisory Architecture Cards */}
            <div className="lg:col-span-5">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="relative mx-auto max-w-md lg:max-w-none"
              >
                <div className="glass-navy relative rounded-3xl p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C89A3A]">
                        Integrated Practice
                      </p>
                      <h2 className="mt-1 font-display text-lg font-bold text-white">
                        End-to-End Business Desk
                      </h2>
                    </div>
                    <span className="rounded-full border border-[#C89A3A]/40 bg-[#C89A3A]/15 px-3 py-1 text-[11px] font-semibold text-[#E9D9B5]">
                      MSME &bull; Startups
                    </span>
                  </div>

                  <div className="mt-5 space-y-3.5">
                    {[
                      {
                        icon: Landmark,
                        title: 'Funding & DPR Documentation',
                        sub: 'Grants, subsidies, credit schemes & bankable project reports',
                        to: '/grants',
                      },
                      {
                        icon: Workflow,
                        title: 'Digital Systems & Automation',
                        sub: 'Websites, custom web apps, CRM & sales pipelines',
                        to: '/technology',
                      },
                      {
                        icon: Megaphone,
                        title: 'Brand Identity & Lead Growth',
                        sub: 'Creative design, social media & acquisition funnels',
                        to: '/digital-marketing',
                      },
                      {
                        icon: Plane,
                        title: 'Visa & Travel Documentation',
                        sub: 'Organized checklists, forms & appointment coordination',
                        to: '/visa-assistance',
                      },
                    ].map((row, idx) => {
                      const RowIcon = row.icon;
                      return (
                        <motion.div
                          key={row.title}
                          whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Link
                            to={row.to}
                            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:border-[#C89A3A]/45 hover:bg-white/[0.08]"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89A3A]/15 text-[#E9D9B5]">
                              <RowIcon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-display text-sm font-semibold text-white">
                                {row.title}
                              </p>
                              <p className="truncate text-xs text-slate-300">
                                {row.sub}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#C89A3A]" />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Floating accent badge */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -8, 0] }
                  }
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 rounded-2xl border border-[#C89A3A]/40 bg-[#151B54]/95 px-5 py-3.5 shadow-2xl backdrop-blur-md"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E9D9B5]">
                    Ahmedabad &bull; Pan-India Support
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Consultancy &bull; Technology &bull; Documentation
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#pillars"
          aria-label="Scroll down to explore services"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E9D9B5]/80 hover:text-[#E9D9B5]"
        >
          <span>Scroll</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4 text-[#C89A3A]" />
          </motion.span>
        </motion.a>
      </section>

      {/* Scroll sentinel to trigger ContactPopup once visitor scrolls past hero */}
      <div ref={sentinelRef} aria-hidden="true" className="h-1 w-full" />

      {/* =====================================================
          PILLARS SECTION
      ===================================================== */}
      <section id="pillars" className="relative bg-[#F8F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              Advisory Architecture
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
              Four Pillars Designed for Modern Businesses
            </h2>
            <p className="mt-4 text-base text-slate-600">
              From preparing scheme applications and project reports to deploying custom CRM software and acquisition campaigns, NAGMBIZ brings specialized capabilities under one roof.
            </p>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <Link
                    to={pillar.to}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#02024A]/10 bg-white p-6 shadow-[0_8px_28px_rgba(2,2,74,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89A3A]/60 hover:shadow-[0_20px_44px_rgba(2,2,74,0.1)]"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#02024A] text-[#E9D9B5] transition-colors duration-300 group-hover:bg-[#C89A3A] group-hover:text-[#02024A]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-[#02024A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C89A3A]">
                      Explore Pillar
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================
          FEATURED SERVICES GRID
      ===================================================== */}
      <section className="relative bg-white py-20 sm:py-24 border-y border-[#02024A]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
                What We Deliver
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
                Comprehensive Advisory &amp; Digital Services
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Explore our core consulting, funding documentation, software engineering, and growth support practices.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] px-5 py-3 text-sm font-bold text-[#02024A] transition-colors hover:border-[#C89A3A] hover:bg-[#02024A] hover:text-white"
            >
              <span>View All 14 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard
                  service={service}
                  onEnquire={(svc) => onOpenConsultation(svc)}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================
          FUNDING & CREDIT PATHWAYS (NAVY SECTION)
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#02024A] py-20 sm:py-24 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-grid opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              Funding &amp; Documentation Desk
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Navigate Grants, Subsidies &amp; Business Credit With Clarity
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Understanding the difference between direct grants, credit-linked subsidies, and collateral-free loan guarantees is essential before applying. We help organize your eligibility assessment, DPR, and portal documentation accurately.
            </p>
          </AnimatedSection>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <AnimatedSection delay={0.05}>
              <div className="glass-navy flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C89A3A]/20 text-[#E9D9B5]">
                    <Landmark className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Government Grants &amp; Subsidies
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Explore central and state support programmes such as SISFS, PMEGP, PMFME, NIDHI-PRAYAS, MSME Innovative, SAMRIDH, and TIDE 2.0—complete with official portal links and transparent eligibility summaries.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to="/grants"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-5 py-3 text-sm font-bold text-[#02024A]"
                  >
                    <span>Explore Grant Schemes</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation('Grant & Subsidy Assistance')}
                    className="rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:border-[#C89A3A] cursor-pointer"
                  >
                    Check Eligibility
                  </button>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.12}>
              <div className="glass-navy flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C89A3A]/20 text-[#E9D9B5]">
                    <Banknote className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Business Loans &amp; Credit Support
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Structured project reports and credit documentation support for PMMY Mudra, CGTMSE, Stand-Up India, CGSS Startup Credit Guarantee, SIDBI, and Agri/Food-Processing finance.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to="/loans"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-5 py-3 text-sm font-bold text-[#02024A]"
                  >
                    <span>Explore Loan Support</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation('Business Loan Support')}
                    className="rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:border-[#C89A3A] cursor-pointer"
                  >
                    Funding Enquiry
                  </button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW WE WORK
      ===================================================== */}
      <section className="bg-[#F8F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              Execution Methodology
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
              How We Work With Your Team
            </h2>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="relative h-full rounded-2xl border border-[#02024A]/10 bg-white p-6 shadow-sm">
                  <span className="font-display text-3xl font-extrabold text-[#C89A3A]/45">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#02024A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================
          WHO WE SERVE + TECHNOLOGY & MARKETING TEASER
      ===================================================== */}
      <section className="bg-white py-20 sm:py-24 border-t border-[#02024A]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <AnimatedSection className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
                Technology &amp; Growth Studio
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
                Beyond Documentation: Systems That Scale Operations
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Funding and registrations are only half the journey. {COMPANY_INFO.name} builds high-converting websites, custom web applications, CRM pipelines, sales automations, and digital marketing engines so your business captures and converts demand seamlessly.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-4">
                {[
                  { icon: Layers, label: 'Websites & Web Apps' },
                  { icon: Workflow, label: 'CRM & Sales Automation' },
                  { icon: Compass, label: 'Branding & Identity' },
                  { icon: Building2, label: 'MSME & Startup Advisory' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-[#02024A]/10 bg-[#F8F9FC] p-3.5"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-[#C89A3A]" />
                      <span className="text-xs sm:text-sm font-semibold text-[#02024A]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#02024A] px-6 py-3.5 text-sm font-bold text-[#E9D9B5] transition-colors hover:bg-[#151B54]"
                >
                  <span>Explore Technology</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/digital-marketing"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#02024A]/20 px-6 py-3.5 text-sm font-bold text-[#02024A] transition-colors hover:border-[#C89A3A]"
                >
                  <span>Branding &amp; Marketing</span>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.12} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl bg-[#02024A] p-7 sm:p-9 text-white shadow-2xl">
                <div aria-hidden="true" className="absolute inset-0 bg-navy-grid opacity-60" />
                <div className="relative space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="h-5 w-5 text-[#C89A3A]" />
                      <span className="font-display text-sm font-bold uppercase tracking-wider text-[#E9D9B5]">
                        Client Growth Workspace
                      </span>
                    </div>
                    <span className="rounded-full bg-[#C89A3A]/20 px-3 py-1 text-[11px] font-semibold text-[#E9D9B5]">
                      Unified Stack
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C89A3A]">
                        CRM &amp; Lead Capture
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-white">
                        Centralized Lead Pipeline
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Structured prospect segmentation, follow-up stages &amp; WhatsApp routing.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C89A3A]">
                        Process Automation
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-white">
                        Automated Workflows
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Reduce manual follow-ups with synchronized alerts and status updates.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#C89A3A]/30 bg-[#151B54]/70 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#E9D9B5]">
                        Need a tailored solution for your company?
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenConsultation('Website & Software Development')}
                        className="text-xs font-bold text-[#C89A3A] underline underline-offset-4 hover:text-white cursor-pointer"
                      >
                        Request Demo &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
