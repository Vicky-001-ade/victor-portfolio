import React, { useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { Testimonial } from '../types';
import { Quote, Star, Sparkles, CheckCircle2, TrendingUp } from 'lucide-react';

interface Review3DCardProps {
  testimonial: Testimonial;
  isActive?: boolean;
  compact?: boolean;
  onClick?: () => void;
}

export const Review3DCard: React.FC<Review3DCardProps> = ({
  testimonial,
  isActive = false,
  compact = false,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // States for 3D Specular Glare / Reflection tracking
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Motion Springs for 3D tilt response
  const springConfig = { damping: 22, stiffness: 220, mass: 0.5 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  // Transform mouse offsets (-0.5 to 0.5) into 3D Rotation Angles (-14deg to +14deg)
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [14, -14]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-14, 14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const normX = (e.clientX - rect.left) / width - 0.5;
    const normY = (e.clientY - rect.top) / height - 0.5;

    mouseX.set(normX);
    mouseY.set(normY);

    const glareX = ((e.clientX - rect.left) / width) * 100;
    const glareY = ((e.clientY - rect.top) / height) * 100;

    setGlarePos({ x: glareX, y: glareY, opacity: 0.45 });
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
    <div className="perspective-1200 relative w-full h-full select-none">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        data-cursor="VIEW"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: compact ? 1.03 : 1.02 }}
        transition={{ scale: { duration: 0.3 } }}
        className={`group relative rounded-3xl overflow-hidden glass-panel border transition-all duration-400 cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-[var(--accent-1)]/20 ${
          isActive
            ? 'border-[var(--accent-1)] bg-[var(--bg-surface)]'
            : 'border-[var(--border-color)] hover:border-[var(--accent-1)] bg-[var(--bg-secondary)]'
        } ${compact ? 'p-6 sm:p-8 min-w-[340px] sm:min-w-[420px] max-w-[460px]' : 'p-8 sm:p-12 md:p-14'}`}
      >
        {/* Dynamic 3D Specular Light Glare Layer */}
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-500 rounded-3xl"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(550px circle at ${glarePos.x}% ${glarePos.y}%, rgba(199, 255, 61, 0.30), rgba(255, 255, 255, 0.15) 35%, transparent 80%)`,
          }}
        />

        {/* 3D Glowing Edge Highlight Border */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none border border-transparent group-hover:border-[var(--accent-1)]/80 transition-colors duration-500 z-20" />

        {/* Floating 3D Watermark Quote Icon */}
        <div
          className="absolute -top-4 -right-4 transition-transform duration-500 pointer-events-none opacity-15 group-hover:opacity-30 text-[var(--accent-1)]"
          style={{ transform: isHovered ? 'translateZ(30px) rotate(-10deg)' : 'translateZ(0px)' }}
        >
          <Quote className={compact ? 'w-24 h-24' : 'w-36 h-36'} />
        </div>

        {/* Card Content with 3D Depth Layers */}
        <div className="relative z-10 flex flex-col justify-between h-full space-y-6" style={{ transformStyle: 'preserve-3d' }}>
          
          {/* Top Row: Stars Rating & Verified Client Tag */}
          <div
            className="flex items-center justify-between transition-transform duration-300"
            style={{ transform: isHovered ? 'translateZ(25px)' : 'translateZ(0px)' }}
          >
            <div className="flex items-center gap-1 text-[var(--accent-1)]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current drop-shadow-[0_2px_8px_rgba(199,255,61,0.5)]" />
              ))}
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-1)]/15 border border-[var(--accent-1)]/30 font-sora text-[10px] font-bold text-[var(--accent-1)] uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-1)]" />
              <span>VERIFIED REVIEW</span>
            </div>
          </div>

          {/* Review Quote Body */}
          <blockquote
            className={`font-sans font-semibold text-[var(--text-primary)] leading-snug tracking-tight transition-transform duration-300 ${
              compact ? 'text-base sm:text-lg line-clamp-4' : 'text-xl sm:text-2xl md:text-3xl'
            }`}
            style={{ transform: isHovered ? 'translateZ(35px)' : 'translateZ(0px)' }}
          >
            "{testimonial.quote}"
          </blockquote>

          {/* Bottom Row: Client Avatar, Role, and 3D Metric Badge */}
          <div
            className="pt-4 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-4 transition-transform duration-300"
            style={{ transform: isHovered ? 'translateZ(45px)' : 'translateZ(0px)' }}
          >
            <div className="flex items-center gap-4">
              {/* Avatar with 3D Elevation */}
              <div
                className="relative transition-transform duration-300"
                style={{ transform: isHovered ? 'scale(1.1) translateZ(20px)' : 'scale(1)' }}
              >
                <img
                  src={testimonial.avatar}
                  alt={testimonial.clientName}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[var(--accent-1)] shadow-lg shadow-[var(--accent-1)]/20"
                />
                <span className="absolute -bottom-1 -right-1 p-1 rounded-full bg-[var(--accent-1)] text-[#08090d]">
                  <Sparkles className="w-2.5 h-2.5" />
                </span>
              </div>

              <div>
                <h4 className="font-clash font-bold text-base sm:text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-1)] transition-colors">
                  {testimonial.clientName}
                </h4>
                <p className="font-sora text-xs text-[var(--text-secondary)] font-medium">
                  {testimonial.role},{' '}
                  <span className="text-[var(--text-primary)] font-semibold">{testimonial.company}</span>
                </p>
              </div>
            </div>

            {/* Metric Badge */}
            <div
              className="px-4 py-2.5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] group-hover:border-[var(--accent-1)]/60 transition-colors flex items-center gap-2 shadow-inner"
              style={{ transform: isHovered ? 'translateZ(15px)' : 'translateZ(0px)' }}
            >
              <TrendingUp className="w-4 h-4 text-[var(--accent-1)]" />
              <div>
                <span className="font-clash font-bold text-sm sm:text-base text-[var(--accent-1)] block leading-none">
                  {testimonial.metric}
                </span>
                <span className="font-sora text-[9px] uppercase tracking-wider text-[var(--text-secondary)] font-bold">
                  VERIFIED IMPACT
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
