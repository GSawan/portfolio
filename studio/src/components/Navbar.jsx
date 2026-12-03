import React, { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { spaceSound } from "../utils/sound";

export function Navbar() {
  const [soundOn, setSoundOn] = useState(false);

  const handleSoundToggle = () => {
    const next = spaceSound.toggle();
    setSoundOn(next);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
        {/* Left Brand with Flat Icon (no glow/lighting) */}
        <a
          href="#about"
          onClick={() => spaceSound.playChime(580)}
          className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-white"
        >
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="3" fill="#ffffff" />
            <ellipse cx="16" cy="16" rx="12" ry="4.5" stroke="#ffffff" strokeWidth="1.5" transform="rotate(35 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.5" stroke="#94a3b8" strokeWidth="1.5" transform="rotate(-35 16 16)" />
          </svg>
          <span className="font-display">Gajjela Sawan</span>
        </a>

        {/* Center Pitch-Black Flat Pill Nav */}
        <nav aria-label="Primary Navigation">
          <ul className="flex items-center gap-5 rounded-full border border-white/15 bg-black px-6 py-2 text-sm font-medium text-slate-300 sm:gap-7">
            {[
              ["About", "#about"],
              ["NeRF Demo", "#nerf-demo"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Achievements", "#awards"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  onMouseEnter={() => spaceSound.playChime(460, 0.04)}
                  className="transition-colors hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Controls: Flat Pitch-Black Sound Toggle + Flat Icons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSoundToggle}
            aria-label={soundOn ? "Mute ambient space sound" : "Enable ambient space sound"}
            className="btn-flat-black inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? "Sound ON" : "Sound OFF"}</span>
          </button>

          <a
            href="https://github.com/GSawan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 text-slate-300 transition-colors hover:text-white"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.7 5.39-5.27 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>

          <a
            href="https://linkedin.com/in/gajjelasawan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 text-slate-300 transition-colors hover:text-white"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.5 18V10H6V18H8.5M7.25 8.75A1.45 1.45 0 1 0 7.25 5.85 1.45 1.45 0 0 0 7.25 8.75M18 18V13.4C18 11.1 16.75 9.8 14.95 9.8A2.85 2.85 0 0 0 12.4 11.2V10H10V18H12.4V13.8C12.4 12.7 13 12 13.95 12C14.85 12 15.5 12.65 15.5 13.8V18H18Z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
