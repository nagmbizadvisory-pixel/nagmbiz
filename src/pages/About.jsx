import {
  Briefcase,
  Building2,
  Compass,
  Eye,
  HeartHandshake,
  Layers,
  Rocket,
  Scale,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import PageHero from '../components/PageHero';
import {
  AnimatedSection,
  StaggerGrid,
  StaggerItem,
} from '../components/AnimatedSection';
import { COMPANY_INFO } from '../data/company';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Transparency & Integrity',
    description:
      'Honest guidance on scheme eligibility, documentation requirements, and realistic timelines—never overpromising approvals.',
  },
  {
    icon: Scale,
    title: 'Precision in Documentation',
    description:
      'Thorough verification of financial data, project reports, and compliance filings to minimize avoidable delays.',
  },
  {
    icon: HeartHandshake,
    title: 'Client-First Partnership',
    description:
      'Practical advisory tailored to the size, sector, and operational realities of each entrepreneur and enterprise.',
  },
  {
    icon: Layers,
    title: 'Integrated Execution',
    description:
      'Combining business consultancy, funding support, technology systems, and marketing under one coordinated team.',
  },
];

const WHO_WE_SERVE = [
  {
    icon: Rocket,
    title: 'Startups & Emerging Founders',
    description:
      'DPIIT registration guidance, pitch and DPR preparation, seed scheme mapping, and digital launch infrastructure.',
  },
  {
    icon: Building2,
    title: 'MSMEs & Manufacturing Units',
    description:
      'Udyam registration, subsidy and credit documentation, project reports, and operational process automation.',
  },
  {
    icon: Briefcase,
    title: 'Established Enterprises',
    description:
      'Custom CRM systems, web applications, branding refreshes, lead management databases, and expansion finance files.',
  },
  {
    icon: Users,
    title: 'Individuals & Global Applicants',
    description:
      'Organized visa and travel documentation assistance for business, study, work, and visitor applications.',
  },
];

const HOW_WE_WORK = [
  {
    step: '01',
    title: 'Consultation & Requirement Study',
    description:
      'We listen to your business objectives, review current documents or systems, and clarify what support is needed.',
  },
  {
    step: '02',
    title: 'Scope & Roadmap Definition',
    description:
      'We map applicable government schemes, compliance steps, or technical deliverables with clear documentation checklists.',
  },
  {
    step: '03',
    title: 'Structured Preparation & Build',
    description:
      'Our specialists prepare DPRs, filings, creative assets, or software modules with iterative review checkpoints.',
  },
  {
    step: '04',
    title: 'Submission & Continuous Support',
    description:
      'We guide portal submissions, handover digital tools cleanly, and remain available for follow-up business support.',
  },
];

export default function About({ onOpenConsultation }) {
  return (
    <>
      <PageHead
        title="About Us"
        description="Learn about NAGMBIZ Advisory—a business consultancy and technology services company supporting entrepreneurs, startups, MSMEs, and established businesses."
      />

      <PageHero
        badge="About NAGMBIZ Advisory"
        breadcrumb="About Us"
        title="Your Business."
        highlight="Our Expertise."
        subtitle="NAGMBIZ Advisory is a business consultancy and technology services company supporting entrepreneurs, startups, MSMEs and established businesses."
        onPrimaryCta={() => onOpenConsultation('Business Consultancy')}
        primaryCtaLabel="Talk to Our Team"
        secondaryCtaLabel="Explore Services"
        secondaryCtaTo="/services"
        asideContent={
          <div className="glass-navy rounded-3xl p-7 shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89A3A]">
              Our Commitment
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Structured Advisory &amp; Modern Execution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {COMPANY_INFO.extendedDescription}
            </p>
            <div className="mt-6 border-t border-white/10 pt-5 text-xs text-[#E9D9B5]">
              <p className="font-semibold uppercase tracking-wider text-[#C89A3A]">
                Office Location
              </p>
              <p className="mt-1.5 leading-relaxed text-slate-300">
                {COMPANY_INFO.fullAddress}
              </p>
            </div>
          </div>
        }
      />

      {/* Who We Are */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <AnimatedSection className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
                Who We Are
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
                Bridging Business Advisory, Documentation &amp; Technology
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                {COMPANY_INFO.description}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {COMPANY_INFO.extendedDescription}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Instead of coordinating with separate agencies for project reports, registrations, custom software, and marketing, founders and business owners work with one aligned partner focused on clarity and execution quality.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.12} className="lg:col-span-6">
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Our Vision */}
                <div className="rounded-2xl border border-[#02024A]/10 bg-[#02024A] p-7 text-white shadow-xl">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C89A3A]/20 text-[#E9D9B5]">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    Our Vision
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    To be a trusted advisory and technology partner that empowers Indian entrepreneurs, startups, and MSMEs to formalize, access opportunities responsibly, and scale with modern digital infrastructure.
                  </p>
                </div>

                {/* Our Mission */}
                <div className="rounded-2xl border border-[#C89A3A]/40 bg-[#F8F9FC] p-7 text-[#02024A] shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#02024A] text-[#E9D9B5]">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#02024A]">
                    Our Mission
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    To deliver accurate documentation support, transparent funding guidance, reliable software systems, and impactful branding that help clients make informed decisions and execute with confidence.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-[#F8F9FC] py-20 sm:py-24 border-y border-[#02024A]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              Our Values
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
              Principles That Guide Every Engagement
            </h2>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <StaggerItem key={val.title}>
                  <div className="h-full rounded-2xl border border-[#02024A]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C89A3A]/50">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#02024A] text-[#E9D9B5]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#02024A]">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {val.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              Who We Serve
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
              Supporting Businesses Across Every Growth Stage
            </h2>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
            {WHO_WE_SERVE.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="flex gap-5 rounded-2xl border border-[#02024A]/10 bg-[#F8F9FC] p-7">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#02024A] text-[#E9D9B5]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#02024A]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-[#02024A] py-20 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              How We Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              A Disciplined, Transparent Workflow
            </h2>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK.map((step) => (
              <StaggerItem key={step.step}>
                <div className="glass-navy h-full rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold text-[#C89A3A]">
                      {step.step}
                    </span>
                    <Compass className="h-4 w-4 text-[#E9D9B5]/60" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
