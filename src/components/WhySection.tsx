import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { WHY_HELPINGVERSE } from '../data/siteData';

export function WhySection() {
  const [openIndex, setOpenIndex] = useState<string>('01');

  return (
    <section
      id="why"
      className="relative py-16 sm:py-20 md:py-28 lg:py-32 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 min-w-0 hv-reveal">
            <p className="text-sm font-medium text-[#FB923C] mb-3">
              Why HelpingVerse
            </p>
            <h2 className="font-display text-[clamp(1.85rem,6.8vw,3.1rem)] sm:text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              Crafted with intent, not templates.
            </h2>
            <p className="mt-5 max-w-md text-base leading-[1.7] text-[#9DA7B3]">
              Strong digital marketing isn&apos;t loud for the sake of being loud. It&apos;s
              thoughtful creative paired with modern production and disciplined execution.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-white/[0.1] hv-reveal">
            {WHY_HELPINGVERSE.map((item) => {
              const isOpen = openIndex === item.index;
              return (
                <div
                  key={item.index}
                  className="border-b border-white/[0.1] transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenIndex((prev) => (prev === item.index ? '' : item.index))
                    }
                    className="flex w-full items-start justify-between gap-4 sm:gap-6 py-6 sm:py-7 text-left group"
                  >
                    <div className="flex min-w-0 items-baseline gap-3.5 sm:gap-5 md:gap-7">
                      <span
                        className={`font-sans text-xs font-medium tabular-nums shrink-0 transition-colors ${
                          isOpen ? 'text-[#FF4FA3]' : 'text-[#6E7987] group-hover:text-white'
                        }`}
                      >
                        {item.index}.
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl sm:text-2xl md:text-[26px] font-semibold tracking-tight text-white transition-colors group-hover:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm md:text-[15px] text-[#9DA7B3]">
                          {item.lead}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#E11D84]/60 bg-[#E11D84]/15 text-[#FF4FA3]'
                          : 'border-white/15 text-white/70 group-hover:border-white/30 group-hover:text-white'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-9 md:pl-12 pr-4 pb-7">
                      <p className="max-w-xl text-sm md:text-base leading-[1.7] text-[#C8D0DA]">
                        {item.detail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
