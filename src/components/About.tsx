"use client";

import { portfolio } from "@/config/portfolio.config";
import Reveal from "./Reveal";

/* Cream editorial palette (scoped to this section) */
const C = {
  bg: "#F5F1E9",
  heading: "#2B2621",
  body: "#5E554C",
  accent: "#B65335",
};

/**
 * About — warm cream editorial section. Heading on the left, biography on the
 * right (no portrait).
 */
export default function About() {
  const { about } = portfolio;

  return (
    <section id="about" className="relative z-10 py-24 md:py-32" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto grid w-[min(1120px,90vw)] grid-cols-1 gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        {/* left — label + heading */}
        <div>
          <Reveal>
            <span className="font-body text-xs font-medium uppercase tracking-[0.22em]" style={{ color: C.accent }}>
              01 — About
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h2
              className="mt-5 font-serif font-medium"
              style={{ color: C.heading, fontSize: "clamp(2.1rem,4.4vw,3.4rem)", lineHeight: 1.08 }}
            >
              {about.headline}
            </h2>
          </Reveal>
        </div>

        {/* right — biography */}
        <div className="md:pt-2">
          <div className="space-y-6">
            {about.bio.map((p, i) => (
              <Reveal key={i} delay={80 + 50 * i}>
                <p className="max-w-2xl font-body text-[1.075rem] leading-[1.9]" style={{ color: C.body }}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
