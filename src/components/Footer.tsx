"use client";

import { ArrowUp, Linkedin, Github, Mail } from "lucide-react";
import { portfolio } from "@/config/portfolio.config";
import { scrollToId } from "@/lib/scroll";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const ICON: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin size={17} />,
  GitHub: <Github size={17} />,
  Email: <Mail size={17} />,
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-white/10 bg-surface/40">
      <div className="mx-auto w-[min(1320px,92vw)] py-14">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          {/* brand */}
          <div className="max-w-xs">
            <div className="display text-2xl text-ink">
              <span className="text-accent">{portfolio.monogram[0]}</span>
              {portfolio.monogram.slice(1)}
            </div>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              {portfolio.designation} · {portfolio.location}. {portfolio.availabilityText}.
            </p>
          </div>

          {/* nav */}
          <nav className="flex flex-col gap-2">
            <span className="mb-1 font-body text-xs uppercase tracking-label text-muted/60">
              Navigate
            </span>
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollToId(n.id)}
                className="text-left font-body text-sm text-muted transition-colors hover:text-accent"
              >
                {n.label}
              </button>
            ))}
          </nav>

          {/* contact + socials */}
          <div className="flex flex-col gap-3">
            <span className="font-body text-xs uppercase tracking-label text-muted/60">Reach me</span>
            <a href={`mailto:${portfolio.email}`} className="font-body text-sm text-muted hover:text-accent">
              {portfolio.email}
            </a>
            <a
              href={`tel:${portfolio.phone.replace(/\s/g, "")}`}
              className="font-body text-sm text-muted hover:text-accent"
            >
              {portfolio.phone}
            </a>
            <div className="mt-2 flex gap-3">
              {portfolio.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {ICON[s.label] ?? <Mail size={17} />}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-body text-xs text-muted">
            © {year} {portfolio.name}. All rights reserved.
          </p>
          <button
            onClick={() => scrollToId("home")}
            data-cursor="hover"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-body text-xs text-muted transition-colors hover:border-accent hover:text-accent"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
