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

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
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
      className="relative grid grid-cols-1 items-center gap-12 pt-20 pb-20 lg:grid-cols-12 lg:pt-28 lg:pb-24"
    >
      {/* Left: AI & Machine Learning Engineer Narrative */}
      <div className="lg:col-span-7">
        <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black px-4 py-1.5 text-sm font-medium text-slate-200">
          <Sparkles className="h-4 w-4 text-purple-300" />
          <span>AI &amp; Machine Learning Engineer • B.Tech CSE ’27</span>
        </div>

        <h1 className="hero-stagger font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
          Gajjela Sawan <br />
          <span className="font-editorial text-[1.15em] text-white">
            Neural Vision &amp; ML
          </span>
        </h1>

        <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Computer Science &amp; Engineering student at{" "}
          <span className="font-semibold text-white">Lovely Professional University</span> (CGPA 7.61)
          building end-to-end machine learning systems—from{" "}
          <span className="text-white">3D Scene Reconstruction using NeRF &amp; COLMAP</span> to{" "}
          <span className="text-white">DBSCAN-powered Autonomous Swarm Anomaly Detection</span>.
        </p>

        {/* Highlight metrics (pure pitch-black OLED badges) */}
        <div className="hero-stagger mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-200">
          <span className="rounded-lg border border-white/15 bg-black px-3.5 py-2">
            Rank 6 / 900 Teams — IIT Delhi ImaGenAI
          </span>
          <span className="rounded-lg border border-white/15 bg-black px-3.5 py-2">
            100+ Multiview NeRF &amp; 900+ Swarm Events
          </span>
          <span className="rounded-lg border border-white/15 bg-black px-3.5 py-2">
            100+ DSA Problems Solved
          </span>
        </div>

        {/* Flat Pitch-Black Buttons */}
        <div className="hero-stagger mt-8 flex flex-wrap gap-4">
          <a
            href="#nerf-demo"
            onClick={() => spaceSound.playChime(640)}
            className="btn-flat-black inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
          >
            <span>Try Interactive 3D NeRF Slider</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="https://github.com/GSawan"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => spaceSound.playChime(520)}
            className="btn-flat-black inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
          >
            Explore GitHub (GSawan)
          </a>
        </div>
      </div>

      {/* Right: Flat AI/ML Tech Constellation (zero icon lighting/glow) */}
      <div className="hero-stagger relative mx-auto flex h-[390px] w-full max-w-[430px] items-center justify-center lg:col-span-5">
        <div className="pointer-events-none absolute h-44 w-44 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute h-72 w-72 animate-[spin_42s_linear_infinite] rounded-full border border-dashed border-white/15" />
        <div className="pointer-events-none absolute h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute h-px w-full bg-white/10" />
        <div className="pointer-events-none absolute h-full w-px bg-white/10" />

        {RADAR_NODES.map((node) => (
          <div
            key={node.id}
            className={`animate-float-slow absolute flex flex-col items-center gap-1 ${node.pos}`}
            style={{ animationDelay: node.delay }}
            onMouseEnter={() => spaceSound.playChime(700, 0.04)}
          >
            <TechLogo3D id={node.id} label={node.label} />
            <span className="font-mono-tech rounded bg-black/90 px-1.5 py-0.5 text-[11px] font-medium text-slate-300">
              {node.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
