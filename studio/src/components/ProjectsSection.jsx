import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Sparkles } from "lucide-react";
import { useTilt3D } from "../hooks/useTilt3D";
import { spaceSound } from "../utils/sound";

gsap.registerPlugin(ScrollTrigger);

// Lightweight FPS-capped mini DBSCAN Swarm Anomaly simulation canvas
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

        // Draw communication links between nearby healthy drones
        if (!d.rogue) {
          for (const o of drones) {
            if (o.rogue || o === d) continue;
            const dist = Math.hypot(d.x - o.x, d.y - o.y);
            if (dist < 62) {
              ctx.strokeStyle = "rgba(56, 189, 248, 0.2)";
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(d.x, d.y);
              ctx.lineTo(o.x, o.y);
              ctx.stroke();
            }
          }
        }

        if (d.rogue) {
          ctx.strokeStyle = "rgba(244, 63, 94, 0.65)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(d.x, d.y, 12, 0, Math.PI * 2);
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
  const { ref, tiltProps } = useTilt3D(5.5);

  return (
    <article
      ref={ref}
      {...tiltProps}
      onMouseEnter={() => spaceSound.playChime(620, 0.04)}
      className="project-stagger glass-panel group flex flex-col overflow-hidden rounded-2xl transition-all duration-300"
    >
      {/* Visual Mockup Banner (Clean interactive preview + Coming Soon badge for real screenshots) */}
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-purple-500/25 bg-[radial-gradient(circle_at_50%_40%,rgba(112,66,248,0.24),rgba(3,0,20,0.96))]">
        {project.preview}
        <span className="font-mono-tech absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-[#030014]/85 px-2.5 py-1 text-[11px] font-medium text-purple-200">
          <Sparkles className="h-3 w-3 text-cyan-300" />
          <span>{project.previewLabel}</span>
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-purple-200">
            {project.title}
          </h3>
          <span className="font-mono-tech shrink-0 text-xs font-semibold text-cyan-300">
            {project.date}
          </span>
        </div>

        <ul className="mb-5 space-y-2 text-sm leading-relaxed text-slate-300">
          {project.bullets.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 transition hover:text-cyan-300"
          >
            <span>{project.githubLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech rounded-md border border-purple-500/30 bg-purple-950/50 px-2.5 py-1 text-[11px] font-medium text-purple-100"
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
      <div className="flex flex-col items-center gap-2 text-center">
        <svg viewBox="0 0 220 110" className="h-28 w-56 drop-shadow-[0_0_14px_rgba(168,85,247,0.75)]" fill="none">
          <circle cx="110" cy="55" r="36" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4 4" />
          <ellipse cx="110" cy="55" rx="54" ry="18" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(-16 110 55)" />
          <ellipse cx="110" cy="55" rx="54" ry="18" stroke="#c084fc" strokeWidth="1.5" transform="rotate(16 110 55)" />
          <circle cx="110" cy="55" r="10" fill="rgba(56,189,248,0.45)" stroke="#f8fafc" />
        </svg>
      </div>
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
      <div className="flex flex-col items-center gap-2">
        <svg viewBox="0 0 240 100" className="h-24 w-60 drop-shadow-[0_0_14px_rgba(56,189,248,0.65)]" fill="none">
          <path d="M25 50 H215" stroke="rgba(168,85,247,0.4)" strokeWidth="2" />
          <path d="M55 32 L115 50 L55 68" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="120" cy="50" r="18" fill="rgba(16,185,129,0.22)" stroke="#10b981" strokeWidth="1.8" />
          <circle cx="185" cy="50" r="12" fill="rgba(168,85,247,0.28)" stroke="#a855f7" strokeWidth="1.8" />
        </svg>
      </div>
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
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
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
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            AI &amp; Engineering Projects
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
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
