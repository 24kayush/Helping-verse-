import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Film, Layers, Play } from 'lucide-react';

const REEL_SLIDES = [
  {
    index: '01',
    discipline: 'Motion & Video',
    title: 'Built to hold the first three seconds.',
    caption: 'Vertical reels · Launch films · Sound-led edits',
    gradient:
      'radial-gradient(circle at 22% 18%, rgba(225,29,132,0.58) 0%, rgba(225,29,132,0.12) 42%, transparent 72%), radial-gradient(circle at 82% 78%, rgba(249,115,22,0.45) 0%, transparent 56%), linear-gradient(155deg, #171219 0%, #0F1318 65%, #161014 100%)',
  },
  {
    index: '02',
    discipline: 'Brand Systems',
    title: 'Cohesive visuals across every touchpoint.',
    caption: 'Social grids · Carousels · Art direction',
    gradient:
      'radial-gradient(circle at 75% 24%, rgba(249,115,22,0.5) 0%, rgba(249,115,22,0.1) 44%, transparent 70%), radial-gradient(circle at 18% 82%, rgba(225,29,132,0.52) 0%, transparent 58%), linear-gradient(155deg, #171312 0%, #10151B 60%, #170F16 100%)',
  },
  {
    index: '03',
    discipline: 'AI & Web Craft',
    title: 'Modern production meets human taste.',
    caption: 'Concept frames · Editorial UI · Interactive flow',
    gradient:
      'radial-gradient(circle at 48% 12%, rgba(225,29,132,0.52) 0%, transparent 58%), radial-gradient(circle at 70% 85%, rgba(249,115,22,0.4) 0%, transparent 54%), linear-gradient(155deg, #12121A 0%, #0E1419 60%, #1A1216 100%)',
  },
];

const EQ_HEIGHTS = [0.42, 0.78, 0.56, 0.94, 0.62, 0.85, 0.44, 0.92, 0.68, 0.52, 0.88, 0.48, 0.74, 0.6];

