import React, { useEffect, useState, useRef } from 'react';

interface CustomCursorProps {
  theme?: string;
}

export const CustomCursor: React.FC<CustomCursorProps> = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'view' | 'open' | 'drag'>('default');
  const [cursorText, setCursorText] = useState('');
  const [isMouseDown, setIsMouseDown] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isVisible = useRef(false);

  useEffect(() => {
    // Disable custom cursor on touch devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isTouch) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    return () => {
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      if (!isVisible.current) {
        isVisible.current = true;
        ringPos.current = { x: e.clientX, y: e.clientY };
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onMouseDown = () => setIsMouseDown(true);
    const onMouseUp = () => setIsMouseDown(false);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;

      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor') || 'hover';
        setCursorVariant(type as any);

        if (type === 'VIEW') setCursorText('VIEW');
        else if (type === 'OPEN') setCursorText('OPEN');
        else if (type === 'DRAG') setCursorText('DRAG');
        else setCursorText('');
      } else if (target.closest('button, a, input, select, textarea, [role="button"]')) {
        setCursorVariant('hover');
        setCursorText('');
      } else {
        setCursorVariant('default');
        setCursorText('');
      }
    };

    const onMouseLeave = () => {
      isVisible.current = false;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);

    // Smooth lerp loop for the trailing ring
    let animFrameId: number;
    const render = () => {
      animFrameId = requestAnimationFrame(render);

      // Lerp factor for smooth liquid movement
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.25;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.25;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isHovered = cursorVariant !== 'default';
  const isViewOrOpen = cursorVariant === 'view' || cursorVariant === 'open' || cursorVariant === 'drag';

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Outer Smooth Trailing Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border border-[var(--accent-1)] transition-all duration-300 ease-out pointer-events-none ${
          isMouseDown
            ? 'w-6 h-6 bg-[var(--accent-1)]/20 border-opacity-80 scale-90'
            : isViewOrOpen
            ? 'w-14 h-14 bg-[var(--accent-1)]/15 border-[var(--accent-1)] scale-100'
            : isHovered
            ? 'w-10 h-10 bg-[var(--accent-1)]/10 border-[var(--accent-1)] scale-100'
            : 'w-7 h-7 border-[var(--accent-1)]/60 bg-transparent'
        }`}
      />

      {/* Small Central Solid Precision Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full bg-[var(--accent-1)] shadow-md shadow-[var(--accent-1)]/50 transition-transform duration-150 ease-out pointer-events-none ${
          isMouseDown
            ? 'w-2 h-2 scale-125'
            : isViewOrOpen
            ? 'w-2.5 h-2.5 bg-[#08090d]'
            : isHovered
            ? 'w-3 h-3'
            : 'w-2 h-2'
        }`}
      />

      {/* Floating Holographic Text Badge for VIEW / OPEN actions */}
      {cursorText && (
        <div
          className="fixed pointer-events-none z-[10000] font-sora font-extrabold text-[9px] tracking-widest uppercase text-[#08090d] bg-[var(--accent-1)] px-2 py-0.5 rounded-full shadow-lg shadow-[var(--accent-1)]/30 border border-white/40 transition-all duration-200"
          style={{
            transform: `translate3d(${mousePos.current.x}px, ${mousePos.current.y - 28}px, 0) translate(-50%, -100%)`,
          }}
        >
          {cursorText}
        </div>
      )}
    </div>
  );
};
