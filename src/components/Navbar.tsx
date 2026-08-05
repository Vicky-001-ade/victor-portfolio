import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  activeSection,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 pt-4 md:pt-6 transition-all duration-500">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-6xl rounded-2xl glass-panel transition-all duration-300 flex items-center justify-between px-5 md:px-7 ${
            scrolled ? 'py-3 md:py-3.5 shadow-xl shadow-black/10 backdrop-blur-xl' : 'py-4 md:py-5'
          }`}
        >
          {/* Logo Monogram */}
          <button
            onClick={() => handleNavClick('hero')}
            data-cursor="OPEN"
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] overflow-hidden p-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0">
              <img
                src="https://res.cloudinary.com/tl7exdl8/image/upload/v1785841252/a7769b79-4ccc-44da-a5a4-2f7ff8a72547_yfvfn7.png"
                alt="Victor Studio Logo"
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-clash font-bold text-sm md:text-base tracking-wider uppercase text-[var(--text-primary)] leading-tight group-hover:text-[var(--accent-1)] transition-colors">
                VICTOR
              </span>
              <span className="font-sora text-[9px] md:text-[10px] tracking-widest text-[var(--text-secondary)] uppercase">
                STUDIO
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 bg-[var(--bg-primary)]/40 p-1.5 rounded-full border border-[var(--border-color)]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  data-cursor="OPEN"
                  className={`relative px-4 py-2 rounded-full font-sora text-xs uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? 'text-[#08090d] font-bold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-[var(--accent-1)] rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Actions: Theme Switcher & Let's Talk CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              data-cursor="OPEN"
              aria-label="Toggle Light/Dark Theme"
              className="relative p-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-1)] transition-colors duration-300 flex items-center justify-center group"
            >
              <AnimatePresence mode="wait">
                {theme === 'dark' ? (
                  <motion.div
                    key="dark"
                    initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.5, rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-1.5 text-xs font-sora tracking-widest px-1"
                  >
                    <Sun className="w-4 h-4 text-[var(--accent-1)] group-hover:rotate-45 transition-transform" />
                    <span className="hidden lg:inline text-[11px] uppercase font-bold text-[var(--accent-1)]">
                      LIGHT
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="light"
                    initial={{ scale: 0.5, rotate: 90, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.5, rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-1.5 text-xs font-sora tracking-widest px-1"
                  >
                    <Moon className="w-4 h-4 text-[var(--accent-1)] group-hover:-rotate-12 transition-transform" />
                    <span className="hidden lg:inline text-[11px] uppercase font-bold text-[var(--accent-1)]">
                      DARK
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* Desktop CTA */}
            <button
              onClick={() => handleNavClick('contact')}
              data-cursor="OPEN"
              className="hidden lg:flex items-center gap-2 px-4.5 py-2.5 rounded-full bg-[var(--accent-1)] text-[#08090d] font-sora text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all hover:scale-105 active:scale-95 shadow-md shadow-[var(--accent-1)]/20 shimmer-hover"
            >
              <span>LET'S TALK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-cursor="OPEN"
              className="md:hidden p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-primary)]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[var(--bg-primary)]/95 backdrop-blur-2xl md:hidden pt-28 px-6 flex flex-col justify-between pb-12"
          >
            <div className="flex flex-col gap-6">
              <span className="font-sora text-xs uppercase tracking-widest text-[var(--accent-1)]">
                NAVIGATION
              </span>
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  onClick={() => handleNavClick(item.id)}
                  className="text-left font-syne text-3xl font-bold uppercase text-[var(--text-primary)] hover:text-[var(--accent-1)] transition-colors flex items-center justify-between border-b border-[var(--border-color)] pb-4"
                >
                  <span>{item.label}</span>
                  <span className="font-sora text-sm text-[var(--text-secondary)] font-normal">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-4 rounded-xl bg-[var(--accent-1)] text-[#08090d] font-sora font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 shimmer-hover"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <div className="flex justify-between items-center text-xs font-sora text-[var(--text-secondary)]">
                <span>VICTOR CREATIVE STUDIO</span>
                <span>© 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
