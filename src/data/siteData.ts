export const BRAND = {
  name: 'HelpingVerse',
  wordmark: 'HELPINGVERSE',
  tagline: 'Creative Minds. Digital Impact.',
  handle: '@helping.verse',
  instagramUrl: 'https://www.instagram.com/helping.verse/',
  email: 'heyayushyadav@gmail.com',
  mailtoUrl: 'mailto:heyayushyadav@gmail.com',
  heroSupporting:
    'We turn bold ideas into powerful brands, engaging content and digital experiences.',
  /**
   * Original HelpingVerse Studio logo (transparent PNG or SVG).
   * Drop your updated transparent PNG or SVG in `public/assets/` and update
   * this path if needed. If unavailable, the header falls back to the clean
   * HELPINGVERSE text wordmark automatically.
   */
  logoPath: '/assets/helpingverse-logo-white.png',
} as const;

export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  // Use %20 instead of + so email clients render spaces cleanly
  return query
    ? `${BRAND.mailtoUrl}?${query.replace(/\+/g, '%20')}`
    : BRAND.mailtoUrl;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export interface AboutPillar {
  index: string;
  title: string;
  description: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01',
    title: 'Creativity',
    description:
      'Original visual concepts and distinct art direction that give brands a recognizable point of view.',
  },
  {
    index: '02',
    title: 'Strategy',
    description:
      'Every piece of content connects back to clear positioning, audience intent, and platform behavior.',
  },
  {
    index: '03',
    title: 'Content',
    description:
      'High-retention video, social systems, UGC ads, and AI-enhanced production built for modern feeds.',
  },
  {
    index: '04',
    title: 'Digital Experiences',
    description:
      'Fast, refined websites and brand identities engineered to turn attention into meaningful action.',
  },
];

export type ServiceId =
  | 'Social Media Management'
  | 'Video Editing'
  | 'UGC Ads'
  | 'AI Creative Production'
  | 'Website Development'
  | 'Graphic Design';

