import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, ShieldCheck, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import {
  POPUP_SERVICE_OPTIONS,
  openWhatsAppWithMessage,
} from '../data/company';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  businessName: '',
  interestedService: 'Grant & Subsidy Assistance',
  message: '',
};

/**
 * Validates Indian mobile numbers:
 * Accepts 10 digits starting with 6-9, optionally preceded by +91, 91, or 0.
 */
function isValidIndianMobile(raw) {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(cleaned);
}

export default function ContactPopup({
  isOpen,
  onClose,
  preselectedService,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (preselectedService && POPUP_SERVICE_OPTIONS.includes(preselectedService)) {
      setForm((prev) => ({ ...prev, interestedService: preselectedService }));
    }
  }, [preselectedService]);

  // Prevent background scrolling & handle Escape key while popup is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      firstInputRef.current?.focus();
    }, 120);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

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

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.mobile.trim()) {
      nextErrors.mobile = 'Please enter your mobile number.';
    } else if (!isValidIndianMobile(form.mobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number (e.g. 9876543210).';
    }
    if (!form.interestedService) {
      nextErrors.interestedService = 'Please select a service.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const formattedMessage = [
      'Hello NAGMBIZ Advisory,',
      'I would like to enquire about your services.',
      `Name: ${form.fullName.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `Business Name: ${form.businessName.trim() || 'Not specified'}`,
      `Interested Service: ${form.interestedService}`,
      `Message: ${form.message.trim() || 'Please share more details.'}`,
      'Please contact me regarding this enquiry.',
    ].join('\n');

    openWhatsAppWithMessage(formattedMessage);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="nagmbiz-popup-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
        >
          {/* Backdrop blur */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#02024A]/75 backdrop-blur-md"
          />

          {/* Modal container */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 20 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 16 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border border-[#C89A3A]/35 bg-white shadow-[0_30px_80px_rgba(2,2,74,0.45)]"
          >
            {/* Top Navy Header */}
            <div className="relative overflow-hidden bg-[#02024A] px-6 py-5 text-white">
              <div aria-hidden="true" className="absolute inset-0 bg-navy-grid opacity-55" />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] gold-shimmer-line"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <BrandLogo size="sm" theme="dark" />
                  <h2
                    id="nagmbiz-popup-title"
                    className="mt-3 font-display text-xl font-bold text-white sm:text-2xl"
                  >
                    Let&apos;s Discuss Your Business
                  </h2>
                  <p className="mt-1 text-sm text-[#E9D9B5]/90">
                    Share your details and our team will connect with you.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close enquiry popup"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:border-[#C89A3A] hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="popup-fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={firstInputRef}
                    id="popup-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`mt-1.5 w-full rounded-xl border bg-[#F8F9FC] px-3.5 py-2.5 text-sm text-[#02024A] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-[#02024A]/15 focus:border-[#C89A3A] focus:ring-[#C89A3A]/25'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="popup-mobile"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                  >
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="popup-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    required
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`mt-1.5 w-full rounded-xl border bg-[#F8F9FC] px-3.5 py-2.5 text-sm text-[#02024A] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.mobile
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-[#02024A]/15 focus:border-[#C89A3A] focus:ring-[#C89A3A]/25'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="popup-businessName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                  >
                    Business Name
                  </label>
                  <input
                    id="popup-businessName"
                    name="businessName"
                    type="text"
                    value={form.businessName}
                    onChange={handleChange}
                    placeholder="Company or venture name"
                    className="mt-1.5 w-full rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] px-3.5 py-2.5 text-sm text-[#02024A] placeholder:text-slate-400 focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="popup-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                  >
                    Interested Service <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="popup-service"
                    name="interestedService"
                    required
                    value={form.interestedService}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] px-3.5 py-2.5 text-sm text-[#02024A] focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/25"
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
                  htmlFor="popup-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#02024A]"
                >
                  Message
                </label>
                <textarea
                  id="popup-message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Briefly share your business goal or enquiry..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#02024A]/15 bg-[#F8F9FC] px-3.5 py-2.5 text-sm text-[#02024A] placeholder:text-slate-400 focus:border-[#C89A3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C89A3A]/25"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#02024A] via-[#151B54] to-[#02024A] px-5 py-3.5 text-sm font-bold text-[#E9D9B5] border border-[#C89A3A]/50 shadow-lg transition-all duration-300 hover:shadow-[0_12px_30px_rgba(2,2,74,0.3)] hover:border-[#C89A3A] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>Continue on WhatsApp</span>
                </button>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#C89A3A]" />
                    Direct WhatsApp enquiry &bull; No spam
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-medium text-slate-500 underline-offset-4 hover:text-[#02024A] hover:underline cursor-pointer"
                  >
                    Not now
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
