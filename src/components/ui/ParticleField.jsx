import { useEffect, useRef } from 'react';
import './ParticleField.css';

/**
 * Lightweight canvas particle field.
 * ~30 particles, gold/orange hues, slow drift.
 * Respects prefers-reduced-motion — renders static dots only.
 * No 3D, no heavy GPU work. Safe for integrated graphics.
 */
export function ParticleField() {
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const COUNT = 30;
    const GOLD = 'rgba(212, 168, 0,';
    const ORANGE = 'rgba(204, 85, 0,';

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function init() {
      particlesRef.current = Array.from({ length: COUNT }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.5,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.18,
        hue: Math.random() > 0.4 ? GOLD : ORANGE,
        alpha: Math.random() * 0.25 + 0.06,
        pulse: Math.random() * Math.PI * 2,
      }));
    }

    function drawParticle(p, time) {
      const pulse = reducedMotion ? 1 : 0.5 + 0.5 * Math.sin(time * 0.0008 + p.pulse);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `${p.hue} ${p.alpha * pulse})`;
      ctx.fill();
    }

    function tick(time) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;
        }
        drawParticle(p, time);
      });

      // Faint connecting lines for nearby particles (skip on reduced motion for perf)
      if (!reducedMotion) {
        const ps = particlesRef.current;
        for (let i = 0; i < ps.length; i++) {
          for (let j = i + 1; j < ps.length; j++) {
            const dx = ps[i].x - ps[j].x;
            const dy = ps[i].y - ps[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
              const alpha = (1 - dist / 140) * 0.07;
              ctx.beginPath();
              ctx.moveTo(ps[i].x, ps[i].y);
              ctx.lineTo(ps[j].x, ps[j].y);
              ctx.strokeStyle = `rgba(212, 168, 0, ${alpha})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(tick);
    }

    resize();
    init();
    window.addEventListener('resize', resize, { passive: true });
    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
