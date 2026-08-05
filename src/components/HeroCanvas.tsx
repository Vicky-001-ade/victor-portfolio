import React, { useEffect, useRef } from 'react';
import { ThemeMode } from '../types';

interface HeroCanvasProps {
  theme: ThemeMode;
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = (canvas.width = window.innerWidth * dpr);
    let height = (canvas.height = window.innerHeight * dpr);

    // Mouse & Scroll tracking with smooth physics lerp
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;
    let mouseIdleTime = 0;

    let scrollY = window.scrollY * dpr;
    let targetScrollY = scrollY;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX * dpr;
      targetMouseY = e.clientY * dpr;
      mouseIdleTime = 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetMouseX = e.touches[0].clientX * dpr;
        targetMouseY = e.touches[0].clientY * dpr;
        mouseIdleTime = 0;
      }
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY * dpr;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth * dpr;
      height = canvas.height = window.innerHeight * dpr;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    // ------------------------------------------------------------------
    // 1. Large Blurred Aurora Light Blobs (#C7FF3D, Soft White, Pale Lime, Subtle Silver)
    // ------------------------------------------------------------------
    const auroraNodes = [
      {
        baseX: 0.20,
        baseY: 0.25,
        radius: 520,
        speedX: 0.0003,
        speedY: 0.0004,
        phase: 0,
        // Electric Lime #C7FF3D Primary Shimmer
        darkColor: ['rgba(199, 255, 61, 0.18)', 'rgba(199, 255, 61, 0.05)', 'rgba(199, 255, 61, 0)'],
        lightColor: ['rgba(199, 255, 61, 0.35)', 'rgba(232, 255, 153, 0.18)', 'rgba(235, 240, 245, 0)'],
      },
      {
        baseX: 0.78,
        baseY: 0.20,
        radius: 580,
        speedX: -0.00035,
        speedY: 0.0003,
        phase: Math.PI * 0.4,
        // Soft White & Pale Lime Frosted Light
        darkColor: ['rgba(139, 92, 246, 0.14)', 'rgba(139, 92, 246, 0.04)', 'rgba(139, 92, 246, 0)'],
        lightColor: ['rgba(255, 255, 255, 0.90)', 'rgba(232, 255, 153, 0.25)', 'rgba(235, 240, 245, 0)'],
      },
      {
        baseX: 0.45,
        baseY: 0.60,
        radius: 640,
        speedX: 0.00025,
        speedY: -0.00035,
        phase: Math.PI * 0.8,
        // Subtle Silver / Platinum & Soft Azure Diffused Light
        darkColor: ['rgba(85, 223, 255, 0.12)', 'rgba(85, 223, 255, 0.03)', 'rgba(85, 223, 255, 0)'],
        lightColor: ['rgba(226, 232, 240, 0.55)', 'rgba(255, 255, 255, 0.50)', 'rgba(235, 240, 245, 0)'],
      },
      {
        baseX: 0.88,
        baseY: 0.75,
        radius: 480,
        speedX: -0.0003,
        speedY: -0.00025,
        phase: Math.PI * 1.3,
        // Champagne Gold & Electric Lime
        darkColor: ['rgba(236, 72, 153, 0.09)', 'rgba(236, 72, 153, 0.02)', 'rgba(236, 72, 153, 0)'],
        lightColor: ['rgba(254, 243, 199, 0.45)', 'rgba(199, 255, 61, 0.15)', 'rgba(235, 240, 245, 0)'],
      },
      {
        baseX: 0.12,
        baseY: 0.82,
        radius: 540,
        speedX: 0.0004,
        speedY: 0.0002,
        phase: Math.PI * 1.7,
        // Pale Lime Aurora Glow
        darkColor: ['rgba(199, 255, 61, 0.12)', 'rgba(199, 255, 61, 0.03)', 'rgba(199, 255, 61, 0)'],
        lightColor: ['rgba(232, 255, 153, 0.38)', 'rgba(255, 255, 255, 0.60)', 'rgba(235, 240, 245, 0)'],
      },
    ];

    // ------------------------------------------------------------------
    // 2. Volumetric Lighting & Fog Rays
    // ------------------------------------------------------------------
    const volumetricRays = [
      { angle: -0.35, widthRatio: 0.45, speed: 0.00015, phase: 0 },
      { angle: -0.20, widthRatio: 0.35, speed: 0.00020, phase: Math.PI * 0.6 },
      { angle: -0.45, widthRatio: 0.50, speed: 0.00012, phase: Math.PI * 1.2 },
    ];

    // ------------------------------------------------------------------
    // 3. Floating Micro Particles with Depth Parallax
    // ------------------------------------------------------------------
    const numParticles = 60;
    const particles = Array.from({ length: numParticles }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 0.85 + 0.3, // Parallax depth factor
      size: (Math.random() * 2.4 + 0.8) * dpr,
      speedY: (Math.random() * 0.22 + 0.08) * dpr,
      speedX: (Math.random() - 0.5) * 0.12 * dpr,
      alpha: Math.random() * 0.45 + 0.25,
      twinkleSpeed: Math.random() * 0.025 + 0.01,
      twinklePhase: Math.random() * Math.PI * 2,
    }));

    // Pre-render Grain Texture to Canvas for Zero-Lag Performance
    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = 128 * dpr;
    grainCanvas.height = 128 * dpr;
    const grainCtx = grainCanvas.getContext('2d');
    if (grainCtx) {
      const imgData = grainCtx.createImageData(grainCanvas.width, grainCanvas.height);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const val = Math.random() * 255;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = Math.random() * 18 + 5; // Very subtle noise alpha
      }
      grainCtx.putImageData(imgData, 0, 0);
    }
    const grainPattern = ctx.createPattern(grainCanvas, 'repeat');

    let time = 0;

    // ------------------------------------------------------------------
    // Render Loop
    // ------------------------------------------------------------------
    const render = () => {
      time += 1;
      mouseIdleTime += 1;

      // Smooth lerp for mouse and scroll physics
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;
      scrollY += (targetScrollY - scrollY) * 0.05;

      const isDark = theme === 'dark';

      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Base background color
      ctx.fillStyle = isDark ? '#08090d' : '#ebf0f5';
      ctx.fillRect(0, 0, width, height);

      // Normalized coordinates
      const mouseNormX = (mouseX / width - 0.5);
      const mouseNormY = (mouseY / height - 0.5);
      const scrollOffset = scrollY * 0.2;

      // ------------------------------------------------------------------
      // LAYER 1: OVERLAPPING RADIAL AURORA BLOBS WITH PARALLAX
      // ------------------------------------------------------------------
      ctx.save();
      if (isDark) {
        ctx.globalCompositeOperation = 'screen';
      } else {
        // Soft multiply/overlay blending for realistic light beneath frosted glass
        ctx.globalCompositeOperation = 'source-over';
      }

      auroraNodes.forEach((node, idx) => {
        // Continuous Lissajous movement + scroll parallax
        const parallaxFactor = 0.1 + (idx % 3) * 0.08;
        const offsetX = Math.sin(time * node.speedX + node.phase) * width * 0.22 + mouseNormX * 70 * dpr;
        const offsetY =
          Math.cos(time * node.speedY + node.phase) * height * 0.18 +
          mouseNormY * 70 * dpr -
          scrollOffset * parallaxFactor;

        const cx = node.baseX * width + offsetX;
        const cy = node.baseY * height + offsetY;

        // Breathing pulsation radius
        const pulse = Math.sin(time * 0.0012 + node.phase) * 60 * dpr;
        const currentRadius = Math.max(10, node.radius * dpr + pulse);

        const radGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, currentRadius);
        const colors = isDark ? node.darkColor : node.lightColor;

        radGrad.addColorStop(0, colors[0]);
        radGrad.addColorStop(0.45, colors[1]);
        radGrad.addColorStop(1, colors[2]);

        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, currentRadius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // ------------------------------------------------------------------
      // LAYER 2: VOLUMETRIC LIGHTING BEAMS & DIFFUSED BLOOM
      // ------------------------------------------------------------------
      ctx.save();
      volumetricRays.forEach((ray) => {
        const rayAngle = ray.angle + Math.sin(time * ray.speed + ray.phase) * 0.05;
        const beamWidth = width * ray.widthRatio;

        ctx.save();
        ctx.translate(width * 0.2, -100 * dpr);
        ctx.rotate(rayAngle);

        const rayGrad = ctx.createLinearGradient(0, 0, 0, height * 1.5);
        if (isDark) {
          rayGrad.addColorStop(0, 'rgba(199, 255, 61, 0.04)');
          rayGrad.addColorStop(0.5, 'rgba(139, 92, 246, 0.02)');
          rayGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          rayGrad.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
          rayGrad.addColorStop(0.4, 'rgba(232, 255, 153, 0.12)');
          rayGrad.addColorStop(1, 'rgba(250, 250, 247, 0)');
        }

        ctx.fillStyle = rayGrad;
        ctx.fillRect(-beamWidth / 2, 0, beamWidth, height * 1.5);
        ctx.restore();
      });
      ctx.restore();

      // ------------------------------------------------------------------
      // LAYER 3: DYNAMIC CURSOR SPOTLIGHT WITH SOFT GLOW
      // ------------------------------------------------------------------
      ctx.save();
      const spotIdleX = mouseIdleTime > 120 ? Math.sin(time * 0.002) * 50 * dpr : 0;
      const spotIdleY = mouseIdleTime > 120 ? Math.cos(time * 0.002) * 40 * dpr : 0;
      const spotX = mouseX + spotIdleX;
      const spotY = mouseY + spotIdleY;
      const spotRadius = 420 * dpr;

      const spotGrad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, spotRadius);
      if (isDark) {
        spotGrad.addColorStop(0, 'rgba(199, 255, 61, 0.09)');
        spotGrad.addColorStop(0.4, 'rgba(139, 92, 246, 0.04)');
        spotGrad.addColorStop(1, 'rgba(8, 9, 13, 0)');
      } else {
        spotGrad.addColorStop(0, 'rgba(199, 255, 61, 0.16)');
        spotGrad.addColorStop(0.35, 'rgba(255, 255, 255, 0.65)');
        spotGrad.addColorStop(1, 'rgba(250, 250, 247, 0)');
      }

      ctx.fillStyle = spotGrad;
      ctx.beginPath();
      ctx.arc(spotX, spotY, spotRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // ------------------------------------------------------------------
      // LAYER 4: INVISIBLE TECHNICAL GRID PATTERN (3-5% OPACITY WITH BREATHING FADE)
      // ------------------------------------------------------------------
      ctx.save();
      const gridSize = 80 * dpr;
      // Grid opacity pulses smoothly between 3% and 5.5%
      const gridPulse = Math.sin(time * 0.001) * 0.01 + 0.04;
      const gridBaseOpacity = isDark ? 0.025 : gridPulse;
      const gridColor = isDark ? '255, 255, 255' : '18, 19, 26';

      // Grid scroll offset
      const gridYOffset = (scrollY * 0.05) % gridSize;

      // Draw vertical grid lines
      for (let x = 0; x < width; x += gridSize) {
        const distToSpot = Math.abs(x - spotX);
        let lineOpacity = gridBaseOpacity;
        if (distToSpot < spotRadius) {
          const factor = 1 - distToSpot / spotRadius;
          lineOpacity = gridBaseOpacity + factor * (isDark ? 0.07 : 0.04);
        }

        ctx.strokeStyle = `rgba(${gridColor}, ${lineOpacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw horizontal grid lines
      for (let y = -gridSize; y < height + gridSize; y += gridSize) {
        const renderY = y - gridYOffset;
        const distToSpot = Math.abs(renderY - spotY);
        let lineOpacity = gridBaseOpacity;
        if (distToSpot < spotRadius) {
          const factor = 1 - distToSpot / spotRadius;
          lineOpacity = gridBaseOpacity + factor * (isDark ? 0.07 : 0.04);
        }

        ctx.strokeStyle = `rgba(${gridColor}, ${lineOpacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, renderY);
        ctx.lineTo(width, renderY);
        ctx.stroke();
      }

      // Grid intersection dots near cursor
      const startX = Math.floor((spotX - spotRadius) / gridSize) * gridSize;
      const endX = Math.ceil((spotX + spotRadius) / gridSize) * gridSize;
      const startY = Math.floor((spotY - spotRadius) / gridSize) * gridSize;
      const endY = Math.ceil((spotY + spotRadius) / gridSize) * gridSize;

      for (let ix = startX; ix <= endX; ix += gridSize) {
        for (let iy = startY; iy <= endY; iy += gridSize) {
          const renderIy = iy - gridYOffset;
          const dx = ix - spotX;
          const dy = renderIy - spotY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < spotRadius * 0.7) {
            const alpha = (1 - dist / (spotRadius * 0.7)) * (isDark ? 0.30 : 0.25);
            ctx.fillStyle = `rgba(199, 255, 61, ${alpha})`;

            ctx.beginPath();
            ctx.arc(ix, renderIy, 2.0 * dpr, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();

      // ------------------------------------------------------------------
      // LAYER 5: CINEMATIC LIGHT SWEEP PASS (POLISHED GLASS / AUTOMOTIVE PAINT REFLECTION)
      // ------------------------------------------------------------------
      ctx.save();
      // Light sweep repeats smoothly every ~16 seconds
      const sweepCycle = (time * 0.00015) % 3.0;
      if (sweepCycle < 1.2) {
        const sweepProgress = sweepCycle / 1.2; // 0.0 to 1.0
        const sweepX = (sweepProgress * 2.2 - 0.6) * width;
        const sweepWidth = width * 0.45;

        const sweepGrad = ctx.createLinearGradient(sweepX, 0, sweepX + sweepWidth, height);
        if (isDark) {
          sweepGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          sweepGrad.addColorStop(0.45, 'rgba(199, 255, 61, 0.035)');
          sweepGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.06)');
          sweepGrad.addColorStop(0.55, 'rgba(199, 255, 61, 0.035)');
          sweepGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        } else {
          sweepGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          sweepGrad.addColorStop(0.45, 'rgba(232, 255, 153, 0.20)');
          sweepGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.45)');
          sweepGrad.addColorStop(0.55, 'rgba(199, 255, 61, 0.15)');
          sweepGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }

        ctx.fillStyle = sweepGrad;
        ctx.beginPath();
        ctx.moveTo(sweepX, 0);
        ctx.lineTo(sweepX + sweepWidth, 0);
        ctx.lineTo(sweepX + sweepWidth - width * 0.35, height);
        ctx.lineTo(sweepX - width * 0.35, height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // ------------------------------------------------------------------
      // LAYER 6: FLOATING DUST PARTICLES WITH PARALLAX & TWINKLE
      // ------------------------------------------------------------------
      ctx.save();
      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX + Math.sin(time * 0.001 + p.twinklePhase) * 0.12 * dpr;

        if (p.y < -20 * dpr) p.y = height + 20 * dpr;
        if (p.x < -20 * dpr) p.x = width + 20 * dpr;
        if (p.x > width + 20 * dpr) p.x = -20 * dpr;

        const renderX = p.x + mouseNormX * 60 * p.z * dpr;
        const renderY = p.y + mouseNormY * 60 * p.z * dpr - scrollOffset * p.z * 0.5;

        const currentAlpha = p.alpha * (0.65 + 0.35 * Math.sin(time * p.twinkleSpeed + p.twinklePhase));

        const particleColor = isDark
          ? `rgba(199, 255, 61, ${currentAlpha})`
          : `rgba(199, 255, 61, ${currentAlpha * 0.85})`;

        ctx.fillStyle = particleColor;
        ctx.beginPath();
        ctx.arc(renderX, renderY, p.size * p.z, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // ------------------------------------------------------------------
      // LAYER 7: SUBTLE TACTILE GRAIN / NOISE OVERLAY
      // ------------------------------------------------------------------
      if (grainPattern) {
        ctx.save();
        ctx.globalAlpha = isDark ? 0.035 : 0.045;
        ctx.fillStyle = grainPattern;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700 w-full h-full"
    />
  );
};
