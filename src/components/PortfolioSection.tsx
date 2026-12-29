import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Film,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import {
  AI_CREATIVES_PROJECTS,
  AI_VIDEOS_PROJECTS,
  GRAPHIC_DESIGN_PROJECTS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
  ServiceId,
  UGC_ADS_PROJECTS,
} from '../data/siteData';
import { PortfolioArtwork } from './PortfolioArtwork';

interface PortfolioSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

const CATEGORY_LIST_MAP: Record<Exclude<PortfolioCategory, 'All'>, PortfolioProject[]> = {
  'AI Creatives': AI_CREATIVES_PROJECTS,
  'Graphic Design': GRAPHIC_DESIGN_PROJECTS,
  'AI Videos': AI_VIDEOS_PROJECTS,
  'UGC Ads': UGC_ADS_PROJECTS,
};

export function PortfolioSection({ onSelectService }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const activeItems =
    activeCategory === 'All' ? PORTFOLIO_PROJECTS : CATEGORY_LIST_MAP[activeCategory];

  const navList = activeItems;

  const currentIdx = selectedProject
    ? navList.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const goPrev = () => {
    if (currentIdx === -1 || navList.length <= 1) return;
    const prevIdx = (currentIdx - 1 + navList.length) % navList.length;
    setSelectedProject(navList[prevIdx]);
  };

  const goNext = () => {
    if (currentIdx === -1 || navList.length <= 1) return;
    const nextIdx = (currentIdx + 1) % navList.length;
    setSelectedProject(navList[nextIdx]);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  });

  const renderModalMedia = (project: PortfolioProject) => {
    if (project.mediaType === 'video' || project.videoUrl) {
      if (project.videoUrl) {
        return (
          <div className="relative flex w-full items-center justify-center bg-black">
            <video
              key={project.videoUrl}
              src={project.videoUrl}
              poster={project.posterUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[76vh] w-full object-contain"
            />
          </div>
        );
      }

      if (project.embedUrl) {
        return (
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={project.embedUrl}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        );
      }

      return (
        <div
          className="relative flex aspect-video w-full flex-col items-center justify-center p-6 sm:p-8 text-center bg-[#0A0E12]"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(225,29,132,0.22) 0%, transparent 55%), radial-gradient(circle at 75% 75%, rgba(249,115,22,0.16) 0%, transparent 55%), #0A0E12',
          }}
        >
          <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#FF4FA3]">
            <Film className="h-6 w-6" />
          </span>
          <p className="font-display text-lg sm:text-xl font-semibold text-white">
            Video coming soon
          </p>
          <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-[#9DA7B3]">
            Upload this clip to{' '}
            <code className="text-white/90 break-all">{project.expectedPath}</code> and
            assign <code className="text-white/90">videoUrl</code> in{' '}
            <code className="text-white/90">src/data/siteData.ts</code> to enable
            looping card preview and full playback here.
          </p>
        </div>
      );
    }

    if (project.imageUrl) {
      return (
        <div className="flex w-full items-center justify-center bg-[#090C10]">
          <img
            src={project.imageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="max-h-[78vh] w-full object-contain"
          />
        </div>
      );
    }

    return (
      <div
        className="relative flex aspect-[16/10] w-full flex-col items-center justify-center p-6 sm:p-8 text-center bg-[#0A0E12]"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(225,29,132,0.18) 0%, transparent 60%), #0A0E12',
        }}
      >
        <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#FB923C]">
          <ImageIcon className="h-6 w-6" />
        </span>
        <p className="font-display text-lg sm:text-xl font-semibold text-white">
          Preview coming soon
        </p>
        <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-[#9DA7B3]">
          Upload this visual to{' '}
          <code className="text-white/90 break-all">{project.expectedPath}</code> and
          assign <code className="text-white/90">imageUrl</code> in{' '}
          <code className="text-white/90">src/data/siteData.ts</code> to display it
          in full resolution here.
        </p>
      </div>
    );
  };

  return (
    <section
      id="work"
      className="relative py-20 sm:py-24 md:py-32 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Clean Agency Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 hv-reveal">
          <div className="min-w-0">
            <h2 className="font-display text-[clamp(2.15rem,7vw,3.5rem)] sm:text-[clamp(2.5rem,4.2vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
              Selected Work
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#9DA7B3] max-w-xl">
              Creative ideas, thoughtfully brought to life.
            </p>
          </div>
        </div>

        {/* Clean Category-Only Filter Bar (zero numbers, zero counts) */}
        <div
          role="tablist"
          aria-label="Explore portfolio categories"
          className="hv-no-scrollbar mb-10 sm:mb-12 flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-2.5 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 hv-reveal"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[44px] rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-[#0B0F12]'
                    : 'border border-white/[0.12] bg-white/[0.02] text-[#9DA7B3] hover:border-white/25 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {activeItems.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.1] bg-[#11161B] px-6 py-20 sm:py-24 text-center"
            style={{
              background:
                'radial-gradient(circle at 30% 20%, rgba(249,115,22,0.12) 0%, transparent 55%), radial-gradient(circle at 75% 80%, rgba(225,29,132,0.12) 0%, transparent 55%), #11161B',
            }}
          >
            <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] text-[#FB923C]">
              <Film className="h-6 w-6" />
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {activeCategory}
            </h3>
            <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#9DA7B3]">
              Selected creator-led video ads are being prepared for this showcase.
            </p>
            <button
              type="button"
              onClick={() => onSelectService('UGC Ads')}
              className="mt-7 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.1]"
            >
              Discuss a {activeCategory} brief
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        ) : (
          <div className="space-y-10 sm:space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
              {activeItems.map((project) => (
                <article
                  key={project.id}
                  className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11161B] transition-all duration-300 hover:border-white/[0.22]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block h-full w-full text-left focus-visible:outline-offset-[-3px]"
                    aria-label={
                      project.mediaType === 'video'
                        ? `Play ${project.title}`
                        : `Preview ${project.title}`
                    }
                  >
                    <PortfolioArtwork project={project} aspectClass="aspect-[4/5]" />
                  </button>
                </article>
              ))}
            </div>

            {activeCategory === 'All' && (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-7 text-sm text-[#9DA7B3]">
                <span className="text-xs font-medium text-[#6E7987]">
                  Explore by discipline
                </span>
                {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-white/85 transition-colors hover:text-[#FF4FA3] whitespace-nowrap"
                  >
                    <span>{category}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Clean Video Player & Image Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 sm:p-5 md:p-6 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.14] bg-[#11161B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close viewer"
              className="absolute right-3 top-3 sm:right-4 sm:top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B0F12]/85 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0B0F12]"
            >
              <X className="h-5 w-5" />
            </button>

            {renderModalMedia(selectedProject)}

            <div className="p-5 sm:p-6 md:p-7 space-y-5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#FF4FA3]">
                  {selectedProject.category}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
                >
                  {selectedProject.isPlaceholder
                    ? selectedProject.category
                    : selectedProject.title}
                </h3>
                {selectedProject.caption && (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9DA7B3]">
                    {selectedProject.caption}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex items-center gap-2">
                  {navList.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous item"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/[0.14] px-4 text-xs font-medium text-white transition-colors hover:bg-white/[0.08]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next item"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/[0.14] px-4 text-xs font-medium text-white transition-colors hover:bg-white/[0.08]"
                      >
                        Next
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const service = selectedProject.serviceId;
                    setSelectedProject(null);
                    onSelectService(service);
                  }}
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full hv-gradient-bg px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  Discuss a similar project
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
