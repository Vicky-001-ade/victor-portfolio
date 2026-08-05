import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';
import { Review3DCard } from './Review3DCard';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  Sliders,
  Layers,
  Repeat,
  Star,
} from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'marquee' | 'stage'>('marquee');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMarqueeHovered, setIsMarqueeHovered] = useState(false);

  // Auto-advance for Stage Mode when playing
  useEffect(() => {
    if (!isPlaying || viewMode !== 'stage') return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying, viewMode]);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const currentTestimonial = TESTIMONIALS_DATA[activeIdx];

  // Duplicated array for seamless 3D gliding marquee loop
  const marqueeItems = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[var(--accent-1)]/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 font-sora text-xs uppercase tracking-widest text-[var(--accent-1)] font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-1)] animate-ping" />
            <Sparkles className="w-4 h-4 text-[var(--accent-1)]" />
            <span>CLIENT REVIEWS & VERIFIED IMPACT</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-clash text-3xl sm:text-4xl md:text-5xl font-bold uppercase text-[var(--text-primary)] tracking-tight"
          >
            WHAT CLIENTS SAY & <span className="gradient-text-futuristic">REVENUE LIFT.</span>
          </motion.h2>
        </div>

        {/* View Mode Switcher & Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Mode Toggle Pills */}
          <div className="flex items-center p-1 rounded-full glass-panel border border-[var(--border-color)] bg-[var(--bg-secondary)]">
            <button
              onClick={() => setViewMode('marquee')}
              data-cursor="OPEN"
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-sora text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                viewMode === 'marquee'
                  ? 'bg-[var(--accent-1)] text-[#08090d] shadow-md shadow-[var(--accent-1)]/30'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>Gliding Track</span>
            </button>

            <button
              onClick={() => setViewMode('stage')}
              data-cursor="OPEN"
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-sora text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                viewMode === 'stage'
                  ? 'bg-[var(--accent-1)] text-[#08090d] shadow-md shadow-[var(--accent-1)]/30'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>3D Stage</span>
            </button>
          </div>

          {/* Navigation Controls for Stage Mode */}
          {viewMode === 'stage' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                data-cursor="OPEN"
                title={isPlaying ? 'Pause auto-slide' : 'Play auto-slide'}
                className="p-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                onClick={handlePrev}
                data-cursor="OPEN"
                className="p-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={handleNext}
                data-cursor="OPEN"
                className="p-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* VIEW MODE 1: CONTINUOUS 3D SLIDE GLIDING MARQUEE TRACK */}
      {viewMode === 'marquee' && (
        <div
          className="relative w-full overflow-hidden py-6 -mx-4 md:-mx-8 px-4 md:px-8"
          onMouseEnter={() => setIsMarqueeHovered(true)}
          onMouseLeave={() => setIsMarqueeHovered(false)}
        >
          {/* Gradient Edge Masks for Smooth Edge Dissolve */}
          <div className="absolute top-0 bottom-0 left-0 w-16 md:w-28 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 md:w-28 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-20 pointer-events-none" />

          {/* Gliding Reel Motion */}
          <motion.div
            className="flex items-stretch gap-6 w-max"
            animate={{
              x: isMarqueeHovered ? undefined : ['0%', '-50%'],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 35,
                ease: 'linear',
              },
            }}
          >
            {marqueeItems.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="w-[340px] sm:w-[420px] flex-shrink-0">
                <Review3DCard
                  testimonial={item}
                  compact={true}
                  onClick={() => {
                    setActiveIdx(idx % TESTIMONIALS_DATA.length);
                    setViewMode('stage');
                  }}
                />
              </div>
            ))}
          </motion.div>

          <p className="text-center font-sora text-xs text-[var(--text-secondary)] mt-6 flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-1)] animate-pulse" />
            <span>Hover any card to inspect in interactive 3D • Click card to focus</span>
          </p>
        </div>
      )}

      {/* VIEW MODE 2: INTERACTIVE 3D CAROUSEL STAGE */}
      {viewMode === 'stage' && (
        <div className="relative my-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 60, rotateY: -15, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, x: -60, rotateY: 15, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Review3DCard testimonial={currentTestimonial} isActive={true} />
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator for Stage Mode */}
          <div className="flex justify-center items-center gap-2 mt-8">
            {TESTIMONIALS_DATA.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setActiveIdx(idx)}
                data-cursor="OPEN"
                title={`Go to review from ${t.clientName}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIdx === idx
                    ? 'w-10 bg-[var(--accent-1)] shadow-md shadow-[var(--accent-1)]/40'
                    : 'w-2.5 bg-[var(--border-color)] hover:bg-[var(--text-secondary)]'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
