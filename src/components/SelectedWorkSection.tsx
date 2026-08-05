import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { CaseStudyModal } from './CaseStudyModal';
import { Portfolio3DCard } from './Portfolio3DCard';
import { ArrowUpRight, Filter, Sparkles, Eye } from 'lucide-react';

export const SelectedWorkSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['All', 'Shopify Store', 'UI/UX & Shopify', 'Creative Digital Experience'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Header Tag */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-3 font-sora text-xs uppercase tracking-widest text-[var(--accent-1)] font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-1)]" />
            <span>FEATURED CASE STUDIES</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="font-clash text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-[var(--text-primary)] tracking-tight flex items-center gap-2 flex-wrap"
          >
            <motion.span
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              SELECTED
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="gradient-text-futuristic"
            >
              WORK.
            </motion.span>
          </motion.h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 bg-[var(--bg-secondary)] p-1.5 rounded-full border border-[var(--border-color)]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              data-cursor="OPEN"
              className={`px-4 py-2 rounded-full font-sora text-xs uppercase tracking-wider transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-[var(--accent-1)] text-[#08090d] font-bold shadow-md'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Portfolio Grid */}
      <div className="space-y-12">
        {filteredProjects.map((project, idx) => (
          <Portfolio3DCard
            key={project.id}
            project={project}
            isEven={idx % 2 === 0}
            idx={idx}
            onSelect={(proj) => setActiveProject(proj)}
          />
        ))}
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectProject={(proj) => setActiveProject(proj)}
        allProjects={PROJECTS_DATA}
      />
    </section>
  );
};
