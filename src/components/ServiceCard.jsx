import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Banknote,
  Code2,
  Compass,
  Database,
  FileSpreadsheet,
  Globe,
  Landmark,
  Megaphone,
  Palette,
  Plane,
  ShieldCheck,
  Target,
  Users,
  Workflow,
} from 'lucide-react';

const ICON_MAP = {
  Landmark,
  Banknote,
  FileSpreadsheet,
  ShieldCheck,
  Compass,
  Globe,
  Code2,
  Database,
  Workflow,
  Megaphone,
  Palette,
  Target,
  Users,
  Plane,
};

export default function ServiceCard({ service, onEnquire, variant = 'light' }) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = ICON_MAP[service.iconName] || Compass;
  const isDark = variant === 'dark';

  return (
    <motion.article
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -6,
              transition: { duration: 0.25, ease: 'easeOut' },
            }
      }
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 transition-shadow duration-300 ${
        isDark
          ? 'glass-navy text-white hover:border-[#C89A3A]/50 hover:shadow-[0_20px_45px_rgba(2,2,74,0.5)]'
          : 'bg-white border border-[#02024A]/10 text-[#02024A] shadow-[0_8px_30px_rgba(2,2,74,0.05)] hover:border-[#C89A3A]/60 hover:shadow-[0_22px_50px_rgba(2,2,74,0.12)]'
      }`}
    >
      {/* Animated gold top border */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#C89A3A] via-[#E9D9B5] to-[#C89A3A] transition-transform duration-500 group-hover:scale-x-100"
      />

      <div>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300 ${
              isDark
                ? 'border-[#C89A3A]/35 bg-[#C89A3A]/15 text-[#E9D9B5] group-hover:bg-[#C89A3A] group-hover:text-[#02024A]'
                : 'border-[#C89A3A]/30 bg-[#02024A] text-[#E9D9B5] group-hover:bg-[#C89A3A] group-hover:text-[#02024A]'
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
              isDark
                ? 'bg-white/10 text-[#E9D9B5]'
                : 'bg-[#F8F9FC] text-[#151B54] border border-[#02024A]/10'
            }`}
          >
            {service.category}
          </span>
        </div>

        <h3
          className={`font-display text-xl font-bold leading-snug ${
            isDark ? 'text-white' : 'text-[#02024A]'
          }`}
        >
          {service.title}
        </h3>

        <p
          className={`mt-3 text-sm leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {service.shortDescription}
        </p>

        {service.highlights && (
          <ul className="mt-4 space-y-1.5 border-t border-current/10 pt-4">
            {service.highlights.map((item) => (
              <li
                key={item}
                className={`flex items-center gap-2 text-xs ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89A3A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-current/10 pt-4">
        <Link
          to={service.route}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
            isDark
              ? 'text-[#E9D9B5] hover:text-white'
              : 'text-[#02024A] hover:text-[#C89A3A]'
          }`}
        >
          <span>Learn More</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        {onEnquire && (
          <button
            type="button"
            onClick={() => onEnquire(service.popupService)}
            className="rounded-lg bg-[#C89A3A]/15 px-3 py-1.5 text-xs font-semibold text-[#C89A3A] transition-colors hover:bg-[#C89A3A] hover:text-[#02024A] cursor-pointer"
          >
            Enquire Now
          </button>
        )}
      </div>
    </motion.article>
  );
}
