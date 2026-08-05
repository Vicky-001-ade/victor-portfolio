import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/portfolioData';
import {
  ShoppingBag,
  TrendingUp,
  LayoutGrid,
  Sparkles,
  RefreshCw,
  Palette,
  ArrowUpRight,
  Check
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [activeServiceIdx, setActiveServiceIdx] = useState<number | null>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6" />;
      case 'LayoutGrid': return <LayoutGrid className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'RefreshCw': return <RefreshCw className="w-6 h-6" />;
      case 'Palette': return <Palette className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Section Tag */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-3 font-sora text-xs uppercase tracking-widest text-[var(--accent-1)] font-semibold">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-1)]" />
          <span>CAPABILITIES & SERVICES</span>
        </div>
        <span className="font-sora text-xs text-[var(--text-secondary)] uppercase">
          06 CORE SPECIALIZATIONS
        </span>
      </div>

      <div className="mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-clash text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-[var(--text-primary)] leading-tight max-w-3xl"
        >
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block"
          >
            TAILORED SOLUTIONS FOR
          </motion.span>{' '}
          <br />
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="gradient-text-futuristic inline-block"
          >
            HIGH-GROWTH BRANDS.
          </motion.span>
        </motion.h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_DATA.map((service, idx) => {
          const isSelected = activeServiceIdx === idx;

          return (
            <motion.div
              key={service.number}
              onMouseEnter={() => setActiveServiceIdx(idx)}
              onClick={() => setActiveServiceIdx(idx)}
              data-cursor="OPEN"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`relative rounded-3xl p-8 border transition-all duration-500 cursor-pointer flex flex-col justify-between overflow-hidden group ${
                isSelected
                  ? 'bg-[var(--bg-surface)] border-[var(--accent-1)] shadow-2xl shadow-[var(--accent-1)]/10 -translate-y-2'
                  : 'bg-[var(--bg-primary)] border-[var(--border-color)] hover:border-[var(--border-color-hover)] hover:-translate-y-1'
              }`}
            >
              {/* Glass Light Reflection Sweep */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none z-20" />

              {/* Top Row: Number & Icon */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-clash text-3xl font-bold text-[var(--accent-1)] tracking-widest">
                    {service.number}
                  </span>
                  <div
                    className={`p-3 rounded-2xl transition-colors duration-300 ${
                      isSelected
                        ? 'bg-[var(--accent-1)] text-[#08090d] font-bold'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] group-hover:bg-[var(--accent-1)]/20 group-hover:text-[var(--accent-1)]'
                    }`}
                  >
                    {getIcon(service.iconName)}
                  </div>
                </div>

                <h3 className="font-clash text-2xl font-bold uppercase text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-1)] transition-colors">
                  {service.title}
                </h3>
                
                <p className="font-sora text-xs uppercase tracking-wider text-[var(--accent-2)] font-semibold mb-4">
                  {service.subtitle}
                </p>

                <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Deliverables Accordion Preview */}
              <div>
                <div className="pt-6 border-t border-[var(--border-color)]">
                  <p className="font-sora text-[11px] uppercase tracking-widest text-[var(--text-primary)] font-bold mb-3">
                    WHAT'S INCLUDED:
                  </p>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2 font-sans text-xs text-[var(--text-secondary)]">
                        <Check className="w-3.5 h-3.5 text-[var(--accent-1)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`mailto:ogunleyegoodluck244@gmail.com?subject=Book%20a%20Project%20-%20${encodeURIComponent(service.title)}`}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-8 flex items-center justify-between pt-4 text-xs font-sora font-bold uppercase tracking-wider text-[var(--accent-1)] hover:underline group-hover:translate-x-1 transition-transform"
                >
                  <span>BOOK THIS SERVICE</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
