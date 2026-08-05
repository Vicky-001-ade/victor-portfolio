import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Search, Compass, Palette, Code, Rocket } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const getStepIcon = (num: string) => {
    switch (num) {
      case '01': return <Search className="w-5 h-5 text-[var(--accent-1)]" />;
      case '02': return <Compass className="w-5 h-5 text-[var(--accent-1)]" />;
      case '03': return <Palette className="w-5 h-5 text-[var(--accent-1)]" />;
      case '04': return <Code className="w-5 h-5 text-[var(--accent-1)]" />;
      case '05': return <Rocket className="w-5 h-5 text-[var(--accent-1)]" />;
      default: return null;
    }
  };

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
      <div className="flex items-center gap-3 font-sora text-xs uppercase tracking-widest text-[var(--accent-1)] font-semibold mb-4">
        <span className="w-2 h-2 rounded-full bg-[var(--accent-1)]" />
        <span>HOW WE COLLABORATE</span>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-clash text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-[var(--text-primary)] mb-12"
      >
        THE FIVE-STEP <span className="gradient-text-futuristic">PROCESS.</span>
      </motion.h2>

      {/* Timeline Steps */}
      <div className="relative space-y-12">
        {/* Progressive Connecting Line */}
        <div className="hidden md:block absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-[var(--accent-1)] via-[var(--accent-2)] to-[var(--accent-3)] opacity-30" />

        {PROCESS_STEPS.map((step, idx) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-start p-6 md:p-8 rounded-3xl glass-panel border border-[var(--border-color)] hover:border-[var(--accent-1)] transition-all duration-300 group"
          >
            {/* Step Badge */}
            <div className="md:col-span-3 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center group-hover:bg-[var(--accent-1)]/20 transition-colors shrink-0">
                {getStepIcon(step.number)}
              </div>
              <div>
                <span className="font-clash text-2xl font-bold text-[var(--accent-1)] block">
                  {step.number}
                </span>
                <span className="font-sora text-[10px] uppercase text-[var(--text-secondary)] font-semibold">
                  STAGE {idx + 1}
                </span>
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="md:col-span-4">
              <h3 className="font-clash text-xl font-bold uppercase text-[var(--text-primary)] group-hover:text-[var(--accent-1)] transition-colors mb-1">
                {step.title}
              </h3>
              <p className="font-sora text-xs text-[var(--accent-2)] font-semibold uppercase">
                {step.subtitle}
              </p>
            </div>

            {/* Description */}
            <div className="md:col-span-5">
              <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
