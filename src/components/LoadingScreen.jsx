import { motion, useReducedMotion } from 'framer-motion';
import BrandLogo from './BrandLogo';

export default function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#02024A] text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-navy-grid opacity-50" />
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative flex flex-col items-center gap-5"
      >
        <BrandLogo size="xl" theme="dark" />
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C89A3A] to-transparent"
          />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E9D9B5]/80">
          Your Business. Our Expertise.
        </p>
      </motion.div>
    </motion.div>
  );
}
