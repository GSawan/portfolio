import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// OLED Pitch-Black Space Blackhole Video Header
// Uses direct H.264 MP4 src at z-[1] right below the navbar so the blackhole is never clipped or stuck hidden
export function BlackholeHeader() {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.play().catch(() => {});
    }

    const el = wrapRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: 65,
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
      className="pointer-events-none absolute top-14 left-0 right-0 z-[1] h-[540px] overflow-hidden"
    >
      <video
        ref={videoRef}
        src="./media/blackhole.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => videoRef.current?.play().catch(() => {})}
        className="mx-auto block h-[540px] w-full max-w-[1320px] object-cover object-center opacity-95 mix-blend-screen"
      />

      {/* Seamless fade into pure #000000 OLED black at edges */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/70 to-transparent" />
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent" />
    </div>
  );
}
