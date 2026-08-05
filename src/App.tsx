import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThemeMode } from './types';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroCanvas } from './components/HeroCanvas';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ShopifyInteractiveShowcase } from './components/ShopifyInteractiveShowcase';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [preloaderComplete, setPreloaderComplete] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Initialize Lenis Smooth Scroll & GSAP ScrollTrigger Integration
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenis.on('scroll', ScrollTrigger.update);

    function updateLenis(time: number) {
      lenis.raf(time * 1000);
    }

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  // Update Theme Class on Body
  useEffect(() => {
    const body = document.body;
    if (theme === 'light') {
      body.classList.add('theme-light');
    } else {
      body.classList.remove('theme-light');
    }
  }, [theme]);

  // Section Observer for Active Nav Tabs
  useEffect(() => {
    const sectionIds = ['hero', 'work', 'services', 'about', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`relative min-h-screen bg-theme-primary text-theme-primary bg-noise transition-colors duration-700 font-sans selection:bg-[var(--accent-1)] selection:text-black`}>
      {/* Preloader */}
      <Preloader onComplete={() => setPreloaderComplete(true)} />

      {/* Custom Mouse Cursor */}
      <CustomCursor />

      {/* GSAP ScrollTrigger Progress Bar */}
      <ScrollProgressBar />

      {/* Interactive Fluid Canvas Background */}
      <HeroCanvas theme={theme} />

      {/* Navigation Header */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* Main Page Content */}
      <main className="relative z-10 space-y-12">
        <HeroSection
          onExploreWork={() => scrollToSection('work')}
          onContactClick={() => scrollToSection('contact')}
        />

        <MarqueeSection />

        <AboutSection />

        <ServicesSection />

        <SelectedWorkSection />

        <ShopifyInteractiveShowcase />

        <TestimonialsSection />

        <ProcessSection />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        theme={theme}
        onToggleTheme={toggleTheme}
        onScrollToTop={scrollToTop}
      />
    </div>
  );
}

