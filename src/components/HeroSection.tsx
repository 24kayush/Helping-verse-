import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { BRAND, buildMailtoUrl, MARQUEE_ITEMS } from '../data/siteData';
import { HeroVisualComposition } from './HeroVisualComposition';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

const HERO_MAILTO = buildMailtoUrl(
  'Project Enquiry — HelpingVerse',
  "Hi HelpingVerse,\n\nI'm interested in working together on a creative or digital marketing project.\n\nProject summary:\n"
);

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-20 sm:pt-[84px] md:pt-[92px] lg:pt-[96px]"
    >
      {/* Subtle atmospheric background orbs (magenta + orange, deeply restrained) */}
      <div
        aria-hidden="true"
        className="hv-orb-a pointer-events-none absolute -top-28 left-[-14%] sm:left-[-8%] h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] rounded-full opacity-[0.18] blur-[100px] sm:blur-[110px]"
        style={{ background: 'radial-gradient(circle, #E11D84 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="hv-orb-b pointer-events-none absolute top-20 right-[-14%] sm:right-[-6%] h-[280px] w-[280px] sm:h-[380px] sm:w-[380px] rounded-full opacity-[0.14] blur-[100px] sm:blur-[110px]"
        style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8 pt-2 pb-12 sm:pb-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 sm:gap-10 lg:gap-10">
          {/* Left editorial statement */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
            <div className="hv-hero-reveal mb-4 sm:mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm font-medium text-[#9DA7B3]">
              <span>{BRAND.name}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/85 transition-colors hover:text-[#FF4FA3]"
              >
                {BRAND.handle}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>

            <h1 className="hv-hero-reveal font-display text-[clamp(2.25rem,9vw,4.5rem)] sm:text-[clamp(2.85rem,5.2vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
              Creative Minds.{' '}
              <span className="hv-gradient-text">Digital Impact.</span>
            </h1>

            <p className="hv-hero-reveal mt-4 sm:mt-5 max-w-xl text-[15px] sm:text-base md:text-lg leading-[1.65] tracking-[0.005em] text-[#9DA7B3]">
              {BRAND.heroSupporting}
            </p>

            <div className="hv-hero-reveal mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('#work')}
                className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full hv-gradient-bg px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
              <a
                href={HERO_MAILTO}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.07]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FF4FA3]" />
                Let&apos;s Talk
              </a>
            </div>
          </div>

          {/* Right animated creative composition */}
          <div className="lg:col-span-6 min-w-0 hv-hero-visual flex items-center">
            <HeroVisualComposition />
          </div>
        </div>
      </div>

      {/* Full-width quiet capabilities marquee strip */}
      <div
        aria-label="Core agency disciplines"
        className="hv-marquee relative overflow-hidden border-y border-white/[0.07] bg-[#0D1216] py-3.5 sm:py-4"
      >
        <div className="hv-marquee-track items-center gap-8 sm:gap-10 pr-8 sm:pr-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 sm:gap-10 whitespace-nowrap font-display text-sm md:text-base font-medium tracking-wide text-[#9DA7B3]"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-gradient-to-r from-[#E11D84] to-[#F97316]"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
