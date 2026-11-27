import { useState } from 'react';
import { COMPANY_INFO } from '../data/company';

/**
 * Renders the official NAGMBIZ Advisory logo from public/nagmbiz-logo.png
 * while preserving original aspect ratio and providing a clean typographic
 * fallback if the logo file has not yet been placed in /public.
 */
export default function BrandLogo({
  size = 'md',
  theme = 'dark',
  showWordmarkFallback = true,
  className = '',
}) {
  const [imgError, setImgError] = useState(false);

  const heightClasses = {
    sm: 'h-9',
    md: 'h-11',
    lg: 'h-14',
    xl: 'h-20 sm:h-24',
  };

  if (!imgError) {
    return (
      <div className={`inline-flex items-center gap-3 select-none ${className}`}>
        <img
          src={COMPANY_INFO.logoPath}
          alt="NAGMBIZ Advisory Logo"
          onError={() => setImgError(true)}
          className={`${heightClasses[size] || heightClasses.md} w-auto max-w-full object-contain`}
        />
      </div>
    );
  }

  if (!showWordmarkFallback) {
    return null;
  }

  const isLightSurface = theme === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`flex flex-col leading-none ${
          isLightSurface ? 'text-[#02024A]' : 'text-white'
        }`}
      >
        <span className="font-display text-lg sm:text-xl font-bold tracking-[0.14em]">
          NAGMBIZ
        </span>
        <span className="mt-1 text-[10px] font-semibold tracking-[0.34em] text-[#C89A3A]">
          ADVISORY
        </span>
      </div>
    </div>
  );
}
