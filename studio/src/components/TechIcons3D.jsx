import React from "react";

// Crisp, glowing multi-color 3D beveled logo cubes (zero flat monochrome icons)
const ICON_DATA = {
  python: {
    glow: "rgba(56, 189, 248, 0.55)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <path fill="#38bdf8" d="M15.8 3c-5.4 0-5 2.4-5 2.4v2.5h5.1v.8H8.8S5 8.2 5 13.7s3.3 5.2 3.3 5.2h2v-2.5s-.1-3.3 3.2-3.3h5.6s3.1.1 3.1-3V6.1S22.7 3 15.8 3Zm-3.1 1.8a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
        <path fill="#facc15" d="M16.2 29c5.4 0 5-2.4 5-2.4v-2.5h-5.1v-.8h7.1s3.8.5 3.8-5-3.3-5.2-3.3-5.2h-2v2.5s.1 3.3-3.2 3.3h-5.6s-3.1-.1-3.1 3v4s-.5 3.1 6.4 3.1Zm3.1-1.8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
      </svg>
    ),
  },
  pytorch: {
    glow: "rgba(249, 115, 22, 0.6)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <path
          fill="#fb923c"
          d="M22.4 9.6a9 9 0 1 1-12.8 0l4.5-4.5 1.8 1.8-4.5 4.5a6.5 6.5 0 1 0 9.2 0l1.8-1.8Z"
        />
        <circle cx="19.8" cy="7.2" r="1.8" fill="#fb7185" />
      </svg>
    ),
  },
  tensorflow: {
    glow: "rgba(245, 158, 11, 0.55)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <path fill="#f59e0b" d="M16 4 6 9.8v4.6l7-4v15.4l3 1.7V4Zm1 0v23.5l3-1.7v-6.5l3.8 2.2v-4l-3.8-2.2V10l6 3.5V9L17 4Z" />
      </svg>
    ),
  },
  opencv: {
    glow: "rgba(34, 197, 94, 0.5)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <path fill="#ef4444" d="M16 4a6.5 6.5 0 1 0 5.6 9.7l-2.6-1.5a3.5 3.5 0 1 1 0-3.5l2.6-1.5A6.5 6.5 0 0 0 16 4Z" />
        <path fill="#22c55e" d="M8.5 16.5a6.5 6.5 0 1 0 5.6 9.7l-2.6-1.5a3.5 3.5 0 1 1 0-3.5l2.6-1.5a6.5 6.5 0 0 0-5.6-3.2Z" />
        <path fill="#38bdf8" d="M23.5 16.5a6.5 6.5 0 1 0 5.6 9.7l-2.6-1.5a3.5 3.5 0 1 1 0-3.5l2.6-1.5a6.5 6.5 0 0 0-5.6-3.2Z" />
      </svg>
    ),
  },
  sklearn: {
    glow: "rgba(56, 189, 248, 0.55)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <ellipse cx="14" cy="18" rx="9" ry="7" fill="#38bdf8" opacity="0.9" />
        <circle cx="22" cy="12" r="5.5" fill="#fb923c" />
        <text x="9" y="21" fontSize="8" fontWeight="bold" fill="#030014">SK</text>
      </svg>
    ),
  },
  nerf: {
    glow: "rgba(168, 85, 247, 0.65)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" stroke="#c084fc" strokeWidth="2" />
        <circle cx="16" cy="16" r="4" fill="#38bdf8" />
        <path d="M16 3v9M27 22.5l-7.5-4.3M5 22.5l7.5-4.3" stroke="#a855f7" strokeWidth="1.8" />
      </svg>
    ),
  },
  colmap: {
    glow: "rgba(192, 132, 252, 0.55)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="5" y="8" width="22" height="16" rx="4" stroke="#e9d5ff" strokeWidth="2" />
        <circle cx="16" cy="16" r="4.5" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="23" cy="12" r="1.3" fill="#a855f7" />
      </svg>
    ),
  },
  fastapi: {
    glow: "rgba(16, 185, 129, 0.6)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <circle cx="16" cy="16" r="12" fill="#10b981" />
        <path fill="#030014" d="m17.3 7.5-6.8 9.8h4.7L14.5 24.5l7-9.8h-4.8l.6-7.2Z" />
      </svg>
    ),
  },
  threejs: {
    glow: "rgba(165, 180, 252, 0.55)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <polygon points="16,4 27,25 5,25" stroke="#e2e8f0" strokeWidth="2" />
        <polygon points="16,12 22,23 10,23" stroke="#38bdf8" strokeWidth="1.6" />
      </svg>
    ),
  },
  java: {
    glow: "rgba(248, 113, 113, 0.55)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M10 19h11a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4Z" fill="#f87171" />
        <path d="M21 19h2a2 2 0 0 1 0 4h-2" stroke="#f87171" strokeWidth="1.8" />
        <path d="M13 15c0-2 2-2 2-4M17 15c0-2 2-2 2-4" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  docker: {
    glow: "rgba(56, 189, 248, 0.5)",
    svg: (
      <svg viewBox="0 0 32 32" className="w-7 h-7">
        <path fill="#38bdf8" d="M5 17h21c-.8 5-4.7 8-10 8-6.4 0-11-3.3-11-8Zm4-4h3v3H9v-3Zm4 0h3v3h-3v-3Zm4 0h3v3h-3v-3Zm-4-4h3v3h-3V9Z" />
      </svg>
    ),
  },
  github: {
    glow: "rgba(192, 132, 252, 0.55)",
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#f8fafc">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.7 5.39-5.27 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
};

export function TechLogo3D({ id, label, size = "md" }) {
  const icon = ICON_DATA[id] || ICON_DATA.python;
  const dims = size === "lg" ? "w-16 h-16" : "w-12 h-12";

  return (
    <div
      className={`logo-cube-3d ${dims}`}
      style={{ "--icon-glow": icon.glow }}
      title={label}
    >
      {icon.svg}
    </div>
  );
}