export interface ServiceItem {
  index: string;
  id: ServiceId;
  title: ServiceId;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  visualType: 'grid' | 'timeline' | 'frames' | 'aperture' | 'layout' | 'poster';
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    id: 'Social Media Management',
    title: 'Social Media Management',
    summary:
      'Cohesive monthly content calendars, visual curation, copywriting, and channel direction designed to keep your brand consistent and unmistakable across every feed.',
    deliverables: ['Content calendars', 'Feed direction', 'Caption copywriting', 'Channel curation'],
    featured: true,
    visualType: 'grid',
  },
  {
    index: '02',
    id: 'Video Editing',
    title: 'Video Editing',
    summary:
      'Sharp pacing, motion graphics, sound design, and color grading that turn raw footage into scroll-stopping Reels, Shorts, and brand launch films.',
    deliverables: ['Short-form Reels', 'Motion graphics', 'Color grading', 'Sound design'],
    featured: true,
    visualType: 'timeline',
  },
  {
    index: '03',
    id: 'UGC Ads',
    title: 'UGC Ads',
    summary:
      'Authentic, conversion-minded creative hooks and creator-led ad edits structured for paid social clarity and thumb-stopping storytelling.',
    deliverables: ['Ad scripting', 'Hook variations', 'Creator direction', 'Paid cutdowns'],
    visualType: 'frames',
  },
  {
    index: '04',
    id: 'AI Creative Production',
    title: 'AI Creative Production',
    summary:
      'Concept visualization, art-directed visual campaigns, and modern generative workflows combined seamlessly with human creative taste and retouching.',
    deliverables: ['Visual concepts', 'Campaign stills', 'Look development', 'Rapid prototyping'],
    visualType: 'aperture',
  },
  {
    index: '05',
    id: 'Website Development',
    title: 'Website Development',
    summary:
      'Responsive, fast-loading websites crafted with editorial typography, smooth motion design, and clean architecture that converts visitors effortlessly.',
    deliverables: ['Brand websites', 'Landing pages', 'Responsive UI', 'Motion polish'],
    visualType: 'layout',
  },
  {
    index: '06',
    id: 'Graphic Design',
    title: 'Graphic Design',
    summary:
      'Social carousels, campaign posters, pitch visuals, and cohesive brand graphics built on crisp layout hierarchy and bold typographic craft.',
    deliverables: ['Social carousels', 'Campaign assets', 'Visual systems', 'Brand collateral'],
    visualType: 'poster',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'AI Creatives'
  | 'Graphic Design'
  | 'AI Videos'
  | 'UGC Ads';

export interface PortfolioProject {
  id: string;
  slotNumber: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  serviceId: ServiceId;
  mediaType: 'video' | 'image';
  aspect: 'portrait' | 'square' | 'landscape';
  /** Keep true until you drop your real media file into `public/assets/portfolio/`. */
  isPlaceholder: boolean;
  formatLabel: string;
  /** Suggested upload path inside `public/` for easy replacement. */
  expectedPath: string;
  /** Set `videoUrl` (e.g. '/assets/portfolio/ai-videos/ai-video-01.mp4') for muted looping card preview + full modal playback. */
  videoUrl?: string;
  /** Optional thumbnail image shown before video frames load or under reduced motion. */
  posterUrl?: string;
  /** Optional YouTube/Vimeo embed URL for modal playback. */
  embedUrl?: string;
  /** Set `imageUrl` (e.g. '/assets/portfolio/ai-creatives/ai-creative-01.jpg') for full-resolution image preview. */
  imageUrl?: string;
  /** Optional project description once you replace the placeholder with real work. */
  caption?: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'AI Creatives',
  'Graphic Design',
  'AI Videos',
  'UGC Ads',
];

export const AI_CREATIVES_PROJECTS: PortfolioProject[] = [
  {
    id: 'ai-creative-cleanozoom-suv',
    slotNumber: '01',
    title: 'CleanoZoom — SUV Care Creative',
    category: 'AI Creatives',
    serviceId: 'AI Creative Production',
    mediaType: 'image',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'JPG',
    expectedPath: '/assets/portfolio/ai-creatives/cleanozoom-suv-shine.jpg',
    imageUrl: '/assets/portfolio/ai-creatives/cleanozoom-suv-shine.jpg',
    caption:
      'AI-assisted social campaign visual highlighting showroom-shine SUV care for CleanoZoom.',
  },
  {
    id: 'ai-creative-cleanozoom-tv',
    slotNumber: '02',
    title: 'CleanoZoom — Deep Home Cleaning',
    category: 'AI Creatives',
    serviceId: 'AI Creative Production',
    mediaType: 'image',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'JPG',
    expectedPath: '/assets/portfolio/ai-creatives/cleanozoom-tv-deep-clean.jpg',
    imageUrl: '/assets/portfolio/ai-creatives/cleanozoom-tv-deep-clean.jpg',
    caption:
      'AI-generated storytelling creative focused on hidden dust and detail-driven home cleaning.',
  },
  {
    id: 'ai-creative-cleanozoom-hygiene',
    slotNumber: '03',
    title: 'CleanoZoom — Bathroom Hygiene',
    category: 'AI Creatives',
    serviceId: 'AI Creative Production',
    mediaType: 'image',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'JPG',
    expectedPath: '/assets/portfolio/ai-creatives/cleanozoom-bathroom-hygiene.jpg',
    imageUrl: '/assets/portfolio/ai-creatives/cleanozoom-bathroom-hygiene.jpg',
    caption:
      'Editorial AI campaign creative communicating dignity and everyday sanitation for CleanoZoom.',
  },
];

export const GRAPHIC_DESIGN_PROJECTS: PortfolioProject[] = [
  {
    id: 'graphic-design-cleanozoom-launch',
    slotNumber: '01',
    title: 'CleanoZoom Patna — Launch Poster',
    category: 'Graphic Design',
    serviceId: 'Graphic Design',
    mediaType: 'image',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'JPG',
    expectedPath: '/assets/portfolio/graphic-design/cleanozoom-opening-soon.jpg',
    imageUrl: '/assets/portfolio/graphic-design/cleanozoom-opening-soon.jpg',
    caption:
      'Opening-soon launch poster designed for CleanoZoom’s laundry and dry-cleaning studio in Patna.',
  },
  {
    id: 'graphic-design-cleanozoom-car-wash',
    slotNumber: '02',
    title: 'CleanoZoom — Car Wash Campaign',
    category: 'Graphic Design',
    serviceId: 'Graphic Design',
    mediaType: 'image',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'JPG',
    expectedPath: '/assets/portfolio/graphic-design/cleanozoom-pushpak-vimaan.jpg',
    imageUrl: '/assets/portfolio/graphic-design/cleanozoom-pushpak-vimaan.jpg',
    caption:
      'Concept social poster blending cultural humor with CleanoZoom’s car washing service.',
  },
  {
    id: 'graphic-design-cleanozoom-sofa',
    slotNumber: '03',
    title: 'CleanoZoom — Sofa Deep Cleaning',
    category: 'Graphic Design',
    serviceId: 'Graphic Design',
    mediaType: 'image',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'JPG',
    expectedPath: '/assets/portfolio/graphic-design/cleanozoom-sofa-cleaning.jpg',
    imageUrl: '/assets/portfolio/graphic-design/cleanozoom-sofa-cleaning.jpg',
    caption:
      'High-contrast social poster spotlighting deep sofa cleaning for CleanoZoom.',
  },
];

export const AI_VIDEOS_PROJECTS: PortfolioProject[] = [
  {
    id: 'ai-video-spokesperson-reel',
    slotNumber: '01',
    title: 'AI Spokesperson Reel',
    category: 'AI Videos',
    serviceId: 'AI Creative Production',
    mediaType: 'video',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'MP4',
    expectedPath: '/assets/portfolio/ai-videos/ai-spokesperson-reel.mp4',
    videoUrl: '/assets/portfolio/ai-videos/ai-spokesperson-reel.mp4',
    posterUrl: '/assets/portfolio/ai-videos/ai-spokesperson-reel-poster.jpg',
    caption:
      'Vertical Hindi talking-head reel produced with AI presentation and synchronized captions.',
  },
  {
    id: 'ai-video-red-hills-plumbing',
    slotNumber: '02',
    title: 'Red Hills Plumbing — Service Reel',
    category: 'AI Videos',
    serviceId: 'Video Editing',
    mediaType: 'video',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'MP4',
    expectedPath: '/assets/portfolio/ai-videos/red-hills-plumbing-reel.mp4',
    videoUrl: '/assets/portfolio/ai-videos/red-hills-plumbing-reel.mp4',
    posterUrl: '/assets/portfolio/ai-videos/red-hills-plumbing-reel-poster.jpg',
    caption:
      'High-impact vertical commercial reel edited for Red Hills Plumbing Services.',
  },
  {
    id: 'ai-video-law-offices',
    slotNumber: '03',
    title: 'The Law Offices — Brand Reel',
    category: 'AI Videos',
    serviceId: 'Video Editing',
    mediaType: 'video',
    aspect: 'portrait',
    isPlaceholder: false,
    formatLabel: 'MP4',
    expectedPath: '/assets/portfolio/ai-videos/law-offices-reel.mp4',
    videoUrl: '/assets/portfolio/ai-videos/law-offices-reel.mp4',
    posterUrl: '/assets/portfolio/ai-videos/law-offices-reel-poster.jpg',
    caption:
      'Motion-graphics editorial reel created for The Law Offices.',
  },
];

export const UGC_ADS_PROJECTS: PortfolioProject[] = [];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  ...AI_VIDEOS_PROJECTS,
  ...AI_CREATIVES_PROJECTS,
  ...GRAPHIC_DESIGN_PROJECTS,
  ...UGC_ADS_PROJECTS,
];

