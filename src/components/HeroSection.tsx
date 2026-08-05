import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { EarthGlobe3D } from './EarthGlobe3D';

interface HeroSectionProps {
  onExploreWork: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onContactClick,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [entranceComplete, setEntranceComplete] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 35;
      const y = (clientY / window.innerHeight - 0.5) * 35;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    // Mark entrance sequence complete after ~2.8s to activate continuous subtle idle state
    const timer = setTimeout(() => {
      setEntranceComplete(true);
    }, 2800);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer);
    };
  }, []);

  // Custom smooth ease-out curve for premium luxury motion
  const easeOutSmooth = [0.22, 1, 0.36, 1];

  // Headline word structure for masked word-by-word storytelling animation (0.1s stagger)
  const allHeadlineWords = [
    { text: 'CRAFTED', line: 1, isGradient: false },
    { text: 'TO', line: 1, isGradient: false },
    { text: 'CAPTIVATE.', line: 1, isGradient: true, gradientClass: 'gradient-text-futuristic' },
    { text: 'ENGINEERED', line: 2, isGradient: false },
    { text: 'TO', line: 2, isGradient: false },
    { text: 'CONVERT', line: 2, isGradient: true, gradientClass: 'gradient-text-lime-cyan' },
  ];

  return (
    <section id="hero" className="relative min-h-[94vh] pt-28 pb-16 flex flex-col justify-center px-4 md:px-8 max-w-7xl mx-auto z-10 overflow-hidden perspective-[1200px]">
      {/* 1. Cinematic Initial Fade-In Wrapper Layer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className="contents"
      >
        {/* 2. Slow Animated Ambient Gradient & Lighting Background */}
        <motion.div
          animate={{
            x: mousePos.x * 1.5,
            y: mousePos.y * 1.5,
            scale: [1, 1.08, 1],
            opacity: [0.18, 0.28, 0.18],
          }}
          transition={{
            x: { type: 'spring', damping: 30, stiffness: 70 },
            y: { type: 'spring', damping: 30, stiffness: 70 },
            scale: { duration: 9, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
            opacity: { duration: 7, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
          }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[580px] bg-radial from-[var(--accent-1)] via-[#8B5CF6]/15 to-transparent rounded-full blur-[160px] pointer-events-none z-0"
        />

        {/* Evolving Ambient Rays */}
        <motion.div
          animate={{
            opacity: [0.15, 0.3, 0.15],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 right-[-100px] w-[550px] h-[550px] bg-gradient-to-br from-[#8B5CF6]/30 via-[var(--accent-1)]/15 to-transparent rounded-full blur-[180px] pointer-events-none z-0"
        />

        {/* Hero Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Column: Storytelling Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.1, ease: easeOutSmooth }}
              className="self-start mb-6"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-[var(--border-color)] text-xs font-sora font-semibold tracking-[0.25em] text-[var(--text-primary)] uppercase shadow-lg shadow-black/10 backdrop-blur-xl group hover:border-[var(--accent-1)]/50 transition-colors">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-1)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--accent-1)]" />
                </span>
                <span className="group-hover:text-[var(--accent-1)] transition-colors">AVAILABLE FOR SELECTED PROJECTS</span>
              </div>
            </motion.div>

            {/* Headline: Slides up 40px with 0.1s stagger per word */}
            <h1 className="font-clash text-3xl sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[56px] font-bold tracking-normal text-[var(--text-primary)] leading-[1.15] uppercase mb-8">
              {/* Line 1 Words */}
              <div className="block">
                {allHeadlineWords.filter(w => w.line === 1).map((wordObj, i) => (
                  <div key={i} className="inline-block overflow-hidden align-bottom mr-3 py-1">
                    <motion.span
                      initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
                      animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                      transition={{
                        duration: 0.85,
                        delay: 0.2 + i * 0.1,
                        ease: easeOutSmooth,
                      }}
                      className={`inline-block ${
                        wordObj.isGradient ? `${wordObj.gradientClass} relative group` : 'hover:tracking-wider transition-all duration-500 cursor-default'
                      }`}
                    >
                      {wordObj.text}
                      {wordObj.isGradient && (
                        <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-[var(--accent-1)] via-[var(--accent-3)] to-[#8B5CF6] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                      )}
                    </motion.span>
                  </div>
                ))}
              </div>

              {/* Line 2 Words */}
              <div className="block mt-1">
                {allHeadlineWords.filter(w => w.line === 2).map((wordObj, i) => (
                  <div key={i + 3} className="inline-block overflow-hidden align-bottom mr-3 py-1">
                    <motion.span
                      initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
                      animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                      transition={{
                        duration: 0.85,
                        delay: 0.5 + i * 0.1,
                        ease: easeOutSmooth,
                      }}
                      className={`inline-block ${
                        wordObj.isGradient ? `${wordObj.gradientClass} relative group` : 'hover:tracking-wider transition-all duration-500 cursor-default'
                      }`}
                    >
                      {wordObj.text}
                      {wordObj.isGradient && (
                        <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-3)] rounded-full scale-x-100 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                      )}
                    </motion.span>
                  </div>
                ))}
              </div>
            </h1>

            {/* Subheading Paragraph with Subtle Fade-Up Effect */}
            <motion.p
              initial={{ opacity: 0, y: 25, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.9, ease: easeOutSmooth }}
              className="font-sans text-base sm:text-lg text-[var(--text-secondary)] font-normal max-w-xl leading-relaxed mb-10"
            >
              High-end Shopify experiences and conversion-focused digital products for premium brands that combine bespoke aesthetics, strategy, and cinematic motion.
            </motion.p>

            {/* CTA Buttons: Scale 0.95 -> 1 with Soft Glow */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 1.15, ease: easeOutSmooth }}
              className="flex flex-wrap items-center gap-4 relative"
            >
              {/* Primary Action Button with Soft Glow */}
              <motion.button
                onClick={onExploreWork}
                data-cursor="VIEW"
                animate={{
                  boxShadow: [
                    '0 10px 25px -5px rgba(199, 255, 61, 0.25)',
                    '0 15px 35px -5px rgba(199, 255, 61, 0.50)',
                    '0 10px 25px -5px rgba(199, 255, 61, 0.25)',
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                  delay: 2.0,
                }}
                className="group relative px-8 py-4 rounded-full bg-[var(--accent-1)] text-[#08090d] font-sora font-bold text-xs tracking-widest uppercase overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-3 shimmer-hover shadow-lg"
              >
                {/* Entrance Flare Sheen Sweep */}
                <motion.span
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ duration: 1.2, delay: 1.5, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none"
                />
                <span className="relative z-10">EXPLORE WORK</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1 relative z-10" />
              </motion.button>

              {/* Secondary Action Button */}
              <button
                onClick={onContactClick}
                data-cursor="OPEN"
                className="group relative px-8 py-4 rounded-full glass-panel border border-[var(--border-color)] text-[var(--text-primary)] font-sora font-bold text-xs tracking-widest uppercase overflow-hidden hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[var(--accent-1)]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                <span className="relative z-10">LET'S TALK</span>
                <Sparkles className="w-4 h-4 text-[var(--accent-1)] relative z-10" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: 3D Studio Visual Bento Showcase */}
          <div className="lg:col-span-5 grid grid-rows-1 gap-6">
            
            {/* Top 3D Interactive Moving Earth Globe Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30, filter: 'blur(6px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 1.35, ease: easeOutSmooth }}
            >
              <EarthGlobe3D onExploreWork={onExploreWork} />
            </motion.div>

            {/* Bottom Grid: Stats & Specialist Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Stat Card */}
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 1.5, ease: easeOutSmooth }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-3xl p-6 flex flex-col justify-between hover:border-[var(--border-color-hover)] transition-all duration-300 shadow-xl relative overflow-hidden group"
              >
                <div>
                  <span className="text-4xl font-extrabold font-clash text-[var(--text-primary)] block mb-1">
                    50+
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-sora font-semibold text-[var(--text-secondary)]">
                    Global Projects
                  </span>
                </div>
                <div className="pt-4 mt-4 border-t border-[var(--border-color)]">
                  <span className="text-4xl font-extrabold font-clash text-[var(--accent-1)] block mb-1">
                    100%
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-sora font-semibold text-[var(--text-secondary)]">
                    Creative Energy
                  </span>
                </div>
              </motion.div>

              {/* Specialist Badge Card */}
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 1.6, ease: easeOutSmooth }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-gradient-to-br from-[var(--bg-surface)] to-[var(--bg-primary)] border border-[var(--glass-border)] rounded-3xl p-6 flex items-center justify-center text-center relative overflow-hidden hover:border-[var(--border-color-hover)] transition-all duration-300 shadow-xl group"
              >
                <div>
                  <div className="w-12 h-12 bg-white/5 rounded-full border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:border-[var(--accent-1)]/50 transition-colors">
                    <div className="w-2.5 h-2.5 bg-[var(--accent-3)] rounded-full animate-ping" />
                  </div>
                  <span className="text-xs uppercase tracking-widest font-sora font-bold text-[var(--text-primary)] block mb-1">
                    UI/UX EXPERT
                  </span>
                  <span className="text-[11px] text-[var(--text-secondary)] font-sora">
                    Shopify & Custom WebGL
                  </span>
                </div>
              </motion.div>
            </div>

          </div>
        </div>

        {/* Bottom Scroll Indicator Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75, duration: 0.8, ease: easeOutSmooth }}
          className="mt-16 flex items-center justify-between text-xs font-sora text-[var(--text-secondary)] uppercase tracking-widest pt-8 border-t border-[var(--border-color)]"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[var(--accent-1)]" />
            <span>VICTOR CREATIVE STUDIO</span>
          </div>
          <span className="hidden sm:inline">BESPOKE DIGITAL ARCHITECTURE</span>
          <div className="flex items-center gap-3">
            <span>SCROLL TO DISCOVER</span>
            <span className="w-8 h-[1px] bg-[var(--accent-1)]" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

