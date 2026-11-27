import {
  ArrowRight,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  FileText,
  FolderCheck,
  Globe2,
  GraduationCap,
  Plane,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import PageHero from '../components/PageHero';
import {
  AnimatedSection,
  StaggerGrid,
  StaggerItem,
} from '../components/AnimatedSection';

const VISA_CATEGORIES = [
  {
    icon: Plane,
    title: 'Travel & Tourist Visa Documentation',
    description:
      'Organized itinerary structuring, financial and employment document checklists, cover letter formatting, and application form support for international leisure travel.',
  },
  {
    icon: GraduationCap,
    title: 'Study Visa Documentation Assistance',
    description:
      'Systematic compilation of academic transcripts, admission letters, financial sponsorship proofs, and visa filing forms for students heading abroad.',
  },
  {
    icon: Briefcase,
    title: 'Work Visa Documentation Assistance',
    description:
      'Clear checklist organization for employer sponsorship papers, qualification verifications, and supporting personal documentation.',
  },
  {
    icon: Globe2,
    title: 'Business Visa Guidance',
    description:
      'Invitation letter verification, company incorporation & tax documentation organization, and travel schedule structuring for trade visits and conferences.',
  },
  {
    icon: UserCheck,
    title: 'Visitor Visa Assistance',
    description:
      'Family visit invitation documentation, sponsor relationship proofs, and complete supporting file assembly for smooth submission.',
  },
];

const SUPPORT_STEPS = [
  {
    icon: FileText,
    title: 'Application Form Preparation',
    description:
      'Careful review and accurate preparation of online and paper visa application forms to eliminate clerical discrepancies.',
  },
  {
    icon: FolderCheck,
    title: 'Supporting Document Organisation',
    description:
      'Country-specific checklists, financial & identity proof sequencing, and cleanly indexed submission folders.',
  },
  {
    icon: CalendarCheck,
    title: 'Appointment Scheduling Support',
    description:
      'Guidance on visa application centre (VAC) / biometric slot booking workflows and pre-appointment readiness.',
  },
];

export default function VisaAssistance({ onOpenConsultation }) {
  return (
    <>
      <PageHead
        title="Visa & Travel Documentation Assistance"
        description="Structured application form preparation, supporting document organisation, and appointment scheduling support for travel, study, work, business, and visitor visas."
      />

      <PageHero
        badge="Global Mobility & Documentation"
        breadcrumb="Visa Assistance"
        title="Visa & Travel"
        highlight="Documentation Assistance"
        subtitle="Meticulous form preparation, supporting document organisation, and appointment scheduling support for travel, study, work, business, and visitor visa applications."
        onPrimaryCta={() => onOpenConsultation('Visa Documentation')}
        primaryCtaLabel="Get Documentation Assistance"
        secondaryCtaLabel="Contact Our Desk"
        secondaryCtaTo="/contact"
        asideContent={
          <div className="glass-navy rounded-3xl p-7 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C89A3A]/20 text-[#E9D9B5]">
                <Plane className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C89A3A]">
                  Prepared With Precision
                </p>
                <p className="font-display text-lg font-bold text-white">
                  Stress-Free File Readiness
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {[
                'Travel, Study, Work, Business & Visitor files',
                'Accurate form filling & detail verification',
                'Structured supporting document indexing',
                'Appointment slot & biometric guidance',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="bg-[#F8F9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mandatory Official Disclaimer */}
          <AnimatedSection className="mb-12">
            <div className="rounded-2xl border border-[#C89A3A]/45 bg-[#FFFDF7] p-5 sm:p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#C89A3A]" />
                <div className="text-sm leading-relaxed text-[#02024A]">
                  <p className="font-display font-bold">
                    Official Visa Advisory Disclaimer
                  </p>
                  <p className="mt-1 text-slate-700">
                    NAGMBIZ Advisory provides administrative documentation assistance, form preparation, and appointment scheduling support only. We do <strong>not</strong> guarantee visa approval under any circumstances. All visa assessments, interviews, processing timelines, and final decisions are made solely by the relevant embassies, consulates, or immigration authorities.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Visa Categories */}
          <AnimatedSection className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              Categories Supported
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
              Tailored Documentation Guidance Across Visa Types
            </h2>
          </AnimatedSection>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VISA_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <StaggerItem key={cat.title}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#02024A]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C89A3A]/60">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#02024A] text-[#E9D9B5]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-[#02024A]">
                        {cat.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {cat.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation('Visa Documentation')}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C89A3A] hover:text-[#02024A] cursor-pointer"
                    >
                      <span>Request Checklist Help</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* 3-Step Support Process */}
          <div className="mt-20 rounded-3xl bg-[#02024A] p-8 sm:p-12 text-white">
            <AnimatedSection className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
                How We Assist
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                Three Pillars of Our Visa Documentation Support
              </h2>
            </AnimatedSection>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SUPPORT_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="glass-navy rounded-2xl p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C89A3A]/20 text-[#E9D9B5]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
