import { useState } from 'react';
import { COMPANY_INFO } from '../data/company';

export default function BrandLogo({
  size = 'md',
  theme = 'dark',
  showWordmarkFallback = true,
  className = '',
}) {
  const [imgError, setImgError] = useState(false);

  const heightClasses = {
    sm: 'h-9',
    md: 'h-12 sm:h-14',
    lg: 'h-16',
    xl: 'h-24 sm:h-28',
  };

  if (!imgError) {
    return (
      <div
        className={`inline-flex items-center gap-3 select-none overflow-hidden rounded-lg bg-white p-1.5 shadow-sm ${className}`}
      >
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
