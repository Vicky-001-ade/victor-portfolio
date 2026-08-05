import React, { useEffect, useRef } from 'react';
import { ArrowUp, Sun, Moon } from 'lucide-react';
import { ThemeMode } from '../types';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  theme,
  onToggleTheme,
  onScrollToTop,
}) => {
  const particlesCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = particlesCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = 200);

    const particles = Array.from({ length: 25 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.5 - 0.2, // drifting upwards
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.6 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }

        ctx.fillStyle = theme === 'dark' ? `rgba(199, 255, 61, ${p.alpha})` : `rgba(23, 63, 53, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <footer className="py-16 px-4 md:px-8 border-t border-[var(--border-color)] bg-[var(--bg-primary)] z-10 relative overflow-hidden">
      {/* Drifting Particles Canvas */}
      <canvas
        ref={particlesCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
      />

      {/* Warm Ambient Radial Illumination */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-radial from-[var(--accent-1)]/10 via-[var(--accent-2)]/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-10 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-10 border-b border-[var(--border-color)]">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-12 h-12 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] overflow-hidden p-1.5 flex items-center justify-center shrink-0 shadow-lg group-hover:border-[var(--accent-1)] transition-colors">
              <img
                src="https://res.cloudinary.com/tl7exdl8/image/upload/v1785841252/a7769b79-4ccc-44da-a5a4-2f7ff8a72547_yfvfn7.png"
                alt="Victor Studio Logo"
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="font-clash font-bold text-xl uppercase tracking-wider text-[var(--text-primary)] group-hover:text-[var(--accent-1)] transition-colors">
                VICTOR CREATIVE STUDIO
              </h3>
              <p className="font-sora text-xs text-[var(--text-secondary)] uppercase tracking-widest">
                Shopify Specialist & Digital Experience Designer
              </p>
            </div>
          </div>

          {/* Quick Actions: Back To Top & Theme */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              onClick={onToggleTheme}
              data-cursor="OPEN"
              className="p-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-1)] transition-colors flex items-center gap-2 font-sora text-xs uppercase shadow-md"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[var(--accent-1)]" /> : <Moon className="w-4 h-4 text-[var(--accent-1)]" />}
              <span className="hidden sm:inline font-bold">{theme === 'dark' ? 'LIGHT PERSONALITY' : 'DARK PERSONALITY'}</span>
            </button>

            <button
              onClick={onScrollToTop}
              data-cursor="OPEN"
              className="p-3 rounded-full bg-[var(--accent-1)] text-[var(--bg-primary)] font-bold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 font-sora text-xs uppercase shadow-lg shadow-[var(--accent-1)]/20"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline">BACK TO TOP</span>
            </button>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-sora text-xs text-[var(--text-secondary)]">
          <p>© 2026 VICTOR CREATIVE STUDIO. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="mailto:ogunleyegoodluck244@gmail.com" className="hover:text-[var(--accent-1)] transition-colors hover:underline underline-offset-4">EMAIL</a>
            <a href="https://wa.me/2349121595682" target="_blank" rel="noreferrer" className="hover:text-[var(--accent-1)] transition-colors hover:underline underline-offset-4">WHATSAPP</a>
            <a href="https://www.behance.net/victorglobal" target="_blank" rel="noreferrer" className="hover:text-[var(--accent-1)] transition-colors hover:underline underline-offset-4">BEHANCE</a>
            <a href="https://www.instagram.com/victorglobal244/" target="_blank" rel="noreferrer" className="hover:text-[var(--accent-1)] transition-colors hover:underline underline-offset-4">INSTAGRAM</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[var(--accent-1)] transition-colors hover:underline underline-offset-4">LINKEDIN</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
