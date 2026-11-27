import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Landmark,
  Search,
  ShieldAlert,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import PageHero from '../components/PageHero';
import { AnimatedSection } from '../components/AnimatedSection';
import { GRANT_CATEGORIES, GRANTS_DATA } from '../data/grants';

export default function Grants({ onOpenConsultation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filteredGrants = useMemo(() => {
    return GRANTS_DATA.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.supportType.toLowerCase().includes(q) ||
        item.eligibility.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <PageHead
        title="Government Grants & Subsidies"
        description="Explore verified Indian central and state grant and subsidy schemes including SISFS, PMEGP, PMFME, NIDHI-PRAYAS, MSME Innovative, SAMRIDH, and TIDE 2.0."
      />

      <PageHero
        badge="Funding & Subsidy Support"
        breadcrumb="Grants & Subsidies"
        title="Government Grants &"
        highlight="Subsidy Programmes"
        subtitle="Structured eligibility screening, DPR preparation, and portal documentation assistance for recognized Indian startup, MSME, food-processing, and innovation support schemes."
        onPrimaryCta={() => onOpenConsultation('Grant & Subsidy Assistance')}
        primaryCtaLabel="Check Your Eligibility"
        secondaryCtaLabel="Explore Business Loans"
        secondaryCtaTo="/loans"
        asideContent={
          <div className="glass-navy rounded-3xl p-7 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C89A3A]/20 text-[#E9D9B5]">
                <Landmark className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C89A3A]">
                  How NAGMBIZ Helps
                </p>
                <p className="font-display text-lg font-bold text-white">
                  Documentation &amp; Scheme Readiness
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3A]" />
                <span>Mapping active central &amp; state schemes to your entity stage</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3A]" />
                <span>Preparing Detailed Project Reports (DPRs) &amp; pitch documentation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3A]" />
                <span>Verifying official portal windows &amp; compliance prerequisites</span>
              </li>
            </ul>
          </div>
        }
      />

      <section className="bg-[#F8F9FC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mandatory Advisory Disclaimer */}
          <AnimatedSection>
            <div className="mb-10 rounded-2xl border border-[#C89A3A]/45 bg-[#FFFDF7] p-5 sm:p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#C89A3A]" />
                <div className="text-sm leading-relaxed text-[#02024A]">
                  <p className="font-display font-bold">
                    Important Scheme &amp; Eligibility Notice
                  </p>
                  <p className="mt-1 text-slate-700">
                    NAGMBIZ Advisory provides scheme guidance, DPR compilation, and application documentation support only. We do <strong>not</strong> promise or guarantee grant approval. Eligibility criteria, funding ceilings, and active application windows change periodically and must always be verified directly on the official government portal before submission. Where a scheme involves a credit-linked subsidy or interest subvention on a loan (rather than a direct cash grant), this is explicitly noted below.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Search & Category Filters */}
          <div className="rounded-2xl border border-[#02024A]/10 bg-white p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:w-80">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search schemes (e.g. SISFS, PMEGP, Food)..."
                  aria-label="Search grant schemes"
                  className="w-full rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] py-2.5 pl-10 pr-4 text-sm text-[#02024A] placeholder:text-slate-400 focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/20"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {GRANT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#02024A] text-[#E9D9B5]'
                          : 'bg-[#F8F9FC] text-slate-600 hover:bg-[#02024A]/5 hover:text-[#02024A]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Scheme Cards */}
          {filteredGrants.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {filteredGrants.map((scheme) => (
                <motion.article
                  key={scheme.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45 }}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#02024A]/10 bg-white p-6 sm:p-7 shadow-[0_8px_28px_rgba(2,2,74,0.05)] transition-all duration-300 hover:border-[#C89A3A]/60 hover:shadow-[0_18px_42px_rgba(2,2,74,0.1)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#02024A] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E9D9B5]">
                        {scheme.category}
                      </span>
                      <span className="text-xs font-semibold text-[#C89A3A]">
                        Verify Window on Official Portal
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold text-[#02024A]">
                      {scheme.name}
                    </h2>

                    <div className="mt-4 space-y-3 rounded-xl bg-[#F8F9FC] p-4 text-sm">
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Type of Support
                        </span>
                        <span className="font-semibold text-[#02024A]">
                          {scheme.supportType}
                        </span>
                      </div>

                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Maximum Support (Per Published Guidelines)
                        </span>
                        <span className="font-semibold text-[#151B54]">
                          {scheme.maxSupport}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Basic Eligibility Summary
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {scheme.eligibility}
                      </p>
                    </div>

                    {scheme.note && (
                      <p className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50/80 px-3 py-2 text-xs text-amber-950 border border-amber-200/70">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C89A3A]" />
                        <span>{scheme.note}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#02024A]/10 pt-5">
                    <a
                      href={scheme.officialSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#151B54] underline decoration-[#C89A3A]/60 underline-offset-4 hover:text-[#C89A3A]"
                    >
                      <span>Official Source ({scheme.sourceLabel})</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onOpenConsultation('Grant & Subsidy Assistance')}
                      className="rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-4 py-2.5 text-xs font-bold text-[#02024A] shadow-sm transition-transform hover:scale-[1.03] cursor-pointer"
                    >
                      Check Eligibility
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-[#02024A]/10 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-[#02024A]">
                No schemes matched your search
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="mt-4 rounded-xl bg-[#02024A] px-5 py-2.5 text-sm font-semibold text-[#E9D9B5] cursor-pointer"
              >
                Show All Schemes
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
