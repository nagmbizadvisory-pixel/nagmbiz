import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import PageHero from '../components/PageHero';
import BrandLogo from '../components/BrandLogo';
import { AnimatedSection } from '../components/AnimatedSection';
import {
  COMPANY_INFO,
  POPUP_SERVICE_OPTIONS,
  openWhatsAppWithMessage,
} from '../data/company';

export default function Contact() {
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    businessName: '',
    interestedService: 'Business Consultancy',
    message: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const cleanedMobile = form.mobile.replace(/[\s\-()]/g, '');

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!form.mobile.trim()) {
      nextErrors.mobile = 'Mobile number is required.';
    } else if (!/^(?:\+?91|0)?[6-9]\d{9}$/.test(cleanedMobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const msg = [
      'Hello NAGMBIZ Advisory,',
      'I would like to enquire about your services.',
      `Name: ${form.fullName.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `Business Name: ${form.businessName.trim() || 'Not specified'}`,
      `Interested Service: ${form.interestedService}`,
      `Message: ${form.message.trim() || 'Please get in touch regarding my enquiry.'}`,
      'Please contact me regarding this enquiry.',
    ].join('\n');

    openWhatsAppWithMessage(msg);
  };

  return (
    <>
      <PageHead
        title="Contact Us"
        description="Contact NAGMBIZ Advisory at 103, Hilltown Plaza, Near Amar Javan Circle, S.P. Ring Road, Nikol, Ahmedabad, Gujarat 380049. Call or WhatsApp +91 9104031506."
      />

      <PageHero
        badge="Get In Touch"
        breadcrumb="Contact Us"
        title="Connect With"
        highlight="NAGMBIZ Advisory"
        subtitle="Have questions about grants, business loans, project reports, software development, digital marketing, or visa documentation? Reach out directly to our team."
        secondaryCtaLabel="View All Services"
        secondaryCtaTo="/services"
      />

      <section className="bg-[#F8F9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Official Contact Details & Quick CTAs */}
            <AnimatedSection className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#02024A] p-7 sm:p-8 text-white shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89A3A]">
                  Official Contact Details
                </p>
                <BrandLogo size="sm" theme="dark" className="mt-4" />
                <h2 className="mt-2 font-display text-2xl font-bold">
                  {COMPANY_INFO.name}
                </h2>
                <p className="mt-1 font-serif text-lg italic text-[#E9D9B5]">
                  &ldquo;{COMPANY_INFO.tagline}&rdquo;
                </p>

                <div className="mt-7 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C89A3A]" />
                    <div>
                      <p className="font-semibold text-[#E9D9B5]">Office Address</p>
                      <p className="mt-1 leading-relaxed text-slate-300">
                        {COMPANY_INFO.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                      <a
                        href={COMPANY_INFO.mapsQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#C89A3A] hover:underline"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C89A3A]" />
                    <div>
                      <p className="font-semibold text-[#E9D9B5]">Phone / WhatsApp</p>
                      <a
                        href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                        className="mt-1 block text-slate-200 hover:text-white"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C89A3A]" />
                    <div>
                      <p className="font-semibold text-[#E9D9B5]">Email</p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="mt-1 block break-all text-slate-200 hover:text-white"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C89A3A]" />
                    <div>
                      <p className="font-semibold text-[#E9D9B5]">
                        Business Hours
                      </p>
                      <p className="mt-1 text-slate-300">
                        {COMPANY_INFO.businessHoursPlaceholder}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsAppWithMessage(
                        'Hello NAGMBIZ Advisory, I would like to know more about your services.'
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-[#02024A] transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Chat</span>
                  </button>

                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C89A3A]/50 bg-white/5 px-4 py-3 text-sm font-semibold text-[#E9D9B5] transition-colors hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send Email</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Right: Enquiry Form */}
            <AnimatedSection delay={0.1} className="lg:col-span-7">
              <div className="rounded-3xl border border-[#02024A]/10 bg-white p-7 sm:p-10 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89A3A]">
                  Direct Enquiry Form
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#02024A] sm:text-3xl">
                  Let&apos;s Discuss Your Business
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Fill out the form below to send your structured enquiry directly to our WhatsApp advisory desk.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={`mt-1.5 w-full rounded-xl border bg-[#F8F9FC] px-4 py-3 text-sm text-[#02024A] focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.fullName
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-[#02024A]/15 focus:border-[#C89A3A] focus:ring-[#C89A3A]/20'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-mobile"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                      >
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-mobile"
                        name="mobile"
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={`mt-1.5 w-full rounded-xl border bg-[#F8F9FC] px-4 py-3 text-sm text-[#02024A] focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.mobile
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-[#02024A]/15 focus:border-[#C89A3A] focus:ring-[#C89A3A]/20'
                        }`}
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-businessName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                      >
                        Business Name
                      </label>
                      <input
                        id="contact-businessName"
                        name="businessName"
                        type="text"
                        value={form.businessName}
                        onChange={handleChange}
                        placeholder="Your company or startup"
                        className="mt-1.5 w-full rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] px-4 py-3 text-sm text-[#02024A] focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                      >
                        Interested Service
                      </label>
                      <select
                        id="contact-service"
                        name="interestedService"
                        value={form.interestedService}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] px-4 py-3 text-sm text-[#02024A] focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/20"
                      >
                        {POPUP_SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, funding requirement, or query..."
                      className="mt-1.5 w-full rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] px-4 py-3 text-sm text-[#02024A] focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#02024A] via-[#151B54] to-[#02024A] px-7 py-4 text-sm font-bold text-[#E9D9B5] border border-[#C89A3A]/50 shadow-lg transition-all hover:shadow-xl cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-[#C89A3A]" />
                    <span>Continue on WhatsApp</span>
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>

          {/* Embedded Google Map */}
          <AnimatedSection className="mt-12">
            <div className="overflow-hidden rounded-3xl border border-[#02024A]/10 bg-white shadow-sm">
              <div className="flex flex-col gap-2 border-b border-[#02024A]/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-[#02024A]">
                    Visit Our Ahmedabad Office
                  </h3>
                  <p className="text-xs text-slate-600">
                    {COMPANY_INFO.fullAddress}
                  </p>
                </div>
                <a
                  href={COMPANY_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C89A3A] hover:underline"
                >
                  <span>Directions on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                title="NAGMBIZ Advisory Office Location Map"
                src={COMPANY_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
