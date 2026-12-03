import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";
import { useTilt3D } from "../hooks/useTilt3D";
import { spaceSound } from "../utils/sound";

gsap.registerPlugin(ScrollTrigger);

// Lightweight FPS-capped mini DBSCAN Swarm Anomaly simulation canvas on pure #000000 OLED black
function SwarmMiniPreview() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let last = 0;

    const drones = Array.from({ length: 22 }, (_, i) => ({
      x: 40 + (i % 6) * 45 + Math.random() * 14,
      y: 35 + Math.floor(i / 6) * 28 + Math.random() * 10,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.55,
      rogue: i === 5 || i === 16,
    }));

    function draw(now) {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      if (now - last < 32) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      last = now;

      const w = (canvas.width = canvas.offsetWidth || 360);
      const h = (canvas.height = canvas.offsetHeight || 160);
      ctx.clearRect(0, 0, w, h);

      for (const d of drones) {
        if (!reduceMotion) {
          d.x += d.vx * (d.rogue ? 1.8 : 1);
          d.y += d.vy * (d.rogue ? 1.8 : 1);
          if (d.x < 16 || d.x > w - 16) d.vx *= -1;
          if (d.y < 16 || d.y > h - 16) d.vy *= -1;
        }

        if (!d.rogue) {
          for (const o of drones) {
            if (o.rogue || o === d) continue;
            const dist = Math.hypot(d.x - o.x, d.y - o.y);
            if (dist < 62) {
              ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(d.x, d.y);
              ctx.lineTo(o.x, o.y);
              ctx.stroke();
            }
          }
        }

        if (d.rogue) {
          ctx.strokeStyle = "rgba(244, 63, 94, 0.7)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(d.x, d.y, 11, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = d.rogue ? "#fb7185" : "#38bdf8";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.rogue ? 4 : 3, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}

function ProjectCard({ project }) {
  const { ref, tiltProps } = useTilt3D(5);

  return (
    <article
      ref={ref}
      {...tiltProps}
      onMouseEnter={() => spaceSound.playChime(620, 0.04)}
      className="project-stagger glass-panel group flex flex-col overflow-hidden rounded-2xl transition-colors duration-200"
    >
      {/* Flat Pitch-Black Preview Frame */}
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-white/10 bg-black">
        {project.preview}
        <span className="font-mono-tech absolute top-3 right-3 rounded-full border border-white/20 bg-black px-2.5 py-1 text-[11px] font-medium text-slate-300">
          {project.previewLabel}
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-white">
            {project.title}
          </h3>
          <span className="font-mono-tech shrink-0 text-xs font-semibold text-slate-400">
            {project.date}
          </span>
        </div>

        <ul className="mb-5 space-y-2 text-sm leading-relaxed text-slate-300">
          {project.bullets.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition hover:text-white"
          >
            <span>{project.githubLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech rounded-md border border-white/15 bg-black px-2.5 py-1 text-[11px] font-medium text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

const PROJECTS = [
  {
    title: "3D Scene Reconstruction using NeRF",
    date: "May ’26 – Jun ’26",
    previewLabel: "Real Visual Mockups — Coming Soon",
    github: "https://github.com/GSawan/nerf-3d-reconstruction",
    githubLabel: "github.com/GSawan/nerf-3d-reconstruction",
    bullets: [
      "Built an end-to-end 3D reconstruction pipeline transforming 100+ multiview 2D images into 360° interactive 3D scenes.",
      "Implemented OpenCV preprocessing and COLMAP feature extraction across 100+ frames.",
      "Integrated FastAPI inference backend with Next.js + Three.js browser point-cloud viewer.",
    ],
    tags: ["Python", "OpenCV", "COLMAP", "NeRF", "FastAPI", "Next.js", "Three.js", "Docker"],
    preview: (
      <svg viewBox="0 0 220 110" className="h-28 w-56" fill="none">
        <circle cx="110" cy="55" r="36" stroke="#a855f7" strokeWidth="1.4" strokeDasharray="4 4" />
        <ellipse cx="110" cy="55" rx="54" ry="18" stroke="#38bdf8" strokeWidth="1.4" transform="rotate(-16 110 55)" />
        <ellipse cx="110" cy="55" rx="54" ry="18" stroke="#c084fc" strokeWidth="1.4" transform="rotate(16 110 55)" />
        <circle cx="110" cy="55" r="9" stroke="#ffffff" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    title: "ML-Based Drone Swarm Anomaly Detection",
    date: "Feb ’26 – Mar ’26",
    previewLabel: "Live Swarm Sim • Mockups Soon",
    github: "https://github.com/GSawan/Anomaly-Detection-in-Drone-Swarm-Technology",
    githubLabel: "github.com/GSawan/Anomaly-Detection-in-Drone-Swarm-Technology",
    bullets: [
      "Simulated 100+ autonomous drones under realistic flight and communication conditions.",
      "Applied DBSCAN clustering over telemetry logs to isolate rogue drones and link failures across 900+ events.",
      "Built real-time swarm health tracking, anomaly alerts, and recovery validation modules.",
    ],
    tags: ["Python", "OpenCV", "NumPy", "Scikit-Learn", "DBSCAN"],
    preview: <SwarmMiniPreview />,
  },
  {
    title: "FastAPI & Redis URL Shortener",
    date: "Backend Utility",
    previewLabel: "Real Visual Mockups — Coming Soon",
    github: "https://github.com/GSawan/redis-fastapi-urlshortner",
    githubLabel: "github.com/GSawan/redis-fastapi-urlshortner",
    bullets: [
      "High-speed URL shortening microservice pairing Python FastAPI with Redis in-memory key-value caching.",
      "Designed sub-millisecond redirect resolution, clean REST endpoints, and atomic slug collision handling.",
    ],
    tags: ["Python", "FastAPI", "Redis", "REST API"],
    preview: (
      <svg viewBox="0 0 240 100" className="h-24 w-60" fill="none">
        <path d="M25 50 H215" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <path d="M55 32 L115 50 L55 68" stroke="#38bdf8" strokeWidth="1.6" />
        <circle cx="120" cy="50" r="16" stroke="#10b981" strokeWidth="1.6" />
        <circle cx="185" cy="50" r="11" stroke="#a855f7" strokeWidth="1.6" />
      </svg>
    ),
  },
];

export function ProjectsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".project-stagger", {
        y: 18,
        duration: 0.45,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-20">
      <div className="mb-12 text-center">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Featured{" "}
          <span className="font-editorial text-[1.15em] text-white">
            AI &amp; Engineering Projects
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Interactive 3D vision pipelines, autonomous anomaly clustering, and high-throughput backends.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
