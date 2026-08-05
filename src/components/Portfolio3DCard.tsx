import React, { useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { Project } from '../types';
import { ArrowUpRight, Eye, Sparkles, Layers } from 'lucide-react';

interface Portfolio3DCardProps {
  project: Project;
  isEven: boolean;
  onSelect: (project: Project) => void;
  idx: number;
}

export const Portfolio3DCard: React.FC<Portfolio3DCardProps> = ({
  project,
  isEven,
  onSelect,
  idx,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // States for 3D Specular Glare / Reflection tracking
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Motion Springs for buttery 3D tilt response
  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  // Transform mouse offsets (-1 to 1) into 3D Rotation Angles (-12deg to +12deg)
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);

  // Handle Mouse Move over the 3D card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate normalized offset from card center (-0.5 to 0.5)
    const normX = (e.clientX - rect.left) / width - 0.5;
    const normY = (e.clientY - rect.top) / height - 0.5;

    mouseX.set(normX);
    mouseY.set(normY);

    // Specular glare position percentages (0% to 100%)
    const glareX = ((e.clientX - rect.left) / width) * 100;
    const glareY = ((e.clientY - rect.top) / height) * 100;

    setGlarePos({ x: glareX, y: glareY, opacity: 0.4 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: idx * 0.1 }}
      className="perspective-1200 relative w-full my-8"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(project)}
        data-cursor="VIEW"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ scale: { duration: 0.3 } }}
        className="group relative rounded-3xl overflow-hidden glass-panel border border-[var(--border-color)] hover:border-[var(--accent-1)] transition-all duration-300 cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-[var(--accent-1)]/15 bg-[var(--bg-surface)]"
      >
        {/* Dynamic 3D Specular Light Glare Layer */}
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-500 rounded-3xl"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(600px circle at ${glarePos.x}% ${glarePos.y}%, rgba(199, 255, 61, 0.25), rgba(255, 255, 255, 0.15) 30%, transparent 80%)`,
          }}
        />

        {/* 3D Glowing Edge Highlight Border */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none border border-transparent group-hover:border-[var(--accent-1)]/80 transition-colors duration-500 z-20" />

        <div className={`grid grid-cols-1 lg:grid-cols-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
          {/* Image Mockup Side with Enhanced 3D Parallax Depth */}
          <div
            className={`lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)] rounded-t-3xl lg:rounded-t-none ${
              isEven ? 'lg:rounded-l-3xl' : 'lg:order-2 lg:rounded-r-3xl'
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Base Image with 3D Zoom and Tilt Depth */}
            <div className="w-full h-full overflow-hidden relative" style={{ transform: 'translateZ(15px)' }}>
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 brightness-95 group-hover:brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500" />
            </div>

            {/* Floating 3D Year & Category Tag (Pops Forward) */}
            <div
              className="absolute top-6 left-6 px-4 py-1.5 rounded-full glass-panel border border-white/30 font-sora text-[10px] font-bold text-white tracking-widest uppercase shadow-xl transition-transform duration-300 group-hover:translate-z-30"
              style={{ transform: isHovered ? 'translateZ(35px)' : 'translateZ(10px)' }}
            >
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-1)] animate-ping" />
                {project.year} • {project.category}
              </span>
            </div>

            {/* Floating 3D Interactive Holographic Eye Badge (Floats High on Hover) */}
            <div
              className="absolute bottom-6 right-6 p-4 rounded-full bg-[var(--accent-1)] text-[#08090d] opacity-0 group-hover:opacity-100 transition-all duration-400 scale-75 group-hover:scale-100 flex items-center gap-2 font-sora text-xs font-extrabold uppercase shadow-2xl shadow-[var(--accent-1)]/40 z-30"
              style={{ transform: isHovered ? 'translateZ(55px)' : 'translateZ(0px)' }}
            >
              <Eye className="w-4 h-4" />
              <span>EXPLORE CASE STUDY</span>
            </div>

            {/* Subtle 3D Wireframe Overlay Pattern on Hover */}
            <div
              className="absolute inset-0 bg-[radial-gradient(#c7ff3d_1px,transparent_1px)] [background-size:16px_16px] opacity-0 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
              style={{ transform: 'translateZ(20px)' }}
            />
          </div>

          {/* Content Side with 3D Floating Typography */}
          <div
            className={`lg:col-span-5 p-8 lg:p-12 space-y-6 ${isEven ? '' : 'lg:order-1'}`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Header info popping out in 3D */}
            <div
              className="flex items-center justify-between border-b border-[var(--border-color)] pb-4 transition-transform duration-300"
              style={{ transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)' }}
            >
              <span className="font-sora text-xs font-bold uppercase tracking-widest text-[var(--accent-1)] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-1)]" />
                {project.client}
              </span>
              <span className="font-sora text-xs text-[var(--text-secondary)] font-medium">
                {project.industry}
              </span>
            </div>

            {/* Title with 3D Depth */}
            <h3
              className="font-clash text-2xl sm:text-3xl lg:text-4xl font-bold uppercase text-[var(--text-primary)] group-hover:text-[var(--accent-1)] transition-all duration-300 tracking-tight"
              style={{ transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)' }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p
              className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed transition-transform duration-300"
              style={{ transform: isHovered ? 'translateZ(15px)' : 'translateZ(0px)' }}
            >
              {project.description}
            </p>

            {/* Metrics Badges floating in 3D space */}
            <div
              className="grid grid-cols-2 gap-3 pt-2 transition-transform duration-300"
              style={{ transform: isHovered ? 'translateZ(25px)' : 'translateZ(0px)' }}
            >
              {project.metrics.slice(0, 2).map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] group-hover:border-[var(--accent-1)]/40 transition-colors shadow-sm"
                >
                  <span className="font-clash text-xl font-bold text-[var(--accent-1)] block">
                    {m.value}
                  </span>
                  <span className="font-sora text-[10px] uppercase text-[var(--text-secondary)] font-semibold">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Action CTA Link */}
            <div
              className="pt-4 flex items-center gap-2 font-sora text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] group-hover:text-[var(--accent-1)] transition-all duration-300"
              style={{ transform: isHovered ? 'translateZ(35px)' : 'translateZ(0px)' }}
            >
              <span>VIEW FULL CASE STUDY</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 text-[var(--accent-1)]" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
