import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, ExternalLink, CheckCircle, Smartphone, Monitor, ShoppingBag, Sparkles, Mail } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
}) => {
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-2xl p-4 md:p-8 flex justify-center"
      >
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 60, opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-3xl overflow-hidden shadow-2xl my-auto text-[var(--text-primary)]"
        >
          {/* Header Bar */}
          <div className="sticky top-0 z-30 flex items-center justify-between p-6 glass-panel border-b border-[var(--border-color)]">
            <div>
              <span className="font-sora text-[10px] font-bold uppercase tracking-widest text-[var(--accent-1)]">
                CASE STUDY — {project.category}
              </span>
              <h3 className="font-clash text-2xl md:text-3xl font-bold uppercase text-[var(--text-primary)]">
                {project.title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              {/* Viewport Toggle */}
              <div className="hidden sm:flex items-center p-1 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)]">
                <button
                  onClick={() => setDeviceView('desktop')}
                  className={`p-2 rounded-full transition-colors ${
                    deviceView === 'desktop' ? 'bg-[var(--accent-1)] text-[#08090d] font-bold' : 'text-[var(--text-secondary)]'
                  }`}
                  title="Desktop View"
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeviceView('mobile')}
                  className={`p-2 rounded-full transition-colors ${
                    deviceView === 'mobile' ? 'bg-[var(--accent-1)] text-[#08090d] font-bold' : 'text-[var(--text-secondary)]'
                  }`}
                  title="Mobile View"
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>

              {/* Close Modal Button */}
              <button
                onClick={onClose}
                data-cursor="OPEN"
                className="p-3 rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-1)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body Content */}
          <div className="p-6 md:p-10 space-y-12">
            {/* Main Visual Frame */}
            <div className="flex justify-center bg-[var(--bg-secondary)] rounded-2xl p-4 md:p-8 border border-[var(--border-color)] overflow-hidden">
              <div
                className={`transition-all duration-500 rounded-xl overflow-hidden shadow-2xl border border-[var(--border-color)] ${
                  deviceView === 'desktop' ? 'w-full aspect-[16/10]' : 'w-80 aspect-[9/16]'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Quick Metrics Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl glass-panel border border-[var(--border-color)] text-center"
                >
                  <span className="font-clash text-3xl font-bold text-[var(--accent-1)] block mb-1">
                    {metric.value}
                  </span>
                  <span className="font-sora text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Project Overview Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="border-b border-[var(--border-color)] pb-3">
                  <span className="font-sora text-[10px] text-[var(--text-secondary)] uppercase">CLIENT</span>
                  <p className="font-clash font-bold text-base text-[var(--text-primary)]">{project.client}</p>
                </div>
                <div className="border-b border-[var(--border-color)] pb-3">
                  <span className="font-sora text-[10px] text-[var(--text-secondary)] uppercase">INDUSTRY</span>
                  <p className="font-sans text-sm text-[var(--text-primary)]">{project.industry}</p>
                </div>
                <div className="border-b border-[var(--border-color)] pb-3">
                  <span className="font-sora text-[10px] text-[var(--text-secondary)] uppercase">YEAR</span>
                  <p className="font-sans text-sm text-[var(--text-primary)]">{project.year}</p>
                </div>
                <div className="flex flex-col gap-2.5 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent-1)] text-[var(--bg-primary)] font-sora text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                    >
                      <span>LAUNCH LIVE SITE</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={`mailto:ogunleyegoodluck244@gmail.com?subject=Book%20a%20Project%20-%20Inspired%20by%20${encodeURIComponent(project.title)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] font-sora text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <Mail className="w-4 h-4 text-[var(--accent-1)]" />
                    <span>BOOK A SIMILAR PROJECT</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-2 space-y-6 font-sans leading-relaxed text-[var(--text-secondary)]">
                <div>
                  <h4 className="font-clash text-xl font-bold uppercase text-[var(--text-primary)] mb-2">
                    THE CHALLENGE
                  </h4>
                  <p className="text-sm">{project.challenge}</p>
                </div>

                <div>
                  <h4 className="font-clash text-xl font-bold uppercase text-[var(--text-primary)] mb-2">
                    THE SOLUTION & ARCHITECTURE
                  </h4>
                  <p className="text-sm">{project.solution}</p>
                </div>
              </div>
            </div>

            {/* Shopify Features Engineered */}
            <div>
              <h4 className="font-clash text-xl font-bold uppercase text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[var(--accent-1)]" />
                <span>SHOPIFY FEATURES ENGINEERED</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.shopifyFeatures.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center gap-3 font-sora text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <CheckCircle className="w-4 h-4 text-[var(--accent-1)] shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Image Gallery */}
            {project.secondaryImages && project.secondaryImages.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.secondaryImages.map((imgUrl, iIdx) => (
                  <div key={iIdx} className="rounded-2xl overflow-hidden border border-[var(--border-color)] aspect-video">
                    <img
                      src={imgUrl}
                      alt={`${project.title} detail ${iIdx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Next Project Footer Switcher */}
            <div className="pt-8 border-t border-[var(--border-color)] flex items-center justify-between">
              <span className="font-sora text-xs text-[var(--text-secondary)] uppercase">NEXT CASE STUDY</span>
              <button
                onClick={() => onSelectProject(nextProject)}
                data-cursor="OPEN"
                className="group flex items-center gap-3 font-clash text-lg md:text-xl font-bold uppercase text-[var(--accent-1)] hover:underline"
              >
                <span>{nextProject.title}</span>
                <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
