import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [showFullTitle, setShowFullTitle] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowFullTitle(true), 200);
          setTimeout(() => setIsFinished(true), 1200);
          setTimeout(() => onComplete(), 1700);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#08090D] text-[#F5F3EE] p-8 md:p-16 select-none"
        >
          {/* Top Brand Monogram Tag */}
          <div className="w-full flex justify-between items-center text-xs font-sora uppercase tracking-widest text-[#A7ABB5]">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C7FF3D] animate-ping" />
              VICTOR STUDIO
            </span>
            <span>2026 EDITION</span>
          </div>

          {/* Center Monogram / Full Title Reveal */}
          <div className="flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ scale: 0.85, rotateY: 18, opacity: 0 }}
              animate={{ scale: 1, rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.215, 0.61, 0.355, 1] }}
              className="relative mb-6 group"
            >
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border border-[#C7FF3D]/40 flex items-center justify-center bg-[#101218]/90 backdrop-blur-xl shadow-2xl shadow-[#C7FF3D]/15 p-5 overflow-hidden relative">
                {/* Metallic Reflection Sweep */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shine pointer-events-none" />
                <img
                  src="https://res.cloudinary.com/tl7exdl8/image/upload/v1785841252/a7769b79-4ccc-44da-a5a4-2f7ff8a72547_yfvfn7.png"
                  alt="Victor Studio Logo"
                  className="max-w-full max-h-full object-contain filter drop-shadow-[0_0_12px_rgba(199,255,61,0.2)]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            <div className="h-12 overflow-hidden">
              <AnimatePresence mode="wait">
                {!showFullTitle ? (
                  <motion.p
                    key="monogram-text"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="font-syne text-xl md:text-2xl font-bold tracking-widest uppercase text-[#F5F3EE]"
                  >
                    SHOPIFY & DIGITAL DESIGN
                  </motion.p>
                ) : (
                  <motion.p
                    key="full-text"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="font-syne text-2xl md:text-3xl font-extrabold tracking-wider uppercase text-[#C7FF3D]"
                  >
                    VICTOR CREATIVE STUDIO
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="w-full max-w-md flex flex-col gap-3">
            <div className="flex justify-between items-center font-sora text-sm text-[#A7ABB5]">
              <span className="tracking-widest uppercase text-xs">LOADING EXPERIENCE</span>
              <span className="font-syne text-lg font-bold text-[#C7FF3D]">
                {progress < 10 ? `0${progress}` : progress}%
              </span>
            </div>
            <div className="w-full h-1 bg-[#101218] rounded-full overflow-hidden border border-[#171A22]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#C7FF3D] to-[#55DFFF]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
