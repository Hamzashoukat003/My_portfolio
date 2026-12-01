"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolio } from "@/config/portfolio.config";
import { scrollToId } from "@/lib/scroll";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Active-section tracking.
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => !!el
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-cinematic ${
          scrolled ? "border-b border-white/10 bg-bg/70 backdrop-blur-xl" : "border-b border-white/5 backdrop-blur-[3px]"
        }`}
      >
        <div className="mx-auto flex w-[min(1320px,92vw)] items-center justify-between py-5">
          {/* Monogram / name */}
          <button
            onClick={() => go("home")}
            className="flex items-center gap-2 font-serif text-xl tracking-tight text-white"
            aria-label="Go to top"
          >
            <span className="font-semibold">{portfolio.monogram}</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className={`relative font-body text-sm transition-colors duration-300 ${
                  active === n.id
                    ? "text-white"
                    : scrolled
                      ? "text-muted hover:text-white"
                      : "text-white/70 hover:text-white"
                }`}
              >
                {n.label}
                {active === n.id && (
                  <span className="absolute -bottom-1.5 left-0 h-px w-full bg-white/70" />
                )}
              </button>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => go("contact")}
              className="hidden rounded-full px-5 py-2 font-body text-sm font-semibold transition-transform duration-300 hover:scale-[1.03] sm:block"
              style={{ backgroundColor: "#FCEFE6", color: "#7a2f1a" }}
            >
              Let&apos;s Talk
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-bg/95 backdrop-blur-xl transition-all duration-500 ease-cinematic md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {NAV.map((n, i) => (
          <button
            key={n.id}
            onClick={() => go(n.id)}
            style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
            className={`display text-3xl transition-all duration-500 ${
              active === n.id ? "text-accent" : "text-ink"
            } ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
          >
            {n.label}
          </button>
        ))}
        <button
          onClick={() => go("contact")}
          className="mt-6 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-black"
        >
          Let&apos;s Talk
        </button>
      </div>
    </>
  );
}
