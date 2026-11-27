import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { openWhatsAppWithMessage } from '../data/company';

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleClick = () => {
    openWhatsAppWithMessage(
      'Hello NAGMBIZ Advisory, I would like to know more about your services.'
    );
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-7 sm:right-7">
      {/* Tooltip */}
      <motion.span
        initial={false}
        animate={{
          opacity: hovered ? 1 : 0,
          x: hovered ? 0 : 8,
        }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none hidden sm:inline-block rounded-lg border border-[#C89A3A]/40 bg-[#02024A] px-3.5 py-2 text-xs font-semibold text-[#E9D9B5] shadow-lg"
      >
        Chat with NAGMBIZ
      </motion.span>

      <motion.button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Chat with NAGMBIZ on WhatsApp"
        title="Chat with NAGMBIZ"
        whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_0_4px_rgba(2,2,74,0.22),0_12px_30px_rgba(200,154,58,0.35)] ring-2 ring-[#C89A3A]/60 transition-shadow duration-300 hover:shadow-[0_0_0_6px_rgba(200,154,58,0.28),0_16px_38px_rgba(37,211,102,0.45)] cursor-pointer"
      >
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"
            style={{ animationDuration: '3s' }}
          />
        )}
        <MessageCircle className="relative h-7 w-7 fill-white/15 stroke-[2.2]" />
      </motion.button>
    </div>
  );
}
