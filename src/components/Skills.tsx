"use client";

import { Award, GraduationCap } from "lucide-react";
import { portfolio } from "@/config/portfolio.config";
import Reveal from "./Reveal";

/**
 * Skills — premium showcase of tool groups, certifications and education.
 * No invented proficiency percentages; interactive hover on each chip.
 * Avatar recedes here (see ScrollCharacterController) so the grid is clear.
 */
export default function Skills() {
  return (
    <section id="skills" className="relative z-10 border-t border-white/5 py-28">
      <div className="mx-auto w-[min(1320px,92vw)]">
        <Reveal>
          <span className="font-body text-xs uppercase tracking-label text-accent">
            05 — Skills &amp; Tools
          </span>
          <h2 className="display mt-4 text-[clamp(2.2rem,5vw,3.6rem)] text-ink">
            The toolkit I build with.
          </h2>
        </Reveal>

        {/* Skill groups */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group, i) => (
            <Reveal key={group.group} delay={40 * i}>
              <div className="h-full rounded-2xl border border-white/10 bg-surface p-6 transition-colors duration-300 hover:border-accent/40">
                <h3 className="font-body text-xs uppercase tracking-label text-accent">
                  {group.group}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      data-cursor="hover"
                      className="cursor-default rounded-lg border border-white/10 bg-bg px-3 py-1.5 font-body text-sm text-ink/90 transition-colors duration-200 hover:border-accent hover:text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Certifications + Education */}
        <div
          className={`mt-6 grid grid-cols-1 gap-5 ${
            portfolio.certifications.length > 0 ? "lg:grid-cols-2" : ""
          }`}
        >
          {portfolio.certifications.length > 0 && (
            <Reveal>
              <div className="h-full rounded-2xl border border-white/10 bg-gradient-to-br from-accent/10 to-transparent p-6">
                <div className="flex items-center gap-3">
                  <Award size={18} className="text-accent" />
                  <h3 className="font-body text-xs uppercase tracking-label text-accent">
                    Certifications
                  </h3>
                </div>
                {portfolio.certifications.map((c) => (
                  <div key={c.name} className="mt-4">
                    <div className="display text-lg text-ink">{c.name}</div>
                    <div className="font-body text-sm text-muted">
                      {c.issuer} · {c.period}
                    </div>
                    <p className="mt-2 font-body text-sm leading-relaxed text-muted">{c.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal delay={60}>
            <div className="h-full rounded-2xl border border-white/10 bg-surface p-6">
              <div className="flex items-center gap-3">
                <GraduationCap size={18} className="text-accent" />
                <h3 className="font-body text-xs uppercase tracking-label text-accent">Education</h3>
              </div>
              {portfolio.education.map((e) => (
                <div key={e.school} className="mt-4">
                  <div className="display text-lg text-ink">{e.degree}</div>
                  <div className="font-body text-sm text-muted">{e.school}</div>
                  <div className="font-body text-xs uppercase tracking-label text-muted/70">
                    {e.period} · {e.location}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
