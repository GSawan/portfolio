import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import { TechLogo3D } from "./TechIcons3D";
import { spaceSound } from "../utils/sound";

const RADAR_NODES = [
  { id: "pytorch", label: "PyTorch", pos: "top-3 left-20 sm:left-24", delay: "0s" },
  { id: "nerf", label: "NeRF 3D", pos: "top-10 right-10 sm:right-14", delay: "0.5s" },
  { id: "python", label: "Python", pos: "top-32 left-32 sm:left-40", delay: "1s" },
  { id: "opencv", label: "OpenCV", pos: "top-36 right-4 sm:right-6", delay: "1.4s" },
  { id: "tensorflow", label: "TensorFlow", pos: "top-44 left-4 sm:left-6", delay: "0.8s" },
  { id: "sklearn", label: "Scikit-Learn", pos: "bottom-24 left-36 sm:left-44", delay: "1.7s" },
  { id: "colmap", label: "COLMAP", pos: "bottom-8 right-12 sm:right-16", delay: "0.3s" },
  { id: "fastapi", label: "FastAPI", pos: "bottom-4 left-16 sm:left-24", delay: "1.2s" },
];

export function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Immediate non-blocking subtle entrance (never hides content behind slow loaders)
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "all",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={heroRef}
      className="relative grid grid-cols-1 items-center gap-12 pt-24 pb-20 lg:grid-cols-12 lg:pt-28 lg:pb-24"
    >
      {/* Left: AI & Machine Learning Engineer Narrative */}
      <div className="lg:col-span-7">
        <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-950/50 px-4 py-1.5 text-sm font-medium text-purple-200 shadow-[inset_0_0_16px_rgba(168,85,247,0.3)]">
          <Sparkles className="h-4 w-4 text-purple-300" />
          <span>AI &amp; Machine Learning Engineer • B.Tech CSE ’27</span>
        </div>

        <h1 className="hero-stagger font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
          Gajjela Sawan <br />
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-cyan-400 bg-clip-text text-transparent">
            Neural Vision &amp; ML
          </span>
        </h1>

        <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Computer Science &amp; Engineering student at{" "}
          <span className="font-semibold text-white">Lovely Professional University</span> (CGPA 7.61)
          building end-to-end machine learning systems—from{" "}
          <span className="text-purple-200">3D Scene Reconstruction using NeRF &amp; COLMAP</span> to{" "}
          <span className="text-cyan-200">DBSCAN-powered Autonomous Swarm Anomaly Detection</span>.
        </p>

        {/* Highlight metrics (pure real achievements, zero fake bars) */}
        <div className="hero-stagger mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-200">
          <span className="rounded-lg border border-purple-500/35 bg-[#0c0726]/80 px-3.5 py-2">
            🏆 Rank 6 / 900 Teams — IIT Delhi ImaGenAI
          </span>
          <span className="rounded-lg border border-cyan-500/35 bg-[#0c0726]/80 px-3.5 py-2">
            🧠 100+ Multiview NeRF &amp; 900+ Swarm Events
          </span>
          <span className="rounded-lg border border-purple-500/35 bg-[#0c0726]/80 px-3.5 py-2">
            ⚡ 100+ DSA Problems Solved
          </span>
        </div>

        <div className="hero-stagger mt-8 flex flex-wrap gap-4">
          <a
            href="#nerf-demo"
            onClick={() => spaceSound.playChime(640)}
            className="inline-flex items-center gap-2 rounded-xl border border-purple-400/60 bg-gradient-to-r from-purple-600/80 to-indigo-600/80 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(168,85,247,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgba(168,85,247,0.7)]"
          >
            <span>Try Interactive 3D NeRF Slider</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="https://github.com/GSawan"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => spaceSound.playChime(520)}
            className="inline-flex items-center gap-2 rounded-xl border border-purple-500/35 bg-[#0c0726]/80 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-white"
          >
            Explore GitHub (GSawan)
          </a>
        </div>
      </div>

      {/* Right: Glowing 3D AI/ML Constellation */}
      <div className="hero-stagger relative mx-auto flex h-[390px] w-full max-w-[430px] items-center justify-center lg:col-span-5">
        {/* Faint concentric neural rings */}
        <div className="pointer-events-none absolute h-44 w-44 rounded-full border border-slate-400/15" />
        <div className="pointer-events-none absolute h-72 w-72 animate-[spin_42s_linear_infinite] rounded-full border border-dashed border-purple-400/25" />
        <div className="pointer-events-none absolute h-96 w-96 rounded-full border border-slate-400/10" />
        <div className="pointer-events-none absolute h-px w-full bg-gradient-to-r from-transparent via-purple-400/20 to-transparent" />
        <div className="pointer-events-none absolute h-full w-px bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent" />

        {RADAR_NODES.map((node) => (
          <div
            key={node.id}
            className={`animate-float-slow absolute flex flex-col items-center gap-1.5 ${node.pos}`}
            style={{ animationDelay: node.delay }}
            onMouseEnter={() => spaceSound.playChime(700, 0.04)}
          >
            <TechLogo3D id={node.id} label={node.label} size="md" />
            <span className="font-mono-tech rounded bg-[#030014]/85 px-1.5 py-0.5 text-[11px] font-medium text-slate-200">
              {node.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
