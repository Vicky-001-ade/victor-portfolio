import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { STATS_DATA } from '../data/portfolioData';
import { CheckCircle2, ArrowUpRight, Award, Zap } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [counts, setCounts] = useState(STATS_DATA.map(() => 0));

  useEffect(() => {
    if (!isInView) return;

    const intervals = STATS_DATA.map((stat, idx) => {
      const target = stat.value;
      const duration = 1500; // ms
      const steps = 40;
      const stepTime = duration / steps;
      let current = 0;

      return setInterval(() => {
        current += Math.ceil(target / steps);
        if (current >= target) {
          current = target;
        }
        setCounts((prev) => {
          const next = [...prev];
          next[idx] = current;
          return next;
        });
      }, stepTime);
    });

    return () => intervals.forEach(clearInterval);
  }, [isInView]);

  const coreFocusArea = [
    'Shopify & Shopify Plus Flagships',
    'Conversion Rate Optimization (CRO)',
    'E-commerce UI/UX Architecture',
    'Custom Liquid & Headless Frontend',
    'Editorial Brand Storytelling',
    'High-Performance Mobile Journeys'
  ];

  return (
    <section id="about" ref={ref} className="py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Section Tag */}
      <div className="flex items-center gap-3 mb-6 font-sora text-xs uppercase tracking-widest text-[var(--accent-1)] font-semibold">
        <span className="w-2 h-2 rounded-full bg-[var(--accent-1)]" />
        <span>ABOUT VICTOR CREATIVE STUDIO</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        {/* Left Headline */}
        <div className="lg:col-span-7">
          <motion.h2
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15, delayChildren: 0.1 },
              },
            }}
            className="font-clash text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] leading-[1.1] mb-8"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="inline-block"
            >
              I DESIGN WITH
            </motion.span>{' '}
            <br />
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="gradient-text-futuristic inline-block"
            >
              PURPOSE,{' '}
            </motion.span>
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="text-[var(--accent-2)] inline-block uppercase font-clash font-bold"
            >
              NOT JUST{' '}
            </motion.span>
            <br />
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="inline-block"
            >
              PIXELS.
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-lg md:text-xl text-[var(--text-secondary)] font-normal leading-relaxed mb-8"
          >
            At Victor Creative Studio, I craft high-end Shopify stores and digital experiences for ambitious luxury fashion, beauty, femtech, and lifestyle brands. I bridge the gap between editorial visual luxury and high-converting e-commerce strategy.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {coreFocusArea.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.08 }}
                className="flex items-center gap-2.5 font-sora text-xs font-semibold text-[var(--text-primary)]"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-1)] shrink-0" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Portrait & Visual Framing */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative rounded-3xl overflow-hidden glass-panel border border-[var(--border-color)] p-4 shadow-2xl"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--bg-secondary)]/80">
              <img
                src="https://res.cloudinary.com/tl7exdl8/image/upload/v1785841378/WhatsApp_Image_2026-05-21_at_11.29.09_AM_hcvw5u.jpg"
                alt="Victor Creative Studio Designer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-[var(--border-color)] backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-clash font-bold text-sm text-[var(--text-primary)]">
                      VICTOR O.
                    </p>
                    <p className="font-sora text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                      Lead Shopify Specialist & Creative Director
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--accent-1)] text-[#08090d]">
                    <Award className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-[var(--border-color)]">
        {STATS_DATA.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 + idx * 0.1 }}
            className="p-6 rounded-2xl glass-panel border border-[var(--border-color)] hover:border-[var(--accent-1)] transition-all duration-300 group"
          >
            <div className="font-clash text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-1)] transition-colors mb-2 flex items-baseline">
              <span>{counts[idx]}</span>
              <span className="text-[var(--accent-1)]">{stat.suffix}</span>
            </div>
            <p className="font-sora text-sm font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1">
              {stat.label}
            </p>
            <p className="font-sans text-xs text-[var(--text-secondary)]">
              {stat.sublabel}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
