import React, { useEffect, useRef } from "react";

// Pure OLED #000000 starfield canvas: crisp white pinpoint stars only (zero blurry purple/colored dust blobs)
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
      const starCount = isMobile ? 60 : 130;

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.3,
        vy: Math.random() * 0.3 + 0.08,
        alpha: Math.random() * 0.7 + 0.25,
        twinkle: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
      }));
    }

    function drawFrame(now) {
      if (document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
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
        ctx.arc(s.x + mouseX * 0.16, s.y + mouseY * 0.16, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 12;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 12;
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

  return (
    <canvas
      ref={canvasRef}
      id="space-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
