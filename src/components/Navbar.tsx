import { useEffect, useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { BRAND, buildMailtoUrl, NAV_ITEMS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

const HEADER_MAILTO = buildMailtoUrl(
  'Project Enquiry — HelpingVerse',
  "Hi HelpingVerse,\n\nI'm interested in your creative and digital marketing services.\n"
);

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#0B0F12]/92 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-[72px] max-w-7xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 md:px-8">
          {/* Zone 1: Authentic HelpingVerse logo (PNG/SVG ready with wordmark fallback) */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="inline-flex items-center min-h-[44px] shrink-0 transition-opacity hover:opacity-85"
            aria-label="HelpingVerse Home"
          >
            <BrandLogo />
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium text-[#9DA7B3]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] hv-gradient-bg origin-left transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (plus mobile menu toggle on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={HEADER_MAILTO}
              className="hidden md:inline-flex min-h-[42px] items-center justify-center rounded-full hv-gradient-bg px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.08]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-viewport mobile navigation overlay optimized for 360px–430px widths */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 md:hidden bg-[#0B0F12] overflow-y-auto transition-all duration-300 ease-out ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-25 blur-[90px]"
          style={{ background: 'radial-gradient(circle, #E11D84 0%, transparent 70%)' }}
        />
        <div className="flex min-h-full flex-col justify-between px-5 pt-24 pb-8">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  style={{ transitionDelay: mobileOpen ? `${idx * 40}ms` : '0ms' }}
                  className={`flex min-h-[56px] items-baseline justify-between border-b border-white/[0.08] py-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight transition-all duration-300 ${
                    mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  } ${isActive ? 'text-white' : 'text-[#9DA7B3] hover:text-white'}`}
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs font-medium text-[#6E7987] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mt-8 space-y-5">
            <a
              href={HEADER_MAILTO}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full hv-gradient-bg px-5 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>Let&apos;s Talk</span>
            </a>

            <div className="flex flex-col gap-2.5 text-xs text-[#9DA7B3]">
              <a
                href={BRAND.mailtoUrl}
                className="text-white/90 break-all hover:text-[#FF4FA3] transition-colors"
              >
                {BRAND.email}
              </a>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>{BRAND.tagline}</span>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-[#E11D84]"
                >
                  {BRAND.handle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
