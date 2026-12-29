import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';
import { GmailBrandIcon, InstagramBrandIcon } from './BrandIcons';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#090D10]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 py-12 sm:py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9 sm:gap-10 items-start">
          {/* Brand block using authentic transparent-white HelpingVerse Studio logo */}
          <div className="md:col-span-5 min-w-0 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleLink(e, '#home')}
              aria-label="HelpingVerse Home"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <BrandLogo
                heightClass="h-8 sm:h-9 md:h-10"
                maxWidthClass="max-w-[220px] sm:max-w-[260px]"
                fallbackClass="text-xl"
              />
            </a>
            <p className="text-sm text-[#9DA7B3] max-w-xs">
              {BRAND.tagline}
            </p>
          </div>

          {/* Navigation mirror */}
          <div className="md:col-span-3 min-w-0">
            <p className="text-xs font-medium text-[#6E7987] mb-3.5 sm:mb-4">Navigation</p>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="inline-flex min-h-[36px] items-center text-[#9DA7B3] transition-colors hover:text-white whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Direct Email, Instagram, and Back to top */}
          <div className="md:col-span-4 min-w-0 flex flex-col items-start md:items-end justify-between gap-5">
            <div className="space-y-3 md:text-right">
              <div>
                <p className="text-xs font-medium text-[#6E7987] mb-1.5">Email</p>
                <a
                  href={BRAND.mailtoUrl}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white break-all transition-colors hover:text-[#FF4FA3]"
                >
                  <GmailBrandIcon className="h-[18px] w-[18px]" />
                  <span>{BRAND.email}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-[#6E7987] mb-1.5">Instagram</p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#FF4FA3]"
                >
                  <InstagramBrandIcon className="h-[18px] w-[18px]" />
                  <span>{BRAND.handle}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('#home')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/[0.12] px-4 py-2 text-xs font-medium text-[#C8D0DA] transition-colors hover:border-white/25 hover:text-white"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 shrink-0" />
            </button>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-white/[0.07] pt-6 text-xs text-[#6E7987]">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Creative Minds. Digital Impact.</p>
        </div>
      </div>
    </footer>
  );
}
