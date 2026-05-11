"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  // Teammates' slides (1–12)
  { label: "Title",       href: "#hero" },
  { label: "Intro",       href: "#intro" },
  { label: "Prior Work",  href: "#prior-work" },
  { label: "Motivation",  href: "#motivation" },
  { label: "EgoT2-s",    href: "#egot2s" },
  { label: "Dataset",     href: "#dataset" },
  { label: "Eval Setup",  href: "#eval-setup" },
  { label: "Results-s",   href: "#results-s" },
  // My part — Slides 13–19
  { label: "EgoT2-g ★",  href: "#egot2g",     mine: true },
  { label: "Setup",       href: "#setup",       mine: true },
  { label: "Table 5",    href: "#table5",      mine: true },
  { label: "Table 6",    href: "#table6",      mine: true },
  { label: "Visuals",    href: "#visuals",     mine: true },
  { label: "Conclusion", href: "#conclusion",  mine: true },
  { label: "Outlook",    href: "#outlook",     mine: true },
];

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="2"  x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="2"  y1="12" x2="4"  y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
      <line x1="4.93"  y1="4.93"  x2="6.34"  y2="6.34" />
      <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
      <line x1="4.93"  y1="19.07" x2="6.34"  y2="17.66" />
      <line x1="17.66" y1="6.34"  x2="19.07" y2="4.93" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("egot2-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored ? stored === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("egot2-theme", next ? "dark" : "light");
  }

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md border-b border-brand-blue/10 dark:border-slate-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
        {/* Logo */}
        <a
          href="#hero"
          className="text-brand-blue dark:text-sky-400 font-black text-lg tracking-tight hover:text-brand-accent transition-colors flex-shrink-0"
        >
          EgoT2
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center mx-4 overflow-x-auto">
          {NAV_LINKS.map((link, i) => {
            const isMine = (link as { mine?: boolean }).mine;
            const showDot = isMine && i > 0 && !(NAV_LINKS[i - 1] as { mine?: boolean }).mine;
            return (
              <span key={link.href} className="flex items-center">
                {showDot && (
                  <span className="w-px h-4 bg-brand-blue/20 dark:bg-slate-600 mx-1" />
                )}
                <a
                  href={link.href}
                  className={`px-1.5 py-1 text-[10px] font-semibold uppercase tracking-wide whitespace-nowrap transition-colors rounded ${
                    isMine
                      ? "text-brand-accent/80 hover:text-brand-accent"
                      : "text-brand-navy/60 dark:text-slate-300/60 hover:text-brand-blue dark:hover:text-sky-400"
                  }`}
                >
                  {link.label}
                </a>
              </span>
            );
          })}
        </div>

        {/* Theme toggle + hamburger */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-1.5 rounded-lg text-brand-navy/55 dark:text-slate-300/60 hover:text-brand-blue dark:hover:text-sky-400 hover:bg-brand-light dark:hover:bg-slate-700 transition-colors"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-6 bg-brand-navy dark:bg-slate-200 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 w-6 bg-brand-navy dark:bg-slate-200 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-brand-navy dark:bg-slate-200 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-brand-blue/10 dark:border-slate-700 px-4 pb-4 pt-2 grid grid-cols-2 gap-x-4 gap-y-2.5">
          <p className="col-span-2 text-[10px] uppercase tracking-widest text-brand-navy/40 dark:text-slate-500 font-bold pb-1 border-b border-brand-blue/10 dark:border-slate-700">
            Teammates · Slides 1–12
          </p>
          {NAV_LINKS.filter((l) => !(l as { mine?: boolean }).mine).map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-brand-navy/80 dark:text-slate-200 hover:text-brand-blue dark:hover:text-sky-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <p className="col-span-2 text-[10px] uppercase tracking-widest text-brand-accent/60 font-bold pb-1 border-b border-brand-accent/15 mt-2">
            Ali Vaezi · Slides 13–19
          </p>
          {NAV_LINKS.filter((l) => (l as { mine?: boolean }).mine).map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-brand-accent/80 hover:text-brand-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