export interface WhyItem {
  index: string;
  title: string;
  lead: string;
  detail: string;
}

export const WHY_HELPINGVERSE: WhyItem[] = [
  {
    index: '01',
    title: 'Creative Thinking',
    lead: 'Ideas shaped to stand apart rather than blend into templates.',
    detail:
      'We approach every brief from first principles—identifying the visual angle, voice, and narrative tension that makes an audience actually pause and remember your brand.',
  },
  {
    index: '02',
    title: 'Modern Production',
    lead: 'Contemporary editing, web craft, and AI-assisted workflows.',
    detail:
      'From dynamic short-form cuts to refined digital builds and modern visual concepting, our production pipeline balances speed with obsessive attention to finish.',
  },
  {
    index: '03',
    title: 'Strategic Storytelling',
    lead: 'Purposeful structure behind every headline, frame, and click.',
    detail:
      'Aesthetics draw the eye, while clarity earns trust. Every reel, carousel, and landing section is sequenced to move viewers smoothly from curiosity to action.',
  },
  {
    index: '04',
    title: 'Brand-Focused Execution',
    lead: 'Consistency across every screen, campaign, and touchpoint.',
    detail:
      'Your typography, tone, pacing, and visual language stay tightly aligned—so your social presence, ads, and website speak with one unmistakable voice.',
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  short: string;
  description: string;
  outcome: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Discover',
    short: 'Understand your brand, audience, and goals.',
    description:
      'We start by unpacking your positioning, current digital footprint, creative references, and what success looks like for your upcoming launch or ongoing presence.',
    outcome: 'Clear creative brief & alignment',
  },
  {
    index: '02',
    title: 'Strategize',
    short: 'Shape the angle, formats, and roadmap.',
    description:
      'We map out the narrative direction, visual mood, content pillars, and technical scope—giving you a focused blueprint before production begins.',
    outcome: 'Content & direction blueprint',
  },
  {
    index: '03',
    title: 'Create',
    short: 'Produce bold visuals, edits, and digital builds.',
    description:
      'Our creative workflow brings concepts to life through sharp design, disciplined video editing, refined copy, and responsive engineering with transparent review loops.',
    outcome: 'Crafted campaign & brand assets',
  },
  {
    index: '04',
    title: 'Deliver',
    short: 'Polish, export, launch, and refine.',
    description:
      'Every asset is finalized for its exact platform aspect ratio, speed, and clarity—ready to publish cleanly across social channels, paid placements, and the web.',
    outcome: 'Platform-ready final handoff',
  },
];

export const MARQUEE_ITEMS = [
  'Video Editing',
  'UGC Advertisements',
  'Social Media Creatives',
  'Graphic Design',
  'Website Development',
  'AI Creative Production',
];
