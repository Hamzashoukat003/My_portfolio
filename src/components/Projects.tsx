"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolio, type Project } from "@/config/portfolio.config";
import Reveal from "./Reveal";
import GeneraliArchitecture from "./illustrations/GeneraliArchitecture";
import SuthraFieldOps from "./illustrations/SuthraFieldOps";
import BybErp from "./illustrations/BybErp";
import VooConnect from "./illustrations/VooConnect";
import AnsNetwork from "./illustrations/AnsNetwork";
import RiderApp from "./illustrations/RiderApp";
import BehaviorML from "./illustrations/BehaviorML";

/* Charcoal palette (scoped to this section) */
const K = {
  bg: "#171513",
  text: "#EDE6DC",
  muted: "#9A8F84",
  accent: "#C77B4E",
  line: "rgba(255,255,255,0.09)",
};

export const ILLUS: Record<string, ComponentType> = {
  "generali-catmap": GeneraliArchitecture,
  "bill-recovery-system": SuthraFieldOps,
  "byb-erp": BybErp,
  "vooconnect": VooConnect,
  "ans-network-services": AnsNetwork,
  "ride-safr": RiderApp,
  "student-behavior-detection": BehaviorML,
};

function Card({ p, index, featured }: { p: Project; index: number; featured?: boolean }) {
  const Illus = ILLUS[p.slug];
  return (
    <Link
      href={`/projects/${p.slug}`}
      data-cursor="hover"
      className="group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-500 ease-cinematic hover:-translate-y-1.5"
      style={{ border: `1px solid ${K.line}`, backgroundColor: "#1c1915" }}
    >
      {/* visual */}
      <div className="relative aspect-video overflow-hidden" style={{ borderBottom: `1px solid ${K.line}` }}>
        <div className="h-full w-full transition-transform duration-700 ease-cinematic group-hover:scale-[1.04]">
          {Illus ? <Illus /> : <div className="h-full w-full" style={{ background: "#211c17" }} />}
        </div>
        {featured && (
          <span
            className="absolute right-4 top-4 rounded-full px-3 py-1 font-body text-[0.6rem] uppercase tracking-[0.16em]"
            style={{ backgroundColor: "rgba(199,123,78,0.92)", color: "#17130d" }}
          >
            Featured
          </span>
        )}
      </div>

      {/* text */}
      <div className={`flex flex-1 flex-col ${featured ? "p-7" : "p-6"}`}>
        <div className="flex items-center gap-3">
          <span className="font-serif text-sm" style={{ color: K.accent }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-body text-[0.68rem] uppercase tracking-[0.16em]" style={{ color: K.muted }}>
            {p.category}
          </span>
        </div>

        <h3
          className="mt-2 font-serif font-medium"
          style={{ color: K.text, fontSize: featured ? "clamp(1.5rem,2.4vw,2rem)" : "1.3rem", lineHeight: 1.12 }}
        >
          {p.name}
        </h3>

        <p
          className={`mt-3 font-body leading-relaxed ${featured ? "" : "line-clamp-3"}`}
          style={{ color: K.muted, fontSize: featured ? "0.98rem" : "0.9rem" }}
        >
          {p.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.slice(0, featured ? 6 : 4).map((t) => (
            <span key={t} className="rounded-full px-2.5 py-1 font-body text-[0.65rem]" style={{ border: `1px solid ${K.line}`, color: K.text }}>
              {t}
            </span>
          ))}
          {p.tech.length > (featured ? 6 : 4) && (
            <span className="rounded-full px-2.5 py-1 font-body text-[0.65rem]" style={{ border: `1px solid ${K.line}`, color: K.muted }}>
              +{p.tech.length - (featured ? 6 : 4)}
            </span>
          )}
        </div>

        <span className="mt-6 inline-flex items-center gap-2 font-body text-sm font-semibold" style={{ color: K.accent }}>
          View details <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}

export default function Projects() {
  const all = portfolio.projects; // all seven render — nothing is hidden
  const featured = all.filter((_, i) => i < 2);
  const rest = all.filter((_, i) => i >= 2);

  return (
    <section id="projects" className="relative z-10 py-24 md:py-32" style={{ backgroundColor: K.bg }}>
      <div className="mx-auto w-[min(1240px,92vw)]">
        <Reveal>
          <span className="font-body text-xs font-medium uppercase tracking-[0.22em]" style={{ color: K.accent }}>
            03 — Projects
          </span>
          <h2 className="mt-5 font-serif font-medium" style={{ color: K.text, fontSize: "clamp(2.2rem,5vw,3.8rem)", lineHeight: 1.04 }}>
            Things I&apos;ve built.
          </h2>
          <p className="mt-4 max-w-xl font-body text-base leading-relaxed" style={{ color: K.muted }}>
            A selection of software systems, backend engineering work and digital solutions I&apos;ve
            contributed to.
          </p>
        </Reveal>

        {/* featured (first two, larger) */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={60 * i}>
              <Card p={p} index={i} featured />
            </Reveal>
          ))}
        </div>

        {/* remaining five */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={40 * i}>
              <Card p={p} index={i + 2} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
