import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Banknote,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Search,
  ShieldAlert,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import PageHero from '../components/PageHero';
import { AnimatedSection } from '../components/AnimatedSection';
import { LOAN_CATEGORIES, LOANS_DATA } from '../data/loans';
import { openWhatsAppWithMessage } from '../data/company';

export default function Loans({ onOpenConsultation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [enquiry, setEnquiry] = useState({
    name: '',
    mobile: '',
    businessName: '',
    schemeFocus: 'MSME Credit Support',
    notes: '',
  });
  const [error, setError] = useState('');

  const filteredLoans = useMemo(() => {
    return LOANS_DATA.filter((item) => {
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

  const handleFundingSubmit = (e) => {
    e.preventDefault();
    const cleaned = enquiry.mobile.replace(/[\s\-()]/g, '');
    if (!enquiry.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^(?:\+?91|0)?[6-9]\d{9}$/.test(cleaned)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    const msg = [
      'Hello NAGMBIZ Advisory,',
      'I would like to enquire about your services.',
      `Name: ${enquiry.name.trim()}`,
      `Mobile: ${enquiry.mobile.trim()}`,
      `Business Name: ${enquiry.businessName.trim() || 'Not specified'}`,
      'Interested Service: Business Loan Support',
      `Message: Category: ${enquiry.schemeFocus}. ${enquiry.notes.trim() || 'Looking for loan documentation & DPR guidance.'}`,
      'Please contact me regarding this enquiry.',
    ].join('\n');
    openWhatsAppWithMessage(msg);
  };

  return (
    <>
      <PageHead
        title="Business Loans & Credit Support"
        description="Documentation, CMA data, and DPR support for government-supported business loans, MSME credit schemes, startup credit guarantees, and agri/food-processing finance."
      />

      <PageHero
        badge="Credit & Project Finance Support"
        breadcrumb="Business Loans"
        title="Business Loans &"
        highlight="Credit Support"
        subtitle="Structured financial projections, CMA compilation, and DPR preparation for government-supported credit guarantee schemes, MSME loans, and agriculture & food-processing finance."
        onPrimaryCta={() => onOpenConsultation('Business Loan Support')}
        primaryCtaLabel="Request Loan Documentation Support"
        secondaryCtaLabel="Explore Grants & Subsidies"
        secondaryCtaTo="/grants"
        asideContent={
          <div className="glass-navy rounded-3xl p-7 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C89A3A]/20 text-[#E9D9B5]">
                <Banknote className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C89A3A]">
                  Credit File Readiness
                </p>
                <p className="font-display text-lg font-bold text-white">
                  Bank-Ready Documentation
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3A]" />
                <span>Detailed Project Reports (DPR) &amp; 5-year cash-flow forecasts</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3A]" />
                <span>CMA data &amp; working capital assessment schedules</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3A]" />
                <span>CGTMSE, Mudra, Stand-Up India &amp; CGSS documentation guidance</span>
              </li>
            </ul>
          </div>
        }
      />

      <section className="bg-[#F8F9FC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Non-Guarantee Disclaimer */}
          <AnimatedSection>
            <div className="mb-10 rounded-2xl border border-[#C89A3A]/45 bg-[#FFFDF7] p-5 sm:p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#C89A3A]" />
                <div className="text-sm leading-relaxed text-[#02024A]">
                  <p className="font-display font-bold">
                    Credit Documentation Notice
                  </p>
                  <p className="mt-1 text-slate-700">
                    NAGMBIZ Advisory assists with financial documentation, DPR preparation, and scheme orientation. We do <strong>not</strong> guarantee loan sanction, interest rates, or bank approval. All credit underwriting and sanction decisions rest solely with banks, NBFCs, SIDBI, or Member Lending Institutions (MLIs).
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
                  placeholder="Search loan or credit schemes..."
                  aria-label="Search loan schemes"
                  className="w-full rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] py-2.5 pl-10 pr-4 text-sm text-[#02024A] placeholder:text-slate-400 focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/20"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {LOAN_CATEGORIES.map((category) => {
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

          {/* Scheme Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredLoans.map((loan) => (
              <motion.article
                key={loan.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45 }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#02024A]/10 bg-white p-6 sm:p-7 shadow-[0_8px_28px_rgba(2,2,74,0.05)] transition-all duration-300 hover:border-[#C89A3A]/60"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#02024A] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E9D9B5]">
                    {loan.category}
                  </span>

                  <h2 className="mt-4 font-display text-xl font-bold text-[#02024A]">
                    {loan.name}
                  </h2>

                  <div className="mt-4 space-y-3 rounded-xl bg-[#F8F9FC] p-4 text-sm">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Loan or Credit Support Type
                      </span>
                      <span className="font-semibold text-[#02024A]">
                        {loan.supportType}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Maximum Limit (Per Scheme Norms)
                      </span>
                      <span className="font-semibold text-[#151B54]">
                        {loan.maxLimit}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Eligibility Overview
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {loan.eligibility}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#02024A]/10 pt-5">
                  <a
                    href={loan.officialSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#151B54] underline decoration-[#C89A3A]/60 underline-offset-4 hover:text-[#C89A3A]"
                  >
                    <span>Official Source ({loan.sourceLabel})</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenConsultation('Business Loan Support')}
                    className="rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-4 py-2.5 text-xs font-bold text-[#02024A] shadow-sm transition-transform hover:scale-[1.03] cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Dedicated Funding Enquiry Section */}
          <AnimatedSection className="mt-16">
            <div className="overflow-hidden rounded-3xl bg-[#02024A] text-white shadow-2xl">
              <div className="grid lg:grid-cols-12">
                <div className="p-8 sm:p-10 lg:col-span-5 flex flex-col justify-between bg-[#151B54]/60 border-b lg:border-b-0 lg:border-r border-white/10">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89A3A]">
                      Funding Enquiry Desk
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                      Need DPR or Credit Documentation Help?
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      Share your funding category and business details. Our advisory team will review your documentation requirements and connect with you directly on WhatsApp.
                    </p>
                  </div>
                  <p className="mt-8 text-xs text-[#E9D9B5]/80">
                    * Documentation and advisory guidance only; loan sanctions are subject to lender appraisal.
                  </p>
                </div>

                <form
                  onSubmit={handleFundingSubmit}
                  className="p-8 sm:p-10 lg:col-span-7 space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#E9D9B5]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={enquiry.name}
                        onChange={(e) =>
                          setEnquiry((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#C89A3A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#E9D9B5]">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={enquiry.mobile}
                        onChange={(e) =>
                          setEnquiry((p) => ({ ...p, mobile: e.target.value }))
                        }
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#C89A3A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#E9D9B5]">
                        Business Name
                      </label>
                      <input
                        type="text"
                        value={enquiry.businessName}
                        onChange={(e) =>
                          setEnquiry((p) => ({
                            ...p,
                            businessName: e.target.value,
                          }))
                        }
                        placeholder="Enterprise / Firm name"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#C89A3A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#E9D9B5]">
                        Credit Category
                      </label>
                      <select
                        value={enquiry.schemeFocus}
                        onChange={(e) =>
                          setEnquiry((p) => ({
                            ...p,
                            schemeFocus: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0A0E52] px-4 py-2.5 text-sm text-white focus:border-[#C89A3A] focus:outline-none"
                      >
                        <option value="Government-Supported Business Loans">
                          Government-Supported Business Loans
                        </option>
                        <option value="MSME Credit Support">
                          MSME Credit Support
                        </option>
                        <option value="Startup Credit Guarantee Schemes">
                          Startup Credit Guarantee Schemes
                        </option>
                        <option value="Agriculture & Food-Processing Finance">
                          Agriculture &amp; Food-Processing Finance
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#E9D9B5]">
                      Requirement Notes
                    </label>
                    <textarea
                      rows={2}
                      value={enquiry.notes}
                      onChange={(e) =>
                        setEnquiry((p) => ({ ...p, notes: e.target.value }))
                      }
                      placeholder="Briefly describe your project, sector, or documentation need..."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#C89A3A] focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs text-red-300">{error}</p>}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-6 py-3.5 text-sm font-bold text-[#02024A] transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Funding Enquiry on WhatsApp</span>
                  </button>
                </form>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
