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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#02024A]/92 backdrop-blur-md border-b border-[#C89A3A]/25 shadow-[0_12px_36px_rgba(2,2,74,0.38)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: NAGMBIZ Logo */}
          <Link
            to="/"
            aria-label="NAGMBIZ Advisory Home"
            className="relative z-10 flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89A3A]"
          >
            <BrandLogo size="md" theme="dark" />
          </Link>

          {/* Center: Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                    isActive
                      ? 'text-[#E9D9B5]'
                      : 'text-slate-200/90 hover:text-white'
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
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#C89A3A] via-[#E9D9B5] to-[#C89A3A]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Get Consultation + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-4 py-2.5 text-sm font-bold text-[#02024A] shadow-[0_6px_20px_rgba(200,154,58,0.28)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_10px_28px_rgba(200,154,58,0.45)] cursor-pointer"
            >
              <span>Get Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:border-[#C89A3A]/60 hover:bg-white/15 cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#02024A]/96 backdrop-blur-xl flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  <BrandLogo size="md" theme="dark" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white hover:border-[#C89A3A]"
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
                            ? 'bg-[#151B54] text-[#E9D9B5] border border-[#C89A3A]/40'
                            : 'text-slate-200 hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C89A3A]" />
                    </NavLink>
                  </motion.div>
                ))}

                {/* Extra quick page links inside mobile menu */}
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">
                  <Link
                    to="/digital-marketing"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-medium text-slate-200 hover:border-[#C89A3A]/40"
                  >
                    Branding & Marketing
                  </Link>
                  <Link
                    to="/visa-assistance"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-medium text-slate-200 hover:border-[#C89A3A]/40"
                  >
                    Visa Documentation
                  </Link>
                </div>
              </nav>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-5 py-3.5 text-sm font-bold text-[#02024A]"
              >
                <span>Get Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200"
              >
                <Phone className="h-4 w-4 text-[#C89A3A]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
