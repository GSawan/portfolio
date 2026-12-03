import React, { useEffect, useRef } from "react";

// Adaptive cosmic starfield + flowing glowing dust canvas:
// - Caps DPR <= 1.5 & FPS ~45 so laptops/phones stay ice-cool
// - Reduces particle count by ~55% on mobile screens
// - Pauses automatically when browser tab is hidden or user prefers reduced motion
export function SpaceCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastTime = 0;
    let width = 0;
    let height = 0;
    let stars = [];
    let dust = [];
    let mouseX = 0;
    let mouseY = 0;

    function setup() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const starCount = isMobile ? 55 : 120;
      const dustCount = isMobile ? 16 : 36;

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.35,
        vy: Math.random() * 0.32 + 0.08,
        alpha: Math.random() * 0.7 + 0.25,
        twinkle: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
      }));

      const colors = ["rgba(168, 85, 247,", "rgba(56, 189, 248,", "rgba(226, 232, 240,"];
      dust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.5 + 1.2,
        vx: (Math.random() - 0.35) * 0.4,
        vy: Math.random() * 0.48 + 0.16,
        alpha: Math.random() * 0.35 + 0.14,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    }

    function drawFrame(now) {
      if (document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
      // ~45fps cap to protect battery and GPU on laptops/phones
      if (now - lastTime < 22) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        if (!reduceMotion) {
          s.y += s.vy;
          s.alpha += s.twinkle;
          if (s.alpha > 0.95 || s.alpha < 0.2) s.twinkle *= -1;
          if (s.y > height) {
            s.y = 0;
            s.x = Math.random() * width;
          }
        }
        ctx.beginPath();
        ctx.arc(s.x + mouseX * 0.18, s.y + mouseY * 0.18, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241, 245, 249, ${s.alpha})`;
        ctx.fill();
      }

      for (const d of dust) {
        if (!reduceMotion) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y > height + 12) d.y = -12;
          if (d.x > width + 12) d.x = -12;
          if (d.x < -12) d.x = width + 12;
        }
        const px = d.x + mouseX * 0.45;
        const py = d.y + mouseY * 0.45;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, d.r * 3.4);
        grad.addColorStop(0, `${d.color} ${d.alpha})`);
        grad.addColorStop(1, `${d.color} 0)`);
        ctx.beginPath();
        ctx.arc(px, py, d.r * 3.4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 14;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 14;
    };

    setup();
    rafId = requestAnimationFrame(drawFrame);
    window.addEventListener("resize", setup);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setup);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} id="space-canvas" aria-hidden="true" />;
}
