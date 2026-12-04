"use client";

import React, { useSyncExternalStore } from "react";
import { Sun, Sunset, Moon } from "lucide-react";

export type ThemeMode = "light" | "dusk" | "dark";

const STORAGE_KEY = "tatra-theme";
const THEME_COLORS: Record<ThemeMode, string> = {
  light: "#eef3f8",
  dusk: "#170e2a",
  dark: "#060c14",
};

const OPTIONS: { mode: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { mode: "light", label: "Nappal", Icon: Sun },
  { mode: "dusk", label: "Alkony", Icon: Sunset },
  { mode: "dark", label: "Éjszaka", Icon: Moon },
];

function readTheme(): ThemeMode {
  const t = document.documentElement.getAttribute("data-theme");
  return t === "dark" || t === "dusk" ? t : "light";
}

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

let switchTimer: ReturnType<typeof setTimeout> | undefined;

function applyTheme(mode: ThemeMode) {
  const html = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    html.classList.add("theme-switching");
    clearTimeout(switchTimer);
    switchTimer = setTimeout(() => html.classList.remove("theme-switching"), 650);
  }
  html.setAttribute("data-theme", mode);
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* privát böngészés – nem gond */
  }
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", THEME_COLORS[mode]));
}

function useTheme(): ThemeMode {
  return useSyncExternalStore(subscribe, readTheme, () => "light" as ThemeMode);
}

const STARS = [
  { top: 22, left: 14, size: 2, delay: 0 },
  { top: 60, left: 26, size: 1.5, delay: 0.8 },
  { top: 30, left: 44, size: 1.5, delay: 1.6 },
  { top: 70, left: 52, size: 2, delay: 0.4 },
  { top: 18, left: 66, size: 1.5, delay: 1.2 },
  { top: 52, left: 80, size: 2, delay: 2 },
  { top: 28, left: 90, size: 1.5, delay: 0.6 },
];

