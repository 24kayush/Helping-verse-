import { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Maximize2, Palette, Play } from 'lucide-react';
import { PortfolioProject } from '../data/siteData';

interface PortfolioArtworkProps {
  project: PortfolioProject;
  aspectClass?: string;
}

/**
 * Renders either:
 * 1. A muted, looping video preview (paused off-screen for performance),
 * 2. A high-resolution image preview, or
 * 3. A refined dark-studio frame ready for real media files—without noisy
 *    slot numbers, counts, or fabricated client work.
 */
export function PortfolioArtwork({
  project,
  aspectClass = 'aspect-[4/5]',
}: PortfolioArtworkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mediaFailed, setMediaFailed] = useState(false);

  const hasVideoFile =
    project.mediaType === 'video' && Boolean(project.videoUrl) && !mediaFailed;
  const hasImageFile =
    (project.mediaType === 'image' && Boolean(project.imageUrl) && !mediaFailed) ||
    (project.mediaType === 'video' &&
      !project.videoUrl &&
      Boolean(project.posterUrl) &&
      !mediaFailed);

  // Auto-play muted looping preview only while visible in viewport (respects reduced motion)
  useEffect(() => {
    if (!hasVideoFile) return;
    const videoEl = videoRef.current;
    const containerEl = containerRef.current;
    if (!videoEl || !containerEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      videoEl.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {
            // Browser autoplay fallback — poster/first frame remains visible
          });
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(containerEl);
    return () => observer.disconnect();
  }, [hasVideoFile]);

  const ambientGradient =
    project.category === 'AI Videos'
      ? 'radial-gradient(circle at 22% 18%, rgba(225,29,132,0.22) 0%, transparent 56%), radial-gradient(circle at 82% 82%, rgba(249,115,22,0.14) 0%, transparent 52%), linear-gradient(155deg, #13161C 0%, #0E1216 100%)'
      : project.category === 'UGC Ads'
        ? 'radial-gradient(circle at 78% 22%, rgba(249,115,22,0.22) 0%, transparent 55%), radial-gradient(circle at 20% 85%, rgba(225,29,132,0.14) 0%, transparent 55%), linear-gradient(160deg, #151417 0%, #0E1216 100%)'
        : project.category === 'Graphic Design'
          ? 'radial-gradient(circle at 75% 25%, rgba(249,115,22,0.18) 0%, transparent 52%), radial-gradient(circle at 20% 82%, rgba(225,29,132,0.18) 0%, transparent 55%), linear-gradient(145deg, #151319 0%, #0C1014 100%)'
          : 'radial-gradient(circle at 50% 25%, rgba(225,29,132,0.18) 0%, transparent 58%), radial-gradient(circle at 80% 90%, rgba(249,115,22,0.12) 0%, transparent 55%), linear-gradient(165deg, #13151B 0%, #0D1115 100%)';

  const displayTitle = project.isPlaceholder ? project.category : project.title;

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#0D1115] select-none ${aspectClass}`}
    >
      {hasVideoFile ? (
        <>
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.posterUrl}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setMediaFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/22 to-black/10" />
          <div className="pointer-events-none absolute right-4 top-4 sm:right-5 sm:top-5 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-0.5 h-4 w-4" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium text-white/75 mb-1">
                {project.category}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white line-clamp-2 leading-snug">
                {project.title}
              </h3>
            </div>
          </div>
        </>
      ) : hasImageFile ? (
        <>
          <img
            src={project.mediaType === 'video' ? project.posterUrl : project.imageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setMediaFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5" />
          <div className="pointer-events-none absolute right-4 top-4 sm:right-5 sm:top-5 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105">
            {project.mediaType === 'video' ? (
              <Play className="ml-0.5 h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p className="text-xs font-medium text-white/75 mb-1">
              {project.category}
            </p>
            <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white line-clamp-2 leading-snug">
              {project.title}
            </h3>
          </div>
        </>
      ) : (
        /* Refined agency studio canvas waiting for actual media — no fake projects, no counts */
        <div
          className="relative flex h-full w-full flex-col justify-between p-6 sm:p-7 md:p-8 transition-transform duration-700 ease-out"
          style={{ background: ambientGradient }}
        >
          {/* Subtle atmospheric sheen expanding on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(225,29,132,0.14) 0%, rgba(249,115,22,0.08) 42%, transparent 72%)',
            }}
          />

          {/* Quiet hairline framing on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-xl border border-white/[0.04] transition-colors duration-500 group-hover:border-white/[0.12]"
          />

          <div className="relative flex items-center justify-end">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-white/70 transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/[0.08] group-hover:text-white">
              {project.mediaType === 'video' ? (
                <Play className="ml-0.5 h-3.5 w-3.5" />
              ) : project.category === 'Graphic Design' ? (
                <Palette className="h-4 w-4" />
              ) : (
                <ImageIcon className="h-4 w-4" />
              )}
            </span>
          </div>

          <div className="relative mt-auto">
            <p className="text-xs font-medium text-white/55 mb-1.5">
              {project.mediaType === 'video' ? 'Video showcase' : 'Visual showcase'}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {displayTitle}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#9DA7B3] transition-colors duration-300 group-hover:text-white/85">
              Media pending upload
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
