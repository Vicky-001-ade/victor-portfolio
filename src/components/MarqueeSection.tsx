import React, { useEffect, useState } from 'react';

export const MarqueeSection: React.FC = () => {
  const [scrollDir, setScrollDir] = useState<'left' | 'right'>('left');

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateScrollDir = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setScrollDir('left');
      } else if (currentScrollY < lastScrollY) {
        setScrollDir('right');
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', updateScrollDir, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollDir);
  }, []);

  const items = [
    'SHOPIFY DESIGN',
    'UI/UX DESIGN',
    'E-COMMERCE EXPERIENCES',
    'DIGITAL STRATEGY',
    'CUSTOM LIQUID THEMES',
    'CONVERSION OPTIMIZATION',
    'AWARDS LEVEL MOTION',
  ];

  return (
    <div className="relative py-10 my-16 bg-[var(--bg-secondary)] border-y border-[var(--border-color)] overflow-hidden select-none">
      <div
        className={`flex whitespace-nowrap gap-12 font-clash font-bold text-lg sm:text-xl md:text-2xl uppercase tracking-wider text-[var(--text-primary)] ${
          scrollDir === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
        style={{
          display: 'inline-flex',
          animation: `marquee 25s linear infinite ${scrollDir === 'right' ? 'reverse' : ''}`
        }}
      >
        {[...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-12">
            <span className="hover:text-[var(--accent-1)] transition-colors cursor-default">
              {text}
            </span>
            <span className="w-3 h-3 rounded-full bg-[var(--accent-1)] inline-block shadow-sm shadow-[var(--accent-1)]" />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
};
