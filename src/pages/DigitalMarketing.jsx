import {
  ArrowRight,
  Award,
  BarChart3,
  Brush,
  CheckCircle2,
  Layers,
  Megaphone,
  Palette,
  Share2,
  Sparkles,
  Target,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import PageHero from '../components/PageHero';
import {
  AnimatedSection,
  StaggerGrid,
  StaggerItem,
} from '../components/AnimatedSection';

const MARKETING_SERVICES = [
  {
    icon: Share2,
    title: 'Social Media Management',
    description:
      'Structured content calendars, platform-native creatives, caption copywriting, and consistent community engagement across Instagram, LinkedIn, and Facebook.',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing Campaigns',
    description:
      'Goal-oriented search and social ad campaigns designed to build brand awareness, reach decision-makers, and drive qualified inbound traffic.',
  },
  {
    icon: Palette,
    title: 'Graphic Design & Creative Design',
    description:
      'High-impact visual assets including social carousels, corporate brochures, company profiles, pitch decks, flyers, and campaign banners.',
  },
  {
    icon: Brush,
    title: 'Branding & Visual Identity',
    description:
      'Cohesive color systems, typography pairings, brand tone, and stationery guidelines that position your company with executive credibility.',
  },
  {
    icon: Target,
    title: 'Lead Generation Funnels',
    description:
      'Dedicated landing pages, lead-magnet workflows, and WhatsApp/CRM capture hooks built to turn audience attention into actionable enquiries.',
  },
  {
    icon: BarChart3,
    title: 'Customer Acquisition Support',
    description:
      'Coordinated campaign messaging, audience refinement, and enquiry follow-up structuring to support sustainable sales pipeline growth.',
  },
];

export default function DigitalMarketing({ onOpenConsultation }) {
  return (
    <>
      <PageHead
        title="Branding & Digital Marketing"
        description="Social media management, digital marketing, graphic design, branding, creative design, lead generation, and customer acquisition support by NAGMBIZ Advisory."
      />

      <PageHero
        badge="Brand & Growth Studio"
        breadcrumb="Branding & Marketing"
        title="Branding & Digital"
        highlight="Marketing Growth"
        subtitle="Elevate how the market perceives your business with refined brand design, consistent social media presence, and structured lead-generation funnels."
        onPrimaryCta={() => onOpenConsultation('Digital Marketing')}
        primaryCtaLabel="Plan Your Brand Campaign"
        secondaryCtaLabel="Explore Tech Solutions"
        secondaryCtaTo="/technology"
        asideContent={
          <div className="glass-navy rounded-3xl p-7 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#C89A3A]" />
                <span className="font-display text-sm font-bold uppercase tracking-wider text-[#E9D9B5]">
                  Creative &amp; Acquisition Suite
                </span>
              </div>
              <Award className="h-5 w-5 text-[#C89A3A]" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                'Brand Identity Kits',
                'Company Profiles',
                'Social Media Grids',
                'Lead Ad Funnels',
              ].map((tag) => (
                <div
                  key={tag}
                  className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-xs font-semibold text-white"
                >
                  <span className="mb-1 block h-1 w-6 rounded-full bg-[#C89A3A]" />
                  {tag}
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-300">
              Paired directly with our CRM &amp; WhatsApp automation tools so every marketing enquiry reaches your sales desk immediately.
            </p>
          </div>
        }
      />

      <section className="bg-[#F8F9FC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
              Creative &amp; Growth Practice
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#02024A] sm:text-4xl">
              Design Authority Meets Measurable Lead Generation
            </h2>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MARKETING_SERVICES.map((item) => {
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
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation('Digital Marketing')}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C89A3A] hover:text-[#02024A] cursor-pointer"
                    >
                      <span>Enquire About This</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Brand Collateral & Funnel Strip */}
      <section className="bg-white py-20 border-t border-[#02024A]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#02024A] p-8 sm:p-12 text-white shadow-2xl">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C89A3A]">
                  Full-Funnel Approach
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                  From First Visual Impression to Qualified Customer Conversation
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Whether you are launching a new venture needing brand collateral and social presence, or an established business looking for consistent lead acquisition, we align creative quality with conversion structure.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-sm text-slate-200">
                  {[
                    'Corporate Profiles & Pitch Decks',
                    'Social Media Content & Reels Design',
                    'Meta & Google Campaign Management',
                    'Landing Pages + WhatsApp Lead Routing',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C89A3A]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-4">
                <div className="rounded-2xl border border-[#C89A3A]/35 bg-[#151B54]/75 p-6 w-full">
                  <Layers className="h-6 w-6 text-[#C89A3A]" />
                  <p className="mt-3 font-display text-lg font-bold">
                    Ready to strengthen your brand presence?
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Share your goals and receive a tailored marketing &amp; design proposal.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation('Digital Marketing')}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-5 py-3 text-sm font-bold text-[#02024A] cursor-pointer"
                  >
                    <span>Talk to Our Marketing Team</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
