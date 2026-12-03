import { useCallback, useEffect, useRef, useState } from "react";

// Lightweight 3D tilt hook that automatically disables on touch screens and reduced-motion preferences
export function useTilt3D(maxTilt = 7) {
  const ref = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const hoverOk = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanTilt(hoverOk && motionOk);
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!canTilt || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;
      ref.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    },
    [canTilt, maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "";
  }, []);

  return {
    ref,
    tiltProps: canTilt
      ? { onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave }
      : {},
  };
}
