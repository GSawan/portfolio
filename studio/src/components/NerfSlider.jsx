import React, { useEffect, useRef, useState } from "react";
import { MoveHorizontal, Sparkles } from "lucide-react";
import { spaceSound } from "../utils/sound";

// Interactive "2D Multiview Photos -> 3D Neural Radiance Scene" Before/After Slider
// Showcases Sawan's flagship NeRF + COLMAP + OpenCV 3D Reconstruction pipeline
export function NerfSlider() {
  const [split, setSplit] = useState(52);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const draggingRef = useRef(false);

  // Lightweight FPS-capped 3D NeRF point cloud projection inside the "After (3D)" layer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastTime = 0;
    let angle = 0;

    // Generate deterministic 3D torus + neural core point cloud
    const points = [];
    for (let i = 0; i < 240; i++) {
      const u = (i / 240) * Math.PI * 2 * 5;
      const v = (i / 240) * Math.PI * 2;
      const R = 78;
      const r = 28 + Math.sin(u * 2) * 8;
      points.push({
        x: (R + r * Math.cos(u)) * Math.cos(v),
        y: (R + r * Math.cos(u)) * Math.sin(v),
        z: r * Math.sin(u),
        hue: i % 2 === 0 ? "#a855f7" : "#38bdf8",
      });
    }

    function render(now) {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }
      if (now - lastTime < 28) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastTime = now;

      const w = (canvas.width = canvas.offsetWidth || 640);
      const h = (canvas.height = canvas.offsetHeight || 340);
      ctx.clearRect(0, 0, w, h);

      // Subtle glowing core aura
      const cx = w / 2;
      const cy = h / 2;
      const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 170);
      glow.addColorStop(0, "rgba(168, 85, 247, 0.28)");
      glow.addColorStop(0.55, "rgba(56, 189, 248, 0.1)");
      glow.addColorStop(1, "rgba(3, 0, 20, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      if (!reduceMotion) angle += 0.018;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const projected = points.map((p) => {
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const ry = p.y * 0.72 + rz * 0.35;
        const scale = 280 / (280 + rz);
        return {
          sx: cx + rx * scale * 1.35,
          sy: cy + ry * scale * 1.05,
          r: Math.max(1.2, 2.7 * scale),
          alpha: Math.min(1, Math.max(0.25, scale * 0.85)),
          hue: p.hue,
          z: rz,
        };
      });

      projected.sort((a, b) => b.z - a.z);
      for (const pt of projected) {
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.hue;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reduceMotion) rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updateSplitFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(92, Math.max(8, Math.round(pct))));
  };

  return (
    <section id="nerf-demo" className="py-16">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-950/40 px-4 py-1 text-xs font-semibold text-cyan-200">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Interactive Computer Vision Showcase</span>
        </div>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          2D Multiview Photos →{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            3D Neural Radiance Scene
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
          Drag the slider to compare raw 2D OpenCV/COLMAP input frames against a live 360° reconstructed
          3D neural point-cloud scene from my NeRF pipeline.
        </p>
      </div>

      {/* Draggable Before/After Comparison Viewport */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Compare 2D Multiview Frames and 3D NeRF Point Cloud"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={split}
        onPointerDown={(e) => {
          draggingRef.current = true;
          updateSplitFromClientX(e.clientX);
          spaceSound.playChime(540, 0.04);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateSplitFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setSplit((s) => Math.max(8, s - 4));
          if (e.key === "ArrowRight") setSplit((s) => Math.min(92, s + 4));
        }}
        className="glass-panel relative mx-auto h-[340px] w-full max-w-4xl cursor-ew-resize select-none overflow-hidden rounded-2xl"
      >
        {/* RIGHT / BASE LAYER: Interactive 3D Neural Radiance Field Point Cloud */}
        <div className="absolute inset-0 bg-[#050218]">
          <canvas ref={canvasRef} className="h-full w-full" />
          <div className="font-mono-tech absolute right-4 bottom-4 rounded-lg border border-cyan-400/40 bg-[#030014]/85 px-3 py-1.5 text-xs font-semibold text-cyan-200">
            AFTER: 360° NeRF 3D Point Cloud (Three.js + FastAPI)
          </div>
        </div>

        {/* LEFT / CLIPPED LAYER: 2D Multiview Input Frames + COLMAP Keypoints */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden bg-[#0a0720]"
          style={{ width: `${split}%` }}
        >
          <div className="grid h-full w-[min(900px,100vw)] grid-cols-3 gap-3 p-6 opacity-90 sm:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="relative flex flex-col justify-between rounded-xl border border-purple-500/30 bg-[#120b32]/90 p-3"
              >
                <span className="font-mono-tech text-[10px] text-purple-300">
                  FRAME_0{idx + 1}.JPG
                </span>
                {/* Simulated OpenCV/COLMAP feature keypoints */}
                <svg viewBox="0 0 80 50" className="h-14 w-full" fill="none">
                  <rect x="14" y="10" width="52" height="30" rx="4" stroke="#6366f1" strokeWidth="1" strokeDasharray="3 2" />
                  <circle cx="24" cy="20" r="2.2" fill="#22c55e" />
                  <circle cx="42" cy="16" r="2.2" fill="#38bdf8" />
                  <circle cx="56" cy="28" r="2.2" fill="#22c55e" />
                  <circle cx="32" cy="34" r="2.2" fill="#a855f7" />
                  <path d="M24 20 L42 16 L56 28 L32 34 Z" stroke="rgba(56,189,248,0.45)" strokeWidth="1" />
                </svg>
                <span className="font-mono-tech text-[10px] text-slate-400">COLMAP SfM</span>
              </div>
            ))}
          </div>
          <div className="font-mono-tech absolute bottom-4 left-4 rounded-lg border border-purple-400/40 bg-[#030014]/90 px-3 py-1.5 text-xs font-semibold text-purple-200">
            BEFORE: 100+ 2D Multiview Frames (OpenCV)
          </div>
        </div>

        {/* Draggable Handle Divider */}
        <div
          className="absolute inset-y-0 z-10 w-0.5 bg-gradient-to-b from-purple-400 via-white to-cyan-400 shadow-[0_0_16px_rgba(168,85,247,0.9)]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#0b0624] text-white shadow-[0_0_22px_rgba(168,85,247,0.9)]">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
