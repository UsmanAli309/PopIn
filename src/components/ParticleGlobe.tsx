"use client";

import { useEffect, useRef } from "react";

interface ParticleGlobeProps {
  pulseKey: number;
}

interface GlobePoint {
  lat: number;
  lon: number;
  size: number;
  isDash: boolean;
}

export default function ParticleGlobe({ pulseKey }: ParticleGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pulseStartRef = useRef<number>(0);

  useEffect(() => {
    pulseStartRef.current = performance.now();
  }, [pulseKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const points: GlobePoint[] = [];
    const latRings = window.innerWidth < 768 ? 20 : 34;

    for (let i = 1; i < latRings; i++) {
      const v = i / latRings;
      const lat = (v - 0.5) * Math.PI;
      const ringCount = Math.max(
        10,
        Math.round(Math.cos(lat) * (latRings === 20 ? 44 : 68))
      );

      for (let j = 0; j < ringCount; j++) {
        const lon = (j / ringCount) * Math.PI * 2;
        const hash = Math.sin(i * 23.17 + j * 57.31) * 43758.5453;
        const frac = hash - Math.floor(hash);

        if (frac > 0.28) {
          points.push({
            lat,
            lon,
            size: frac > 0.72 ? 5.5 : 2.5,
            isDash: frac > 0.58,
          });
        }
      }
    }

    let animationFrameId = 0;
    let angle = 0.25;
    let visible = true;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function drawFrame(now: number) {
      if (!canvas || !ctx) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      ctx.clearRect(0, 0, width, height);

      const baseRadius = Math.min(width, height) * 0.43;
      const cx = width > 768 ? width * 0.75 : width * 0.85;
      const cy = height * 0.48;

      const pulseAge = now - pulseStartRef.current;
      const pulseProgress =
        !reduceMotion && pulseAge >= 0 && pulseAge < 1400
          ? pulseAge / 1400
          : -1;

      if (!reduceMotion) {
        angle += 0.0018;
      }
      const tiltX = 0.22;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const cosLat = Math.cos(p.lat);
        const sinLat = Math.sin(p.lat);

        const x3 = cosLat * Math.cos(p.lon + angle);
        const z3 = cosLat * Math.sin(p.lon + angle);
        const y3 = sinLat;

        const yTilted = y3 * Math.cos(tiltX) - z3 * Math.sin(tiltX);
        const zTilted = y3 * Math.sin(tiltX) + z3 * Math.cos(tiltX);

        const radialDist = Math.sqrt(x3 * x3 + yTilted * yTilted);

        let pulseBoost = 0;
        if (pulseProgress >= 0) {
          const waveDelta = Math.abs(radialDist - pulseProgress);
          if (waveDelta < 0.16) {
            pulseBoost = (1 - waveDelta / 0.16) * (1 - pulseProgress * 0.5);
          }
        }

        const r = baseRadius * (1 + pulseBoost * 0.035);
        const px = cx + x3 * r;
        const py = cy + yTilted * r;

        const depth = (zTilted + 1) * 0.5;
        const edgeBoost = Math.pow(radialDist, 2) * 0.18;
        const alpha = Math.min(
          0.78,
          0.09 + depth * 0.34 + edgeBoost + pulseBoost * 0.32
        );

        ctx.fillStyle = `rgba(82, 82, 91, ${alpha.toFixed(3)})`;

        if (p.isDash) {
          ctx.fillRect(px - 0.75, py - p.size * 0.5, 1.5, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, 1.15 + depth * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function render(now: number) {
      if (!visible) {
        animationFrameId = 0;
        return;
      }
      drawFrame(now);
      if (!reduceMotion) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        animationFrameId = 0;
      }
    }

    function startLoop() {
      if (animationFrameId === 0 && visible) {
        animationFrameId = requestAnimationFrame(render);
      }
    }

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(performance.now());
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduceMotion) {
        startLoop();
      } else if (!visible && animationFrameId !== 0) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    });
    io.observe(canvas);

    resize();
    if (!reduceMotion) startLoop();
    window.addEventListener("resize", resize);

    return () => {
      if (animationFrameId !== 0) cancelAnimationFrame(animationFrameId);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}