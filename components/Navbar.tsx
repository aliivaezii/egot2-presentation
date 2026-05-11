"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Hero",       href: "#hero" },
  { label: "Background", href: "#background" },
  { label: "EgoT2-g",   href: "#egot2g" },
  { label: "Setup",      href: "#setup" },
  { label: "Table 5",   href: "#table5" },
  { label: "Table 6",   href: "#table6" },
  { label: "Visuals",   href: "#visuals" },
  { label: "Conclusion", href: "#conclusion" },
  { label: "Outlook",   href: "#outlook" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-blue/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
        <a
          href="#hero"
          className="text-brand-blue font-black text-lg tracking-tight hover:text-brand-accent transition-colors"
        >
          EgoT2
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold text-brand-navy/70 hover:text-brand-blue transition-colors uppercase tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 group"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-brand-navy transition-all duration-300 ${
              open ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-brand-navy transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-brand-navy transition-all duration-300 ${
              open ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white border-t border-brand-blue/10 px-4 pb-4 pt-2 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm font-semibold text-brand-navy/80 hover:text-brand-blue transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
