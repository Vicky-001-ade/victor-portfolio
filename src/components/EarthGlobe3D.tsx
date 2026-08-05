import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { Compass, Sparkles, Navigation, Activity } from 'lucide-react';
import { ThemeMode } from '../types';

interface EarthGlobe3DProps {
  theme?: ThemeMode;
  onExploreWork?: () => void;
}

export const EarthGlobe3D: React.FC<EarthGlobe3DProps> = ({ theme = 'dark' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  // States
  const [cursorPhysicsEnabled, setCursorPhysicsEnabled] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Refs for animation loop without state re-render lag
  const cursorPhysicsRef = useRef<boolean>(true);
  const autoRotateRef = useRef<boolean>(true);

  // Mouse tracking physics refs
  const targetPhysPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentPhysPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const targetPhysRotRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentPhysRotRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Sync refs with state
  useEffect(() => {
    cursorPhysicsRef.current = cursorPhysicsEnabled;
  }, [cursorPhysicsEnabled]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  // Generate High-Res Procedural Earth Texture
  const createEarthTexture = (): THREE.CanvasTexture => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    if (!ctx) return new THREE.CanvasTexture(canvas);

    // Deep Ocean Canvas Base
    ctx.fillStyle = '#080b12';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Latitude & Longitude Technical Mesh
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Stylized High-Tech Continents
    ctx.fillStyle = 'rgba(30, 41, 59, 0.88)';
    ctx.strokeStyle = '#C7FF3D';
    ctx.lineWidth = 1.5;

    const drawContinent = (pathPoints: [number, number][]) => {
      ctx.beginPath();
      pathPoints.forEach(([xPct, yPct], i) => {
        const px = (xPct / 100) * canvas.width;
        const py = (yPct / 100) * canvas.height;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    // Continental outlines
    drawContinent([[15, 18], [28, 15], [38, 22], [42, 32], [32, 42], [24, 48], [18, 38], [12, 30]]); // N America
    drawContinent([[28, 52], [38, 55], [42, 68], [34, 88], [28, 80], [24, 62]]); // S America
    drawContinent([[46, 18], [58, 16], [62, 28], [54, 38], [48, 32]]); // Europe
    drawContinent([[44, 40], [60, 38], [68, 52], [58, 80], [48, 75], [42, 54]]); // Africa
    drawContinent([[60, 16], [82, 14], [92, 28], [88, 48], [74, 52], [62, 35]]); // Asia
    drawContinent([[78, 62], [90, 64], [88, 82], [76, 78]]); // Australia

    // Luminous City Nodes (Night Lights)
    for (let i = 0; i < 750; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 2.2 + 0.6;
      const opacity = Math.random() * 0.85 + 0.15;

      ctx.fillStyle = `rgba(199, 255, 61, ${opacity})`;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  };

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    const width = mountEl.clientWidth || 400;
    const height = mountEl.clientHeight || 500;

    // Scene setup
    const scene = new THREE.Scene();
    // Adjusted FOV and camera position so the full globe + atmosphere + outer running rings fit boldly without any clipping
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 1000);
    camera.position.z = 5.8;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    mountEl.appendChild(renderer.domElement);

    // Main Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Globe Radius optimized for full bold display
    const radius = 1.35;

    // 1. Core Earth Sphere
    const earthGeo = new THREE.SphereGeometry(radius, 64, 64);
    const earthTex = createEarthTexture();
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.6,
      metalness: 0.25,
      emissive: new THREE.Color('#0a1120'),
      emissiveIntensity: 0.5,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // 2. Wireframe Overlay
    const wireGeo = new THREE.SphereGeometry(radius * 1.003, 36, 36);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#C7FF3D'),
      wireframe: true,
      transparent: true,
      opacity: 0.07,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // 3. Atmosphere Outer Glow
    const atmosGeo = new THREE.SphereGeometry(radius * 1.16, 48, 48);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0, 0, 1.0)), 2.8);
          gl_FragColor = vec4(0.78, 1.0, 0.24, intensity * 0.6);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosMesh);

    // 4. Primary Orbital Running Ring (#C7FF3D Electric Lime)
    const ring1Geo = new THREE.RingGeometry(radius * 1.35, radius * 1.38, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#C7FF3D'),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Mesh.rotation.x = Math.PI / 3.2;
    ring1Mesh.rotation.y = Math.PI / 8;
    globeGroup.add(ring1Mesh);

    // 5. Secondary Outer Counter-Rotating Ring (#38BDF8 Azure)
    const ring2Geo = new THREE.RingGeometry(radius * 1.58, radius * 1.60, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#38BDF8'),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.3,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.x = -Math.PI / 4;
    ring2Mesh.rotation.y = -Math.PI / 6;
    globeGroup.add(ring2Mesh);

    // 6. Orbiting Satellite Beads (Nodes traveling around the rings)
    const satGeo = new THREE.SphereGeometry(0.05, 16, 16);
    const satMat1 = new THREE.MeshBasicMaterial({ color: new THREE.Color('#C7FF3D') });
    const satMat2 = new THREE.MeshBasicMaterial({ color: new THREE.Color('#38BDF8') });

    const satellite1 = new THREE.Mesh(satGeo, satMat1);
    const satellite2 = new THREE.Mesh(satGeo, satMat2);
    globeGroup.add(satellite1);
    globeGroup.add(satellite2);

    // 7. Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xc7ff3d, 2.8);
    dirLight1.position.set(5, 4, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 2.0);
    dirLight2.position.set(-5, -3, -3);
    scene.add(dirLight2);

    // Mouse Move Event Listener for Container Physical Movement
    const container = containerRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Normalized coordinates (-1 to 1) relative to container center
      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;

      // Physical displacement and rotation tilt targets
      targetPhysPosRef.current = {
        x: nx * 0.35,
        y: -ny * 0.28,
      };

      targetPhysRotRef.current = {
        x: ny * 0.45,
        y: nx * 0.65,
      };
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => {
      setIsHovered(false);
      targetPhysPosRef.current = { x: 0, y: 0 };
      targetPhysRotRef.current = { x: 0, y: 0 };
    };

    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    // Window Resize Handler
    const handleResize = () => {
      if (!mountEl) return;
      const w = mountEl.clientWidth;
      const h = mountEl.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Render Animation Loop
    let animFrameId: number;
    const clock = new THREE.Clock();
    let baseRotationY = 0;

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Continuous Auto-Rotation
      if (autoRotateRef.current) {
        baseRotationY += 0.0035;
      }

      // Physics Interpolation (Lerp)
      const lerpSpeed = 0.07;

      if (cursorPhysicsRef.current) {
        currentPhysPosRef.current.x += (targetPhysPosRef.current.x - currentPhysPosRef.current.x) * lerpSpeed;
        currentPhysPosRef.current.y += (targetPhysPosRef.current.y - currentPhysPosRef.current.y) * lerpSpeed;

        currentPhysRotRef.current.x += (targetPhysRotRef.current.x - currentPhysRotRef.current.x) * lerpSpeed;
        currentPhysRotRef.current.y += (targetPhysRotRef.current.y - currentPhysRotRef.current.y) * lerpSpeed;
      } else {
        // Smoothly return to center when physics switch is turned off
        currentPhysPosRef.current.x += (0 - currentPhysPosRef.current.x) * lerpSpeed;
        currentPhysPosRef.current.y += (0 - currentPhysPosRef.current.y) * lerpSpeed;

        currentPhysRotRef.current.x += (0 - currentPhysRotRef.current.x) * lerpSpeed;
        currentPhysRotRef.current.y += (0 - currentPhysRotRef.current.y) * lerpSpeed;
      }

      // Apply physical translation & rotation to Globe Group
      globeGroup.position.x = currentPhysPosRef.current.x;
      globeGroup.position.y = currentPhysPosRef.current.y;

      globeGroup.rotation.x = 0.2 + currentPhysRotRef.current.x;
      globeGroup.rotation.y = baseRotationY + currentPhysRotRef.current.y;

      // Animate Orbital Running Rings
      ring1Mesh.rotation.z = elapsedTime * 0.3;
      ring2Mesh.rotation.z = -elapsedTime * 0.22;

      // Position Satellites along the running rings
      const angle1 = elapsedTime * 0.9;
      const r1 = radius * 1.365;
      satellite1.position.x = Math.cos(angle1) * r1;
      satellite1.position.y = Math.sin(angle1) * r1 * Math.cos(Math.PI / 3.2);
      satellite1.position.z = Math.sin(angle1) * r1 * Math.sin(Math.PI / 3.2);

      const angle2 = -elapsedTime * 0.75;
      const r2 = radius * 1.59;
      satellite2.position.x = Math.cos(angle2) * r2;
      satellite2.position.y = Math.sin(angle2) * r2 * Math.cos(-Math.PI / 4);
      satellite2.position.z = Math.sin(angle2) * r2 * Math.sin(-Math.PI / 4);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
      if (mountEl && renderer.domElement && mountEl.contains(renderer.domElement)) {
        mountEl.removeChild(renderer.domElement);
      }
      renderer.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      earthTex.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] overflow-visible flex flex-col justify-between group pointer-events-auto"
    >
      {/* Top Floating Controls Bar */}
      <div className="relative z-20 flex items-center justify-between gap-2 pointer-events-auto">
        {/* Live Motion Status Badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-surface)]/80 border border-[var(--border-color)] backdrop-blur-xl shadow-lg">
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${cursorPhysicsEnabled ? 'bg-[var(--accent-1)]' : 'bg-stone-400'} opacity-75`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${cursorPhysicsEnabled ? 'bg-[var(--accent-1)]' : 'bg-stone-500'}`} />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-primary)] font-sora flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-[var(--accent-1)]" />
            3D GLOBE
          </span>
        </div>

        {/* Cursor Motion Toggle Switch */}
        <div className="flex items-center gap-2.5 bg-[var(--bg-surface)]/80 border border-[var(--border-color)] backdrop-blur-xl px-3.5 py-1.5 rounded-full shadow-lg">
          <span className="text-[10px] font-sora font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Cursor Motion
          </span>

          <button
            onClick={() => setCursorPhysicsEnabled(!cursorPhysicsEnabled)}
            data-cursor="TOGGLE"
            title={cursorPhysicsEnabled ? 'Turn Off Cursor Physical Movement' : 'Turn On Cursor Physical Movement'}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-none ${
              cursorPhysicsEnabled ? 'bg-[var(--accent-1)]' : 'bg-stone-300 dark:bg-stone-700'
            }`}
            role="switch"
            aria-checked={cursorPhysicsEnabled}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-[#08090d] shadow-lg ring-0 transition duration-300 ease-in-out ${
                cursorPhysicsEnabled ? 'translate-x-4 bg-[#08090d]' : 'translate-x-0 bg-white'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Center 3D WebGL Globe Canvas Mount */}
      <div
        ref={mountRef}
        data-cursor="DRAG"
        className="absolute inset-0 z-10 flex items-center justify-center touch-none pointer-events-auto"
      />

      {/* Bottom Subtle Floating Status Bar */}
      <div className="relative z-20 flex items-center justify-between text-[10px] font-sora font-medium text-[var(--text-secondary)] pointer-events-auto">
        <span className="flex items-center gap-1.5 bg-[var(--bg-surface)]/80 border border-[var(--border-color)] px-3 py-1 rounded-full backdrop-blur-xl shadow-md">
          <Navigation className="w-3 h-3 text-[var(--accent-1)]" />
          {cursorPhysicsEnabled ? (isHovered ? 'PHYSICAL MOMENTUM ACTIVE' : 'MOVE CURSOR TO TILT') : 'PHYSICS LOCKED'}
        </span>

        {/* Auto Rotate Quick Toggle */}
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`px-3 py-1 rounded-full border transition-all uppercase tracking-wider font-bold text-[9px] flex items-center gap-1 backdrop-blur-xl shadow-md ${
            autoRotate
              ? 'bg-[var(--accent-1)]/15 border-[var(--accent-1)] text-[var(--accent-1)]'
              : 'bg-[var(--bg-surface)]/80 border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Compass className={`w-3 h-3 ${autoRotate ? 'animate-spin-slow' : ''}`} />
          SPIN: {autoRotate ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
};
