import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS, ServiceId } from './data/siteData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhySection } from './components/WhySection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceId>('Social Media Management');

  const navigateTo = useCallback((href: string) => {
    const id = href.replace('#', '');
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceId: ServiceId) => {
      setSelectedService(serviceId);
      navigateTo('#contact');
    },
    [navigateTo]
  );

  // Track active navigation section on scroll
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Purposeful GSAP + ScrollTrigger choreography (compositor-only, respects reduced motion)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Crisp hero arrival — fast settling so primary text is immediately readable
      gsap.from('.hv-hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hv-hero-visual', {
        y: 24,
        opacity: 0,
        scale: 0.985,
        duration: 0.9,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Editorial section reveals
      gsap.utils.toArray<HTMLElement>('.hv-reveal').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Staggered card grids
      gsap.utils.toArray<HTMLElement>('.hv-stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.hv-stagger-card');
        if (cards.length === 0) return;
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // Continuous ScrollTrigger progress line in Our Process
      const processLine = root.querySelector<HTMLElement>('.hv-process-line');
      if (processLine) {
        gsap.fromTo(
          processLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#process',
              start: 'top 72%',
              end: 'center 52%',
              scrub: 0.6,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0B0F12] text-[#F5F7FA]">
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />

      <main>
        <HeroSection onNavigate={navigateTo} />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <PortfolioSection onSelectService={handleSelectService} />
        <WhySection />
        <ProcessSection />
        <ContactSection
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
