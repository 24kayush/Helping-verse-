import { ABOUT_PILLARS, BRAND } from '../data/siteData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 md:py-28 lg:py-32 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 min-w-0 hv-reveal">
            <p className="text-sm font-medium text-[#FF4FA3] mb-3 sm:mb-4">
              About {BRAND.name}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,6.8vw,3.1rem)] sm:text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              A creative digital studio built for modern attention.
            </h2>
          </div>

          <div className="lg:col-span-7 min-w-0 hv-reveal space-y-5 text-[15px] sm:text-base md:text-lg leading-[1.7] text-[#9DA7B3] max-w-[65ch]">
            <p>
              {BRAND.name} is a creative digital marketing agency helping brands shape
              sharp identities, produce engaging content, and build memorable digital
              experiences. We combine bold visual direction with clear strategic
              thinking so every post, video, campaign, and website serves a real purpose.
            </p>
            <p>
              Rather than chasing trends blindly, we focus on the craft that lasts:
              distinctive creative ideas, clean storytelling, modern production workflows,
              and cohesive execution across the platforms where your audience actually
              spends time.
            </p>
          </div>
        </div>

        {/* Clean hairline-divided studio focus pillars */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08]">
          {ABOUT_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="hv-reveal group pt-8 pb-4 sm:pr-8 border-b lg:border-b-0 border-white/[0.08] transition-colors"
            >
              <span className="font-sans text-xs font-medium text-[#FB923C] tabular-nums">
                {pillar.index}.
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#9DA7B3]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
