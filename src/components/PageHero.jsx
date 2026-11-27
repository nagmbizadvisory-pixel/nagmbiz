import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';

export default function PageHero({
  badge = 'NAGMBIZ ADVISORY',
  title,
  highlight,
  subtitle,
  breadcrumb,
  primaryCtaLabel = 'Schedule Consultation',
  onPrimaryCta,
  secondaryCtaLabel = 'Contact Us',
  secondaryCtaTo = '/contact',
  asideContent = null,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#02024A] pt-28 pb-16 sm:pt-36 sm:pb-24 text-white">
      {/* Geometric grid & glowing radial accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-grid opacity-70" />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.3, 0.45, 0.3],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(200,154,58,0.22)_0%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-10%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(21,27,84,0.95)_0%,transparent_70%)]"
      />

      {/* Subtle diagonal gold line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] gold-shimmer-line opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`grid gap-10 lg:items-center ${asideContent ? 'lg:grid-cols-12' : 'lg:grid-cols-1'}`}>
          <div className={asideContent ? 'lg:col-span-7' : 'max-w-3xl'}>
            {/* Breadcrumb */}
            {breadcrumb && (
              <motion.nav
                aria-label="Breadcrumb"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-300"
              >
                <Link to="/" className="transition-colors hover:text-[#E9D9B5]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#C89A3A]" />
                <span className="text-[#E9D9B5]">{breadcrumb}</span>
              </motion.nav>
            )}

            {/* Badge */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C89A3A]/35 bg-[#151B54]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E9D9B5]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C89A3A]" />
              <span>{badge}</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
            >
              {title}{' '}
              {highlight && <span className="text-gold-gradient">{highlight}</span>}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              {onPrimaryCta && (
                <button
                  type="button"
                  onClick={onPrimaryCta}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#C89A3A] to-[#D9B05B] px-6 py-3.5 text-sm font-bold text-[#02024A] shadow-[0_10px_28px_rgba(200,154,58,0.28)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_14px_34px_rgba(200,154,58,0.42)] cursor-pointer"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              )}

              <Link
                to={secondaryCtaTo}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E9D9B5]/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#C89A3A] hover:bg-white/10"
              >
                <span>{secondaryCtaLabel}</span>
              </Link>
            </motion.div>
          </div>

          {asideContent && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              {asideContent}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
