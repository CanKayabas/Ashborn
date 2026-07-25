"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  alpha: number;
  flicker: number;
}

export default function EmberParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const canvas: HTMLCanvasElement = el;
    const ctx = canvas.getContext("2d")!;
    let W = 0;
    let H = 0;
    let particles: Particle[] = [];
    let rafId = 0;

    function makeParticle(fromBottom: boolean): Particle {
      return {
        x: Math.random() * W,
        y: fromBottom ? H + Math.random() * 40 : Math.random() * H,
        r: 0.6 + Math.random() * 1.8,
        speed: 0.25 + Math.random() * 0.6,
        drift: (Math.random() - 0.5) * 0.4,
        alpha: 0.15 + Math.random() * 0.55,
        flicker: Math.random() * Math.PI * 2,
      };
    }

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    particles = Array.from({ length: 70 }, () => makeParticle(false));

    function loop() {
      ctx.clearRect(0, 0, W, H);
      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift;
        p.flicker += 0.05;
        const a = p.alpha * (0.6 + 0.4 * Math.sin(p.flicker));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grad.addColorStop(0, `rgba(255,179,71,${a})`);
        grad.addColorStop(1, "rgba(232,84,42,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < -20) {
          Object.assign(p, makeParticle(true));
        }
      }
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] h-full w-full pointer-events-none"
    />
  );
}
