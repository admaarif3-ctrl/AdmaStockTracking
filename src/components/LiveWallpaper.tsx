import { useEffect, useRef } from 'react';
import { WallpaperPreset } from '../types/erp';

interface LiveWallpaperProps {
  preset: WallpaperPreset;
  paused: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

interface Ribbon {
  baseY: number;
  amp: number;
  freq: number;
  speed: number;
  phase: number;
  width: number;
}

const THEME_PALETTES: Record<
  WallpaperPreset,
  {
    bgTop: string;
    bgBottom: string;
    glowA: string;
    glowB: string;
    ribbonA: string;
    ribbonB: string;
    nodeColor: string;
    lineColor: string;
    gridColor: string;
  }
> = {
  'emerald-mesh': {
    bgTop: '#F3F6F4',
    bgBottom: '#E7EFEA',
    glowA: 'rgba(18, 49, 43, 0.14)',
    glowB: 'rgba(181, 138, 60, 0.14)',
    ribbonA: 'rgba(18, 49, 43, 0.08)',
    ribbonB: 'rgba(181, 138, 60, 0.09)',
    nodeColor: 'rgba(18, 49, 43, 0.28)',
    lineColor: 'rgba(18, 49, 43, 0.09)',
    gridColor: 'rgba(18, 49, 43, 0.035)',
  },
  'obsidian-aurora': {
    bgTop: '#081115',
    bgBottom: '#0D1C22',
    glowA: 'rgba(16, 185, 129, 0.16)',
    glowB: 'rgba(217, 170, 74, 0.12)',
    ribbonA: 'rgba(16, 185, 129, 0.11)',
    ribbonB: 'rgba(217, 170, 74, 0.08)',
    nodeColor: 'rgba(110, 231, 183, 0.36)',
    lineColor: 'rgba(110, 231, 183, 0.11)',
    gridColor: 'rgba(148, 163, 184, 0.045)',
  },
};

export function LiveWallpaper({ preset, paused }: LiveWallpaperProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const nodeCount = Math.min(48, Math.max(22, Math.floor((width * height) / 36000)));
    const particles: Particle[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.28,
      radius: 1.5 + (i % 3) * 0.9,
      alpha: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const ribbons: Ribbon[] = [
      { baseY: 0.28, amp: 54, freq: 0.0022, speed: 0.00055, phase: 0.4, width: 150 },
      { baseY: 0.56, amp: 68, freq: 0.0017, speed: -0.00042, phase: 2.1, width: 190 },
      { baseY: 0.80, amp: 46, freq: 0.0026, speed: 0.00038, phase: 4.0, width: 140 },
    ];

    let startTime = performance.now();

    const drawFrame = (now: number) => {
      const t = prefersReducedMotion || paused ? 0 : now - startTime;
      const palette = THEME_PALETTES[preset];

      // Base linear gradient sky
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, palette.bgTop);
      bgGrad.addColorStop(1, palette.bgBottom);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural coordinate grid
      const gridSize = 64;
      ctx.strokeStyle = palette.gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 0; gx < width; gx += gridSize) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = 0; gy < height; gy += gridSize) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Slowly drifting radial ambient glows
      const glowAX = width * (0.22 + 0.08 * Math.sin(t * 0.00025));
      const glowAY = height * (0.24 + 0.07 * Math.cos(t * 0.0002));
      const radA = ctx.createRadialGradient(glowAX, glowAY, 0, glowAX, glowAY, Math.max(width, height) * 0.48);
      radA.addColorStop(0, palette.glowA);
      radA.addColorStop(1, 'transparent');
      ctx.fillStyle = radA;
      ctx.fillRect(0, 0, width, height);

      const glowBX = width * (0.78 + 0.07 * Math.cos(t * 0.00022));
      const glowBY = height * (0.72 + 0.08 * Math.sin(t * 0.00028));
      const radB = ctx.createRadialGradient(glowBX, glowBY, 0, glowBX, glowBY, Math.max(width, height) * 0.45);
      radB.addColorStop(0, palette.glowB);
      radB.addColorStop(1, 'transparent');
      ctx.fillStyle = radB;
      ctx.fillRect(0, 0, width, height);

      // Flowing silk wave ribbons
      ribbons.forEach((rb, idx) => {
        ctx.beginPath();
        const centerY = height * rb.baseY;
        const step = 28;
        ctx.moveTo(0, height);
        for (let x = 0; x <= width + step; x += step) {
          const y =
            centerY +
            Math.sin(x * rb.freq + t * rb.speed + rb.phase) * rb.amp +
            Math.cos(x * rb.freq * 0.6 - t * rb.speed * 1.3) * (rb.amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const rGrad = ctx.createLinearGradient(0, centerY - rb.amp, 0, centerY + rb.width);
        rGrad.addColorStop(0, idx % 2 === 0 ? palette.ribbonA : palette.ribbonB);
        rGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = rGrad;
        ctx.fill();
      });

      // Update & draw constellation logistics mesh
      if (!paused && !prefersReducedMotion) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }
      }

      const maxDist = 175;
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const strength = 1 - dist / maxDist;
            ctx.strokeStyle = palette.lineColor;
            ctx.globalAlpha = strength * 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      for (const p of particles) {
        const pulse = 0.75 + 0.25 * Math.sin(t * 0.002 + p.phase);
        ctx.fillStyle = palette.nodeColor;
        ctx.globalAlpha = p.alpha * pulse;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!paused && !prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    animId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [preset, paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none select-none"
    />
  );
}
