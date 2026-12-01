"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/config/portfolio.config";
import { scrollToId } from "@/lib/scroll";
import Reveal from "./Reveal";

/**
 * Expertise — editorial list (not cards). Each row reveals a benefit line and
 * a CTA on hover, with the active row's number + name lifting in the accent.
 * Content sits on the left half; the persistent avatar gestures from the right.
 */
export default function Expertise() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="expertise" className="relative z-10 border-t border-white/5 py-28">
      <div className="mx-auto grid w-[min(1320px,92vw)] grid-cols-1 gap-10 md:grid-cols-[0.78fr_1.22fr] md:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <Reveal>
            <span className="font-body text-xs uppercase tracking-label text-accent">
              04 — Expertise
            </span>
            <h2 className="display mt-4 text-[clamp(2.2rem,5vw,3.6rem)] text-ink">
              What I Do Best.
            </h2>
            <p className="mt-4 max-w-sm font-body text-muted">
              A focused set of services built around reliable, scalable engineering.
            </p>
          </Reveal>
        </div>

        <div>
            {portfolio.services.map((s, i) => {
              const isActive = active === i;
              return (
                <Reveal key={s.no} delay={40 * i}>
                  <div
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive((v) => (v === i ? null : v))}
                    data-cursor="hover"
                    className="group relative grid cursor-default grid-cols-[auto_1fr_auto] items-center gap-5 border-t border-white/10 py-7 transition-colors duration-300 last:border-b"
                  >
                    {/* hover tint */}
                    <span
                      className={`pointer-events-none absolute inset-x-[-1rem] inset-y-0 -z-10 rounded-xl bg-gradient-to-r from-accent/10 to-transparent transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <span
                      className={`font-display text-sm tabular-nums transition-colors duration-300 ${
                        isActive ? "text-accent" : "text-muted"
                      }`}
                    >
                      {s.no}
                    </span>

                    <div>
                      <h3
                        className={`display text-2xl transition-[color,transform] duration-300 sm:text-3xl ${
                          isActive ? "translate-x-1.5 text-accent" : "text-ink"
                        }`}
                      >
                        {s.name}
                      </h3>
                      <div
                        className={`grid transition-all duration-500 ease-cinematic ${
                          isActive
                            ? "mt-2 grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <p className="overflow-hidden font-body text-sm leading-relaxed text-muted">
                          {s.description}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => scrollToId("contact")}
                      aria-label={s.cta ?? "Get in touch"}
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-accent bg-accent text-black"
                          : "border-white/15 text-muted"
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
    </section>
  );
}
