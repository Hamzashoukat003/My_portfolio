"use client";

import { portfolio } from "@/config/portfolio.config";
import Reveal from "./Reveal";

/* Cream editorial palette (scoped to this section) */
const C = {
  bg: "#F5F1E9",
  heading: "#2B2621",
  company: "#2B2621",
  body: "#5E554C",
  meta: "#8A7D72",
  accent: "#B65335",
  line: "rgba(43,38,33,0.14)",
};

/**
 * Experience — "Where I've worked." Warm cream, editorial, minimal.
 * Vertical entries with thin separators; current roles show a subtle
 * "Current" label (no conflicting dates). Historical iOS roles render
 * more compactly but remain visible.
 */
export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 md:py-36" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto w-[min(1100px,90vw)]">
        <Reveal>
          <span
            className="font-body text-xs font-medium uppercase tracking-[0.22em]"
            style={{ color: C.accent }}
          >
            02 — Experience
          </span>
          <h2
            className="mt-5 font-serif font-medium"
            style={{ color: C.heading, fontSize: "clamp(2rem,4.6vw,3.6rem)", lineHeight: 1.05 }}
          >
            Where I&apos;ve worked.
          </h2>
        </Reveal>

        <div className="mt-14">
          {portfolio.experience.map((job, i) => {
            const compact = job.compact;
            return (
              <Reveal key={`${job.company}-${i}`} delay={40 * i}>
                <div
                  className={`grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-[170px_1fr] ${
                    compact ? "py-7" : "py-9 md:py-11"
                  }`}
                  style={{ borderTop: `1px solid ${C.line}` }}
                >
                  {/* meta column: period or Current */}
                  <div className="pt-1">
                    {job.current ? (
                      <span
                        className="inline-flex items-center gap-2 font-body text-xs font-medium uppercase tracking-[0.18em]"
                        style={{ color: C.accent }}
                      >
                        <span
                          className="inline-block h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: C.accent }}
                        />
                        Current
                      </span>
                    ) : (
                      <span
                        className="font-body text-xs uppercase tracking-[0.14em]"
                        style={{ color: C.meta }}
                      >
                        {job.period}
                      </span>
                    )}
                  </div>

                  {/* main column */}
                  <div>
                    <h3
                      className="font-serif font-medium"
                      style={{
                        color: C.company,
                        fontSize: compact ? "clamp(1.3rem,2.4vw,1.6rem)" : "clamp(1.6rem,3vw,2.2rem)",
                        lineHeight: 1.1,
                      }}
                    >
                      {job.company}
                    </h3>
                    <div className="mt-1 font-body text-sm" style={{ color: C.accent }}>
                      {job.role}
                      {job.project && (
                        <span style={{ color: C.meta }}> · {job.project}</span>
                      )}
                    </div>

                    {job.description && (
                      <p
                        className="mt-3 max-w-2xl font-body leading-relaxed"
                        style={{ color: C.body, fontSize: compact ? "0.9rem" : "1rem" }}
                      >
                        {job.description}
                      </p>
                    )}

                    {job.tech && job.tech.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full px-3 py-1 font-body text-xs"
                            style={{ border: `1px solid ${C.line}`, color: C.body }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
