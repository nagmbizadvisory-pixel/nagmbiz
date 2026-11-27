import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  ShoppingBag,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import PageHero from '../components/PageHero';
import {
  AnimatedSection,
  StaggerGrid,
  StaggerItem,
} from '../components/AnimatedSection';

const TECH_SOLUTIONS = [
  {
    icon: Globe,
    title: 'Website Development',
    description:
      'Executive corporate websites engineered with crisp typography, responsive layouts, fast load speeds, and lead-capture integration.',
    deliverables: ['Custom UI/UX architecture', 'Mobile-first responsive design', 'SEO & analytics readiness'],
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce Development',
    description:
      'Scalable online storefronts featuring structured product catalogs, cart & checkout flows, payment gateway setup, and order tracking.',
    deliverables: ['Catalog & inventory setup', 'Payment & shipping integrations', 'Conversion-focused product pages'],
  },
  {
    icon: LayoutDashboard,
    title: 'Web Applications',
    description:
      'Interactive browser-based portals for clients, partners, or internal operations with secure role-based access and clean dashboards.',
    deliverables: ['Client & vendor portals', 'Role-based permissions', 'Real-time data views'],
  },
  {
    icon: Code2,
    title: 'Custom Software Development',
    description:
      'Purpose-built software tailored around your unique operational rules—eliminating disconnected spreadsheets and manual bottlenecks.',
    deliverables: ['Tailored workflow logic', 'API & legacy integrations', 'Maintainable architecture'],
  },
  {
    icon: Database,
    title: 'CRM Systems & Customization',
    description:
      'Custom CRM pipelines configured to track every enquiry, deal stage, follow-up reminder, and team assignment effortlessly.',
    deliverables: ['Custom sales stages', 'Automated follow-up tasks', 'Team activity visibility'],
  },
  {
    icon: Workflow,
    title: 'Business & Sales Automation',
    description:
      'Automated triggers linking lead forms, WhatsApp notifications, email sequences, and billing workflows so no opportunity slips away.',
    deliverables: ['Instant lead routing', 'WhatsApp & email triggers', 'Automated reporting sync'],
  },
  {
    icon: Users,
    title: 'Customer Database Solutions',
    description:
      'Structured customer data architectures with clean segmentation, interaction history, tagging, and retention campaign readiness.',
    deliverables: ['Unified client records', 'Tagging & segmentation', 'Clean import/export governance'],
  },
];

export default function Technology({ onOpenConsultation }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <PageHead
        title="Technology & Digital Solutions"
        description="Website development, e-commerce platforms, custom web applications, CRM systems, sales & business process automation, and customer database solutions by NAGMBIZ Advisory."
      />

      <PageHero
        badge="Technology & Engineering Desk"
        breadcrumb="Technology Solutions"
        title="Digital Systems Built for"
        highlight="Operational Scale"
        subtitle="From modern corporate websites and e-commerce storefronts to custom web applications, CRM customization, and automated sales pipelines—we engineer technology that works the way your business works."
        onPrimaryCta={() => onOpenConsultation('Website & Software Development')}
        primaryCtaLabel="Discuss Your Tech Project"
        secondaryCtaLabel="View All Services"
        secondaryCtaTo="/services"
        asideContent={
          /* Animated Dashboard Mockup Panel */
          <div className="glass-navy relative rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C89A3A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E9D9B5]">
                NAGMBIZ CRM &amp; Automation UI
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-[11px] text-slate-400">Pipeline Status</p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  Lead Sync Active
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#C89A3A]">
                  <Zap className="h-3 w-3" /> Real-time Routing
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-[11px] text-slate-400">Workflow Engine</p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  Auto Follow-Ups
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-emerald-300">
                  <Bot className="h-3 w-3" /> WhatsApp + Email
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-[#02024A]/65 p-4">
              {[
                { label: 'Web Lead Capture', tag: 'Connected' },
                { label: 'CRM Qualification Stage', tag: 'Automated' },
                { label: 'Customer Database Sync', tag: 'Segmented' },
              ].map((row, idx) => (
                <motion.div
                  key={row.label}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.85, 1, 0.85] }
                  }
                  transition={{
                    duration: 3,
                    delay: idx * 0.5,
                    repeat: Infinity,
                  }}
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs"
                >
                  <span className="font-medium text-slate-200">{row.label}</span>
                  <span className="rounded-md bg-[#C89A3A]/20 px-2 py-0.5 text-[10px] font-bold text-[#E9D9B5]">
                    {row.tag}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        }
      />

      {/* Core Capabilities Grid */}
      <section className="bg-[#F8F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
              End-to-End Web, Software &amp; Automation Engineering
            </h2>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TECH_SOLUTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#02024A]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89A3A]/60 hover:shadow-xl">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#02024A] text-[#E9D9B5] transition-colors group-hover:bg-[#C89A3A] group-hover:text-[#02024A]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-[#02024A]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                      <ul className="mt-5 space-y-2 border-t border-[#02024A]/10 pt-4">
                        {item.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-center gap-2 text-xs font-medium text-[#151B54]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C89A3A]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenConsultation('Website & Software Development')
                      }
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C89A3A] hover:text-[#02024A] cursor-pointer"
                    >
                      <span>Request Scope Call</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Dark Automation Architecture Showcase */}
      <section className="relative overflow-hidden bg-[#02024A] py-20 sm:py-24 text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-navy-grid opacity-55" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <AnimatedSection className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
                Automation Blueprint
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Connect Your Website, CRM &amp; Sales Team Seamlessly
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Manual copy-pasting between website forms, spreadsheets, and WhatsApp slows response times. We design integrated sales &amp; business automation flows so your team responds faster and tracks every customer touchpoint cleanly.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation('Website & Software Development')
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-6 py-3.5 text-sm font-bold text-[#02024A] cursor-pointer"
                >
                  <span>Build Your Custom System</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.12} className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Layers,
                    title: 'Unified Data Model',
                    text: 'Clean customer database structure with zero duplicate chaos.',
                  },
                  {
                    icon: Workflow,
                    title: 'Trigger-Based Actions',
                    text: 'Instant notifications, task assignments, and status updates.',
                  },
                  {
                    icon: Database,
                    title: 'Custom Dashboards',
                    text: 'Clear visibility over leads, conversions, and operational tasks.',
                  },
                  {
                    icon: Globe,
                    title: 'Scalable Web Stack',
                    text: 'Built with modern frameworks for speed, security, and maintainability.',
                  },
                ].map((card) => {
                  const CardIcon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="glass-navy rounded-2xl p-5"
                    >
                      <CardIcon className="h-5 w-5 text-[#C89A3A]" />
                      <h3 className="mt-3 font-display text-base font-bold text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {card.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
