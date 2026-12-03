import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu } from "lucide-react";
import { TechLogo3D } from "./TechIcons3D";
import { spaceSound } from "../utils/sound";

gsap.registerPlugin(ScrollTrigger);

const AI_STACK = [
  { id: "python", name: "Python", group: "Core AI Language" },
  { id: "pytorch", name: "PyTorch", group: "Deep Learning" },
  { id: "tensorflow", name: "TensorFlow", group: "Neural Networks" },
  { id: "sklearn", name: "scikit-learn & DBSCAN", group: "ML & Clustering" },
  { id: "opencv", name: "OpenCV", group: "Computer Vision" },
  { id: "colmap", name: "COLMAP", group: "Structure from Motion" },
  { id: "nerf", name: "NeRF", group: "3D Radiance Fields" },
  { id: "threejs", name: "Three.js", group: "3D Web Rendering" },
  { id: "fastapi", name: "FastAPI", group: "ML Model Serving" },
  { id: "java", name: "Java & DSA", group: "100+ Problems Solved" },
  { id: "docker", name: "Docker & CI/CD", group: "Reproducible Builds" },
  { id: "github", name: "Git & GitHub", group: "Version Control" },
];

export function SkillsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".skill-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.045,
        ease: "power2.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20">
      <div className="mb-12 text-center">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          AI, Vision &amp;{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Engineering Stack
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
          Focused on Deep Learning, 3D Geometry, Computer Vision, and clean Data Structures &amp; Algorithms.
        </p>
      </div>

      {/* Glowing 3D Beveled Tech Logos (zero fake skill percentage bars) */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {AI_STACK.map((item) => (
          <div
            key={item.id}
            onMouseEnter={() => spaceSound.playChime(600, 0.035)}
            className="skill-stagger glass-panel flex items-center gap-3.5 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1"
          >
            <TechLogo3D id={item.id} label={item.name} size="md" />
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-bold text-white">
                {item.name}
              </div>
              <div className="truncate text-xs text-slate-400">{item.group}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Neural Precision & Architecture Banner */}
      <div className="glass-panel relative mt-12 overflow-hidden rounded-3xl p-8 text-center sm:p-10">
        <div
          aria-hidden="true"
          className="font-mono-tech pointer-events-none absolute inset-0 flex flex-col justify-center gap-2 text-xs tracking-[0.22em] text-purple-300/15 select-none"
        >
          <div>NERF_VOLUMETRIC_RENDERING &nbsp; COLMAP_SPARSE_POINTS &nbsp; PYTORCH_TENSORS</div>
          <div>DBSCAN_EPSILON_CLUSTERING &nbsp; OPENCV_KEYPOINTS &nbsp; FASTAPI_INFERENCE</div>
        </div>

        <div className="relative z-10">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/50 bg-purple-950/60 shadow-[0_0_28px_rgba(168,85,247,0.6)]">
            <Cpu className="h-7 w-7 text-purple-200" />
          </div>
          <h3 className="font-display text-2xl font-bold text-white">
            From Raw Data to{" "}
            <span className="bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
              Interactive AI Outputs
            </span>
          </h3>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-300">
            I bridge data preprocessing, model training, and usable interactive visual interfaces—so users
            can inspect 3D reconstructed scenes and real-time anomaly telemetry right in the browser.
          </p>
        </div>
      </div>
    </section>
  );
}
