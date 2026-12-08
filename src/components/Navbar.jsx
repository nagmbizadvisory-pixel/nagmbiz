import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO } from '../data/company';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Grants', to: '/grants' },
  { label: 'Loans', to: '/loans' },
  { label: 'Technology', to: '/technology' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ onOpenConsultation }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [mobileOpen]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 border-b border-[#151B54]/10 bg-white py-2.5 shadow-[0_2px_12px_rgba(21,27,84,0.06)] transition-all duration-300"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            aria-label="NAGMBIZ Advisory Home"
            className="relative z-10 flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
          >
            <BrandLogo size="md" theme="light" />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                    isActive
                      ? 'text-[#151B54] font-semibold'
                      : 'text-[#151B54] hover:text-[#D4A017]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-gold-indicator"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#D4A017]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#D4A017] px-4 py-2.5 text-sm font-bold text-[#151B54] shadow-[0_6px_20px_rgba(212,160,23,0.22)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#C49312] hover:shadow-[0_10px_28px_rgba(212,160,23,0.32)] cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#151B54]/15 bg-white text-[#151B54] transition-colors hover:border-[#D4A017] hover:text-[#D4A017] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-white p-6 lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#151B54]/10 pb-5">
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  <BrandLogo size="md" theme="light" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#151B54]/15 bg-white text-[#151B54] hover:border-[#D4A017] hover:text-[#D4A017]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col gap-1.5">
                {NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.3 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                          isActive
                            ? 'border border-[#D4A017]/50 bg-[#151B54]/5 text-[#151B54]'
                            : 'text-[#151B54] hover:bg-[#D4A017]/5 hover:text-[#D4A017]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D4A017]" />
                    </NavLink>
                  </motion.div>
                ))}

                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#151B54]/10 pt-4">
                  <Link
                    to="/digital-marketing"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[#151B54]/10 bg-white px-3 py-2.5 text-xs font-medium text-[#151B54] hover:border-[#D4A017]/60"
                  >
                    Branding & Marketing
                  </Link>
                  <Link
                    to="/visa-assistance"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[#151B54]/10 bg-white px-3 py-2.5 text-xs font-medium text-[#151B54] hover:border-[#D4A017]/60"
                  >
                    Visa Documentation
                  </Link>
                </div>
              </nav>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#151B54]/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4A017] px-5 py-3.5 text-sm font-bold text-[#151B54]"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#151B54]/15 bg-white px-5 py-3 text-sm font-medium text-[#151B54]"
              >
                <Phone className="h-4 w-4 text-[#D4A017]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
