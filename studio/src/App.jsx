import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpaceCanvas } from "./components/SpaceCanvas";
import { BlackholeHeader } from "./components/BlackholeHeader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { NerfSlider } from "./components/NerfSlider";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { EducationAwards } from "./components/EducationAwards";
import { ContactFooter } from "./components/ContactFooter";
import { VisitorTracker } from "./components/VisitorTracker";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // 1. Inertial "Weighted" Smooth Scroll via Lenis synchronized with GSAP ScrollTrigger
    let lenis = null;
    let rafUpdate = null;

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });

      lenis.on("scroll", ScrollTrigger.update);
      rafUpdate = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(rafUpdate);
      gsap.ticker.lagSmoothing(0);
    }

    // 2. Linear / Vercel style Mouse Spotlight Radial Aura
    const onPointerMove = (e) => {
      if (!isFinePointer) return;
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    if (isFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      if (isFinePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }
      if (lenis) {
        lenis.destroy();
      }
      if (rafUpdate) {
        gsap.ticker.remove(rafUpdate);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#030014] text-slate-50">
      <SpaceCanvas />
      <div className="spotlight-overlay" aria-hidden="true" />
      <BlackholeHeader />
      <Navbar />

      <main className="mx-auto max-w-6xl px-6">
        <Hero />
        <NerfSlider />
        <SkillsSection />
        <ProjectsSection />
        <EducationAwards />
        <ContactFooter />
      </main>

      <VisitorTracker />
    </div>
  );
}