/** Égbolt háttér: nappali kék ég felhőkkel, alkonyi színátmenet, éjszakai csillagos ég */
function Sky({ theme, compact = false }: { theme: ThemeMode; compact?: boolean }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 transition-opacity duration-700"
        style={{ background: "linear-gradient(180deg,#5fb4ee 0%,#a9dcfb 100%)", opacity: theme === "light" ? 1 : 0 }}
      >
        {compact ? (
          <>
            <span className="absolute left-[52%] top-[64%] h-2 w-4 rounded-full bg-[#ffffff]/90" />
            <span className="absolute left-[12%] top-[22%] h-1.5 w-3 rounded-full bg-[#ffffff]/75" />
          </>
        ) : (
          <>
            <span className="absolute left-[46%] top-[62%] h-2 w-6 rounded-full bg-[#ffffff]/65 blur-[0.5px]" />
            <span className="absolute left-[56%] top-[48%] h-2.5 w-3.5 rounded-full bg-[#ffffff]/65 blur-[0.5px]" />
            <span className="absolute left-[72%] top-[24%] h-1.5 w-5 rounded-full bg-[#ffffff]/55 blur-[0.5px]" />
            <span className="absolute left-[80%] top-[66%] h-2 w-5 rounded-full bg-[#ffffff]/55 blur-[0.5px]" />
          </>
        )}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 transition-opacity duration-700"
        style={{
          background: "linear-gradient(180deg,#4b2e83 0%,#a3487a 55%,#f08a5d 100%)",
          opacity: theme === "dusk" ? 1 : 0,
        }}
      >
        <span className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#2a1640]/70 to-transparent" />
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 transition-opacity duration-700"
        style={{ background: "linear-gradient(180deg,#070d24 0%,#1b2a55 100%)", opacity: theme === "dark" ? 1 : 0 }}
      >
        {(compact ? STARS.filter((_, i) => i % 2 === 0) : STARS).map((s, i) => (
          <span
            key={i}
            className="theme-toggle-star absolute rounded-full bg-[#ffffff]"
            style={{ top: `${s.top}%`, left: `${s.left}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
          />
        ))}
      </span>
    </>
  );
}

/** Égitest: nap / lemenő nap / hold – keresztáttűnéssel és forgással */
function Celestial({ theme }: { theme: ThemeMode }) {
  return (
    <>
      {/* Nap */}
      <span
        className="absolute inset-0 rounded-full transition-all duration-500"
        style={{
          background: "radial-gradient(circle at 35% 30%,#fff6c2 0%,#ffd54a 45%,#ffab1a 100%)",
          boxShadow: "0 0 10px 2px rgba(255,200,60,0.75), inset -2px -2px 4px rgba(200,110,0,0.35)",
          opacity: theme === "light" ? 1 : 0,
          transform: theme === "light" ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0.6)",
        }}
      />
      {/* Lemenő nap */}
      <span
        className="absolute inset-0 rounded-full overflow-hidden transition-all duration-500"
        style={{
          background: "linear-gradient(180deg,#ffd27a 0%,#ff9a62 55%,#ff6f91 100%)",
          boxShadow: "0 0 10px 2px rgba(255,130,110,0.7), inset -2px -2px 4px rgba(150,40,80,0.35)",
          opacity: theme === "dusk" ? 1 : 0,
          transform: theme === "dusk" ? "scale(1)" : "scale(0.6)",
        }}
      >
        <span className="absolute inset-x-0 top-[62%] h-[1.5px] bg-[#ffffff]/70" />
        <span className="absolute inset-x-[3px] top-[76%] h-[1.5px] bg-[#ffffff]/50" />
      </span>
      {/* Hold */}
      <span
        className="absolute inset-0 rounded-full transition-all duration-500"
        style={{
          background: "radial-gradient(circle at 35% 30%,#ffffff 0%,#e3e9f4 55%,#b9c4d8 100%)",
          boxShadow: "0 0 10px 2px rgba(200,215,255,0.55), inset -2px -2px 4px rgba(80,95,130,0.35)",
          opacity: theme === "dark" ? 1 : 0,
          transform: theme === "dark" ? "rotate(0deg) scale(1)" : "rotate(90deg) scale(0.6)",
        }}
      >
        <span className="absolute left-[22%] top-[28%] h-[18%] w-[18%] rounded-full bg-[#9aa7bf]/70" />
        <span className="absolute left-[55%] top-[55%] h-[24%] w-[24%] rounded-full bg-[#9aa7bf]/60" />
        <span className="absolute left-[58%] top-[22%] h-[12%] w-[12%] rounded-full bg-[#9aa7bf]/60" />
      </span>
    </>
  );
}

const TRACK =
  "theme-toggle relative isolate shrink-0 rounded-full overflow-hidden select-none ring-1 ring-inset ring-black/10 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35),0_4px_14px_rgba(0,0,0,0.18)]";

export default function ThemeToggle({
  className = "",
  variant = "full",
}: {
  className?: string;
  variant?: "full" | "compact";
}) {
  const theme = useTheme();
  const index = OPTIONS.findIndex((o) => o.mode === theme);
  const next = OPTIONS[(index + 1) % OPTIONS.length];

  // Kompakt (mobil fejléc): egy kerek gomb, ami körbe vált Nappal → Alkony → Éjszaka
  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={() => applyTheme(next.mode)}
        aria-label={`Megjelenés: ${OPTIONS[index].label}. Váltás erre: ${next.label}`}
        title={`Váltás: ${next.label}`}
        className={`${TRACK} h-10 w-10 cursor-pointer active:scale-90 transition-transform outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${className}`}
      >
        <Sky theme={theme} compact />
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2">
          <Celestial theme={theme} />
        </span>
      </button>
    );
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      applyTheme(OPTIONS[(index + 1) % OPTIONS.length].mode);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      applyTheme(OPTIONS[(index + OPTIONS.length - 1) % OPTIONS.length].mode);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Megjelenés: nappal, alkony vagy éjszaka"
      onKeyDown={onKeyDown}
      className={`${TRACK} h-9 w-[116px] p-1 ${className}`}
    >
      <Sky theme={theme} />

      {/* Csúszó gomb */}
      <span
        aria-hidden="true"
        className="absolute top-1 left-1 h-7 w-7 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
        style={{ transform: `translateX(${4 + index * 36}px)` }}
      >
        <Celestial theme={theme} />
      </span>

      {/* Kattintható szegmensek */}
      <div className="relative z-10 grid h-full grid-cols-3">
        {OPTIONS.map(({ mode, label, Icon }, i) => {
          const active = mode === theme;
          return (
            <button
              key={mode}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={label}
              title={label}
              tabIndex={active ? 0 : -1}
              onClick={() => applyTheme(mode)}
              className="group flex h-full items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#ffffff]/80 cursor-pointer"
            >
              <Icon
                className={`h-3.5 w-3.5 transition-all duration-300 ${
                  active ? "opacity-0 scale-50" : "opacity-75 group-hover:opacity-100 group-hover:scale-110"
                } ${theme === "light" ? "text-[#0c3a63]" : "text-[#ffffff]"}`}
                strokeWidth={2.4}
                aria-hidden="true"
                style={{ transitionDelay: active ? "0ms" : `${Math.abs(i - index) * 40}ms` }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
