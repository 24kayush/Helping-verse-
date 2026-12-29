# Portfolio Media Upload Structure

Drop your real HelpingVerse portfolio files into the matching folders below:

```text
public/assets/portfolio/
├── ai-creatives/
│   └── ai-creative-01.jpg ... ai-creative-04.jpg   (.jpg, .png, or .webp)
├── graphic-design/
│   └── graphic-design-01.jpg ... graphic-design-04.jpg
├── ai-videos/
│   └── ai-video-01.mp4 ... ai-video-03.mp4         (optional poster)
└── ugc-ads/
    └── ugc-ad-01.mp4 ... ugc-ad-03.mp4             (optional poster)
```

Then open `src/data/siteData.ts` and update the corresponding entry:

- **AI Creatives / Graphic Design** (image preview cards + larger lightbox view):
  - Set `imageUrl: '/assets/portfolio/ai-creatives/ai-creative-01.jpg'`
  - Set `isPlaceholder: false`, and update `title` / `caption`.
- **AI Videos / UGC Ads** (muted looping video preview cards + full video player modal):
  - Set `videoUrl: '/assets/portfolio/ai-videos/ai-video-01.mp4'`
  - Optional: `posterUrl: '/assets/portfolio/ai-videos/poster-01.jpg'`
  - Optional: `embedUrl: 'https://www.youtube.com/embed/...'`
  - Set `isPlaceholder: false`, and update `title` / `caption`.
