import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Real looping NASA black hole accretion disk video header blended smoothly into #030014 cosmos
export function BlackholeHeader() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: 80,
        scale: 1.06,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "800px top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 -z-10 h-[540px] overflow-hidden"
    >
      {/* Seamless Relativistic Black Hole Accretion Simulation Loop */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute -top-24 left-1/2 h-[620px] w-full max-w-[1320px] -translate-x-1/2 object-cover opacity-85 mix-blend-screen"
      >
        <source src="./media/blackhole.webm" type="video/webm" />
        <source src="./media/blackhole.mp4" type="video/mp4" />
      </video>

      {/* Purple accretion light wash + seamless fade into deep #030014 space */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 6%, rgba(168, 85, 247, 0.32), rgba(56, 189, 248, 0.08) 45%, transparent 72%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#030014] via-[#030014]/85 to-transparent" />
    </div>
  );
}
