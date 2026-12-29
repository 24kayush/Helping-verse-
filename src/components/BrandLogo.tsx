import { useState } from 'react';
import { BRAND } from '../data/siteData';

interface BrandLogoProps {
  /** Image height class applied when rendering the PNG/SVG logo asset. */
  heightClass?: string;
  /** Optional override max-width class so narrow mobile headers never clip. */
  maxWidthClass?: string;
  /** Wordmark typography fallback class when logo asset is missing. */
  fallbackClass?: string;
}

/**
 * Renders the authentic HelpingVerse Studio transparent PNG/SVG logo asset.
 * Automatically falls back to the clean HELPINGVERSE text wordmark if the
 * asset path is removed or fails to load.
 */
export function BrandLogo({
  heightClass = 'h-7 sm:h-8 md:h-9',
  maxWidthClass = 'max-w-[168px] sm:max-w-[205px] md:max-w-[230px]',
  fallbackClass = 'text-base sm:text-lg md:text-xl',
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (BRAND.logoPath && !failed) {
    return (
      <img
        src={BRAND.logoPath}
        alt="HelpingVerse Studio"
        onError={() => setFailed(true)}
        className={`${heightClass} ${maxWidthClass} w-auto object-contain object-left select-none`}
        decoding="async"
      />
    );
  }

  return (
    <span
      className={`font-display ${fallbackClass} font-bold tracking-[0.06em] text-white whitespace-nowrap shrink-0`}
    >
      {BRAND.wordmark}
    </span>
  );
}