export function HeroVisualComposition() {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameARef = useRef<HTMLDivElement>(null);
  const frameBRef = useRef<HTMLDivElement>(null);
  const frameCRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 4400);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    const moveA = frameARef.current
      ? {
          x: gsap.quickTo(frameARef.current, 'x', { duration: 0.7, ease: 'power3.out' }),
          y: gsap.quickTo(frameARef.current, 'y', { duration: 0.7, ease: 'power3.out' }),
        }
      : null;
    const moveB = frameBRef.current
      ? {
          x: gsap.quickTo(frameBRef.current, 'x', { duration: 0.85, ease: 'power3.out' }),
          y: gsap.quickTo(frameBRef.current, 'y', { duration: 0.85, ease: 'power3.out' }),
        }
      : null;
    const moveC = frameCRef.current
      ? {
          x: gsap.quickTo(frameCRef.current, 'x', { duration: 0.9, ease: 'power3.out' }),
          y: gsap.quickTo(frameCRef.current, 'y', { duration: 0.9, ease: 'power3.out' }),
        }
      : null;

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      moveA?.x(nx * 10);
      moveA?.y(ny * 8);
      moveB?.x(nx * -18);
      moveB?.y(ny * -14);
      moveC?.x(nx * 14);
      moveC?.y(ny * -10);
    };

    const onPointerLeave = () => {
      moveA?.x(0);
      moveA?.y(0);
      moveB?.x(0);
      moveB?.y(0);
      moveC?.x(0);
      moveC?.y(0);
    };

    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
    return () => {
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const current = REEL_SLIDES[activeSlide];

  return (
    <div
      ref={stageRef}
      className="relative flex min-h-[340px] sm:min-h-[430px] lg:min-h-[500px] w-full items-center justify-center py-2 sm:py-4 lg:py-0"
    >
      {/* Subtle architectural frame halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 sm:inset-6 rounded-3xl border border-white/[0.06] hv-subtle-grid opacity-70"
      />

      {/* Primary center artboard: Kinetic Campaign Reel Canvas */}
      <div
        ref={frameARef}
        className="relative z-20 w-full max-w-[320px] sm:max-w-[390px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#11161B] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]"
      >
        <div
          className="relative flex aspect-[4/5] flex-col justify-between p-5 sm:p-6 md:p-7 transition-all duration-700 ease-out"
          style={{ background: current.gradient }}
        >
          {/* Minimal camera corner guides */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-4">
            <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/25" />
            <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/25" />
            <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/25" />
            <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/25" />
          </div>

          {/* Top frame header */}
          <div className="relative flex items-center justify-between text-xs text-white/80">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Film className="h-3.5 w-3.5 text-[#FF4FA3]" />
              {current.discipline}
            </span>
            <span className="tabular-nums text-white/60">
              {current.index} / 03
            </span>
          </div>

          {/* Center geometric kinetic lens ring */}
          <div className="relative my-auto flex flex-col items-start justify-center py-4">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-sm">
              <Play className="ml-0.5 h-5 w-5 text-white" />
            </div>
            <p className="font-display text-2xl md:text-[28px] font-semibold leading-[1.12] tracking-tight text-white">
              {current.title}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/75">
              {current.caption}
            </p>
          </div>

          {/* Interactive slide selector + progress bar */}
          <div className="relative space-y-3">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                key={activeSlide}
                className="h-full w-full origin-left hv-gradient-bg hv-progress-sweep"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Showreel preview frames">
                {REEL_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.index}
                    type="button"
                    role="tab"
                    aria-selected={activeSlide === idx}
                    aria-label={`View frame ${slide.index}: ${slide.discipline}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`min-h-[36px] min-w-[36px] px-2 rounded-md text-xs tabular-nums transition-colors ${
                      activeSlide === idx
                        ? 'bg-white/15 text-white font-semibold'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    {slide.index}
                  </button>
                ))}
              </div>
              <span className="text-[11px] sm:text-xs text-white/60 whitespace-nowrap">Creative Preview</span>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary floating artboard: Social Content Grid Card */}
      <div
        ref={frameBRef}
        className="hidden sm:block absolute right-0 lg:-right-2 top-8 z-30 w-52 rounded-xl border border-white/[0.1] bg-[#11161B]/95 p-4 backdrop-blur-md shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
      >
        <div className="mb-3 flex items-center justify-between text-xs text-[#9DA7B3]">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#FB923C]" />
            Content Grid
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="aspect-[3/4] rounded-md bg-gradient-to-br from-[#E11D84]/65 to-[#5C0E39]" />
          <div className="aspect-[3/4] rounded-md bg-[#1D252E] border border-white/[0.06]" />
          <div className="aspect-[3/4] rounded-md bg-gradient-to-br from-[#F97316]/65 to-[#5E280B]" />
          <div className="aspect-[3/4] rounded-md bg-[#1B222A] border border-white/[0.06]" />
          <div className="aspect-[3/4] rounded-md bg-gradient-to-tr from-[#E11D84]/45 via-[#221720] to-[#F97316]/50" />
          <div className="aspect-[3/4] rounded-md bg-[#232B34] border border-white/[0.06]" />
        </div>
        <p className="mt-3 text-[11px] leading-snug text-[#9DA7B3]">
          Consistent visual rhythm across reels, posts, and carousels.
        </p>
      </div>

      {/* Tertiary floating strip: Audio & Edit Timeline Card */}
      <div
        ref={frameCRef}
        className="hidden sm:block absolute left-0 lg:-left-4 bottom-8 z-30 w-56 rounded-xl border border-white/[0.1] bg-[#11161B]/95 p-4 backdrop-blur-md shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
      >
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="font-medium text-white">Timeline Flow</span>
          <span className="text-[11px] text-[#9DA7B3]">Edit · Cut</span>
        </div>
        <div className="flex h-10 items-end justify-between gap-1" aria-hidden="true">
          {EQ_HEIGHTS.map((height, i) => (
            <span
              key={i}
              className="hv-eq-bar w-1.5 rounded-full"
              style={{
                height: `${Math.round(height * 100)}%`,
                animationDelay: `${i * 110}ms`,
                animationDuration: `${1.35 + (i % 4) * 0.28}s`,
                background:
                  i % 5 === 0
                    ? '#F97316'
                    : i % 3 === 0
                      ? '#E11D84'
                      : 'rgba(255,255,255,0.28)',
              }}
            />
          ))}
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
          <div className="h-full w-3/5 rounded-full hv-gradient-bg" />
        </div>
      </div>
    </div>
  );
}
