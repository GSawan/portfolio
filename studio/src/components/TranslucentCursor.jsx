import React, { useEffect, useRef, useState } from "react";

// Translucent frosted ball cursor (desktop fine pointers only; auto-disabled on touch/mobile)
export function TranslucentCursor() {
  const ballRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || !motionOk) return;

    setEnabled(true);
    document.body.classList.add("ball-cursor-enabled");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let hoveringInteractive = false;
    let rafId = 0;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = e.target?.closest?.("a, button, [role='slider']");
      hoveringInteractive = Boolean(el);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;

      if (ballRef.current) {
        const scale = hoveringInteractive ? 1.55 : 1;
        ballRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ballRef.current.style.opacity = targetX < 0 ? "0" : "1";
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("ball-cursor-enabled");
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ballRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] h-7 w-7 rounded-full border border-white/40 bg-white/15 backdrop-blur-[3px] transition-[opacity] duration-150"
      style={{ opacity: 0 }}
    />
  );
}
