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
import { TranslucentCursor } from "./components/TranslucentCursor";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis = null;
    let rafUpdate = null;

    // Inertial "Weighted" Smooth Scroll via Lenis synchronized with GSAP ScrollTrigger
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

    return () => {
      if (lenis) lenis.destroy();
      if (rafUpdate) gsap.ticker.remove(rafUpdate);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-slate-50">
      <SpaceCanvas />
      <BlackholeHeader />
      <TranslucentCursor />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-6xl px-6">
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
