import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO, openWhatsAppWithMessage } from '../data/company';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Grants & Subsidies', to: '/grants' },
  { label: 'Business Loans', to: '/loans' },
  { label: 'Technology Solutions', to: '/technology' },
  { label: 'Branding & Marketing', to: '/digital-marketing' },
  { label: 'Visa Assistance', to: '/visa-assistance' },
  { label: 'Contact Us', to: '/contact' },
];

const FOOTER_SERVICES = [
  { label: 'Government Grants & Subsidies', to: '/grants' },
  { label: 'Business Loans & Credit Support', to: '/loans' },
  { label: 'DPR & Project Report Preparation', to: '/services' },
  { label: 'MSME, GST & Trademark Support', to: '/services' },
  { label: 'Website, CRM & Custom Software', to: '/technology' },
  { label: 'Branding & Digital Marketing', to: '/digital-marketing' },
  { label: 'Visa & Travel Documentation', to: '/visa-assistance' },
];

export default function Footer({ onOpenConsultation }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#02024A] text-white">
      {/* Animated gold divider */}
      <div aria-hidden="true" className="h-[2px] w-full gold-shimmer-line" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-grid opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top CTA strip */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#C89A3A]/25 bg-[#151B54]/65 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89A3A]">
              Partner With NAGMBIZ Advisory
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to Move Your Business Forward?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Speak with our team regarding documentation, funding guidance, technology systems, or digital growth.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenConsultation && onOpenConsultation()}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-5 py-3 text-sm font-bold text-[#02024A] transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <span>Request Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                openWhatsAppWithMessage(
                  'Hello NAGMBIZ Advisory, I would like to know more about your services.'
                )
              }
              className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/45 bg-[#25D366]/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#25D366] hover:text-[#02024A] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </button>
          </div>
        </div>

        {/* Main 4-column Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <BrandLogo size="lg" theme="dark" />
            </Link>
            <p className="mt-4 text-sm font-semibold tracking-wide text-[#E9D9B5]">
              {COMPANY_INFO.name}
            </p>
            <p className="mt-1 font-serif text-lg italic text-[#C89A3A]">
              &ldquo;{COMPANY_INFO.tagline}&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {COMPANY_INFO.description} {COMPANY_INFO.extendedDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-[#E9D9B5]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-slate-300 transition-colors hover:text-[#E9D9B5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-[#E9D9B5]">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-slate-300 transition-colors hover:text-[#E9D9B5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-[#E9D9B5]">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3A]" />
                <a
                  href={COMPANY_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-white"
                >
                  {COMPANY_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C89A3A]" />
                <a
                  href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#C89A3A]" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            &copy; {year} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="max-w-xl text-slate-400/90">
            Advisory &amp; documentation support only. Grant approvals, bank loan sanctions, and visa decisions rest solely with the respective official authorities and lending institutions.
          </p>
        </div>
      </div>
    </footer>
  );
}
