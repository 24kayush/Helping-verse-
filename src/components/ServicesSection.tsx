import { ArrowUpRight } from 'lucide-react';
import { ServiceId, ServiceItem, SERVICES } from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

function ServiceLineArt({ type }: { type: ServiceItem['visualType'] }) {
  const strokeClass =
    'stroke-white/25 transition-colors duration-300 group-hover:stroke-[#FF4FA3]/80';
  const warmClass =
    'stroke-white/15 transition-colors duration-300 group-hover:stroke-[#FB923C]/80';

  if (type === 'grid') {
    return (
      <svg viewBox="0 0 96 64" className="h-14 w-20 shrink-0" aria-hidden="true" fill="none">
        <rect x="4" y="4" width="26" height="26" rx="4" className={strokeClass} strokeWidth="1.25" />
        <rect x="35" y="4" width="26" height="26" rx="4" className={warmClass} strokeWidth="1.25" />
        <rect x="66" y="4" width="26" height="56" rx="4" className={strokeClass} strokeWidth="1.25" />
        <rect x="4" y="34" width="57" height="26" rx="4" className={warmClass} strokeWidth="1.25" />
      </svg>
    );
  }
  if (type === 'timeline') {
    return (
      <svg viewBox="0 0 96 64" className="h-14 w-20 shrink-0" aria-hidden="true" fill="none">
        <rect x="4" y="10" width="44" height="10" rx="3" className={strokeClass} strokeWidth="1.25" />
        <rect x="52" y="10" width="40" height="10" rx="3" className={warmClass} strokeWidth="1.25" />
        <rect x="18" y="27" width="60" height="10" rx="3" className={strokeClass} strokeWidth="1.25" />
        <rect x="4" y="44" width="32" height="10" rx="3" className={warmClass} strokeWidth="1.25" />
        <rect x="40" y="44" width="52" height="10" rx="3" className={strokeClass} strokeWidth="1.25" />
        <line x1="46" y1="2" x2="46" y2="62" className="stroke-[#E11D84]/55" strokeWidth="1.25" />
      </svg>
    );
  }
  if (type === 'frames') {
    return (
      <svg viewBox="0 0 80 64" className="h-12 w-16 shrink-0" aria-hidden="true" fill="none">
        <rect x="4" y="10" width="28" height="44" rx="4" className={warmClass} strokeWidth="1.25" />
        <rect x="24" y="4" width="32" height="56" rx="4" className={strokeClass} strokeWidth="1.25" />
        <rect x="48" y="14" width="28" height="36" rx="4" className={warmClass} strokeWidth="1.25" />
      </svg>
    );
  }
  if (type === 'aperture') {
    return (
      <svg viewBox="0 0 72 64" className="h-12 w-14 shrink-0" aria-hidden="true" fill="none">
        <circle cx="36" cy="32" r="24" className={warmClass} strokeWidth="1.25" />
        <circle cx="36" cy="32" r="14" className={strokeClass} strokeWidth="1.25" />
        <path d="M36 4V12M36 52V60M8 32H16M56 32H64" className={strokeClass} strokeWidth="1.25" />
      </svg>
    );
  }
  if (type === 'layout') {
    return (
      <svg viewBox="0 0 80 64" className="h-12 w-16 shrink-0" aria-hidden="true" fill="none">
        <rect x="4" y="6" width="72" height="52" rx="5" className={strokeClass} strokeWidth="1.25" />
        <line x1="4" y1="18" x2="76" y2="18" className={warmClass} strokeWidth="1.25" />
        <rect x="12" y="26" width="34" height="24" rx="3" className={strokeClass} strokeWidth="1.25" />
        <rect x="52" y="26" width="16" height="10" rx="2" className={warmClass} strokeWidth="1.25" />
        <rect x="52" y="40" width="16" height="10" rx="2" className={warmClass} strokeWidth="1.25" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 72 64" className="h-12 w-14 shrink-0" aria-hidden="true" fill="none">
      <rect x="10" y="4" width="40" height="52" rx="3" className={strokeClass} strokeWidth="1.25" />
      <rect x="22" y="10" width="40" height="50" rx="3" className={warmClass} strokeWidth="1.25" />
      <line x1="18" y1="22" x2="40" y2="22" className={strokeClass} strokeWidth="1.25" />
      <line x1="18" y1="30" x2="34" y2="30" className={warmClass} strokeWidth="1.25" />
    </svg>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative py-16 sm:py-20 md:py-28 lg:py-32 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14 md:mb-16 hv-reveal">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#FF4FA3] mb-3">
              What We Do
            </p>
            <h2 className="font-display text-[clamp(1.85rem,6.8vw,3.1rem)] sm:text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white max-w-2xl">
              Creative services shaped for digital growth.
            </h2>
          </div>
          <p className="max-w-sm text-sm md:text-base leading-relaxed text-[#9DA7B3]">
            Six integrated capabilities built to take brands from raw concept to polished
            execution across content, campaigns, and the web.
          </p>
        </div>

        {/* Asymmetric editorial grid: 2 marquee featured cards + 4 crisp supporting cards */}
        <div className="hv-stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 md:gap-6">
          {SERVICES.map((service, idx) => {
            const colSpan =
              idx === 0 || idx === 1
                ? 'lg:col-span-6'
                : 'lg:col-span-3';
            const isFeatured = Boolean(service.featured);

            return (
              <article
                key={service.id}
                className={`hv-stagger-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11161B] transition-all duration-300 hover:border-white/[0.18] hover:bg-[#141A21] ${
                  isFeatured ? 'p-7 md:p-9 min-h-[300px]' : 'p-6 md:p-7 min-h-[290px]'
                } ${colSpan}`}
              >
                {/* Subtle hover corner radiance */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-35"
                  style={{
                    background:
                      idx % 2 === 0
                        ? 'radial-gradient(circle, #E11D84 0%, transparent 70%)'
                        : 'radial-gradient(circle, #F97316 0%, transparent 70%)',
                  }}
                />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-sans text-xs font-medium text-[#9DA7B3] tabular-nums">
                      {service.index}.
                    </span>
                    <ServiceLineArt type={service.visualType} />
                  </div>

                  <h3
                    className={`mt-6 font-display font-semibold tracking-tight text-white ${
                      isFeatured ? 'text-2xl md:text-[28px] leading-tight' : 'text-xl leading-snug'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm md:text-[15px] leading-[1.65] text-[#9DA7B3]">
                    {service.summary}
                  </p>
                </div>

                <div className="relative mt-8 pt-5 border-t border-white/[0.07] space-y-4">
                  <p className="text-xs leading-relaxed text-[#6E7987]">
                    {service.deliverables.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#FF4FA3] focus-visible:outline-offset-4"
                  >
                    <span>Discuss {service.title.split(' ')[0]}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
