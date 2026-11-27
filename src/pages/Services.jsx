import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import PageHead from '../components/PageHead';
import PageHero from '../components/PageHero';
import ServiceCard from '../components/ServiceCard';
import { AnimatedSection } from '../components/AnimatedSection';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';

export default function Services({ onOpenConsultation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filteredServices = useMemo(() => {
    return SERVICES.filter((svc) => {
      const matchesCat =
        selectedCategory === 'All' || svc.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.shortDescription.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <PageHead
        title="Our Services"
        description="Explore all 14 NAGMBIZ Advisory services covering grants, business loans, DPR preparation, MSME/GST/trademark registration, custom software, CRM, marketing, and visa documentation."
      />

      <PageHero
        badge="Complete Service Portfolio"
        breadcrumb="Our Services"
        title="Comprehensive Business &"
        highlight="Technology Services"
        subtitle="From funding application support, DPR preparation, and compliance registrations to custom CRM software, digital marketing, and visa documentation—explore every capability we offer."
        onPrimaryCta={() => onOpenConsultation('Business Consultancy')}
        primaryCtaLabel="Discuss Your Requirement"
        secondaryCtaLabel="Contact Us"
        secondaryCtaTo="/contact"
      />

      <section className="bg-[#F8F9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter & Search Bar */}
          <AnimatedSection className="rounded-2xl border border-[#02024A]/10 bg-white p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {SERVICE_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#02024A] text-[#E9D9B5] shadow-sm'
                          : 'bg-[#F8F9FC] text-slate-600 hover:bg-[#02024A]/5 hover:text-[#02024A]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services..."
                  aria-label="Search services"
                  className="w-full rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] py-2.5 pl-10 pr-4 text-sm text-[#02024A] placeholder:text-slate-400 focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/20"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Services Grid */}
          {filteredServices.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onEnquire={(svc) => onOpenConsultation(svc)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-[#02024A]/10 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-[#02024A]">
                No matching services found
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing your search filter or contact our team directly with your custom requirement.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="mt-5 rounded-xl bg-[#02024A] px-5 py-2.5 text-sm font-semibold text-[#E9D9B5] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
