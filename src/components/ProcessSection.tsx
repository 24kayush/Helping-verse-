import { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteData';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      className="relative py-16 sm:py-20 md:py-28 lg:py-32 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14 hv-reveal">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#FF4FA3] mb-3">
              Our Process
            </p>
            <h2 className="font-display text-[clamp(1.85rem,6.8vw,3.1rem)] sm:text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white max-w-xl">
              Four clear stages from idea to launch.
            </h2>
          </div>
          <p className="max-w-sm text-sm md:text-base leading-relaxed text-[#9DA7B3]">
            Select any phase to inspect how we take projects from initial clarity to
            platform-ready delivery.
          </p>
        </div>

        {/* Scroll-animated progress track across desktop */}
        <div className="relative mb-8 hidden lg:block h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
          <div className="hv-process-line h-full w-full origin-left hv-gradient-bg" />
        </div>

        {/* 4 interactive steps */}
        <div
          role="tablist"
          aria-label="Agency workflow steps"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 hv-stagger-grid"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`hv-stagger-card flex flex-col justify-between rounded-2xl border p-6 md:p-7 text-left transition-all duration-250 ${
                  isActive
                    ? 'border-[#E11D84]/55 bg-[#151B22]'
                    : 'border-white/[0.08] bg-[#11161B] hover:border-white/[0.2] hover:bg-[#141A20]'
                }`}
              >
                <div>
                  <span
                    className={`font-sans text-xs font-medium tabular-nums ${
                      isActive ? 'text-[#FF4FA3]' : 'text-[#6E7987]'
                    }`}
                  >
                    {step.index}.
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9DA7B3]">
                    {step.short}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.07] text-xs font-medium text-white/75">
                  {isActive ? 'Viewing details' : 'Inspect stage'}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected phase detail panel */}
        <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#11161B] p-6 md:p-9">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2.5">
              <div className="text-xs font-medium text-[#FB923C] tabular-nums">
                Phase {activeStep.index} · {activeStep.title}
              </div>
              <p className="text-base md:text-lg leading-[1.68] text-[#E6ECF2]">
                {activeStep.description}
              </p>
            </div>
            <div className="md:col-span-4 md:border-l md:border-white/[0.08] md:pl-8">
              <p className="text-xs font-medium text-[#6E7987]">Stage Output</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-white">
                {activeStep.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
