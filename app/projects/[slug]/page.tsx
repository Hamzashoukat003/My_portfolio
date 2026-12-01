import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { portfolio } from "@/config/portfolio.config";
import GeneraliArchitecture from "@/components/illustrations/GeneraliArchitecture";
import SuthraFieldOps from "@/components/illustrations/SuthraFieldOps";
import BybErp from "@/components/illustrations/BybErp";
import VooConnect from "@/components/illustrations/VooConnect";
import AnsNetwork from "@/components/illustrations/AnsNetwork";
import RiderApp from "@/components/illustrations/RiderApp";
import BehaviorML from "@/components/illustrations/BehaviorML";

const ILLUS: Record<string, ComponentType> = {
  "generali-catmap": GeneraliArchitecture,
  "bill-recovery-system": SuthraFieldOps,
  "byb-erp": BybErp,
  "vooconnect": VooConnect,
  "ans-network-services": AnsNetwork,
  "ride-safr": RiderApp,
  "student-behavior-detection": BehaviorML,
};

const ACCENT = "#C77B4E";

export function generateStaticParams() {
  return portfolio.projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = portfolio.projects.find((x) => x.slug === params.slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.name} — ${portfolio.name}`,
    description: p.description,
    openGraph: { title: `${p.name} — ${portfolio.name}`, description: p.description },
  };
}

/** Renders a section only when real content exists (no placeholders). */
function Section({ label, children }: { label: string; children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <div className="border-t border-white/10 py-8">
      <h2 className="font-body text-xs uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
        {label}
      </h2>
      <div className="mt-3 max-w-3xl font-body text-base leading-relaxed text-white/75">{children}</div>
    </div>
  );
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const idx = portfolio.projects.findIndex((p) => p.slug === params.slug);
  const project = portfolio.projects[idx];
  if (!project) notFound();

  const next = portfolio.projects[(idx + 1) % portfolio.projects.length];
  const Illus = ILLUS[project.slug];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    about: project.category,
    description: project.description,
    keywords: project.tech.join(", "),
    url: `${portfolio.seo.url}/projects/${project.slug}`,
    creator: { "@type": "Person", name: portfolio.name, url: portfolio.seo.url },
  };

  return (
    <main className="relative mx-auto w-[min(1100px,92vw)] pb-28" style={{ color: "#EDE6DC" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* top bar */}
      <header className="flex items-center justify-between py-7">
        <Link href="/" className="font-serif text-lg text-white" aria-label="Home">
          {portfolio.monogram}
        </Link>
        <Link
          href="/#projects"
          data-cursor="hover"
          className="inline-flex items-center gap-2 font-body text-sm text-white/60 transition-colors hover:text-white"
        >
          <ArrowLeft size={16} /> All work
        </Link>
      </header>

      {/* hero */}
      <section className="pt-8">
        <span className="font-body text-xs uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
          {project.category}
        </span>
        <h1 className="mt-4 font-serif font-medium text-white" style={{ fontSize: "clamp(2.4rem,6vw,4.4rem)", lineHeight: 1.04 }}>
          {project.name}
        </h1>
        <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-white/75">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="rounded-full border border-white/10 px-3 py-1 font-body text-xs text-white/80">
              {t}
            </span>
          ))}
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black"
            style={{ backgroundColor: ACCENT }}
          >
            <ExternalLink size={15} /> Live project
          </a>
        )}
      </section>

      {/* illustration */}
      {Illus && (
        <div className="mt-12 aspect-video w-full overflow-hidden rounded-2xl border border-white/10">
          <Illus />
        </div>
      )}

      {/* body — only real sections */}
      <div className="mt-14">
        <Section label="Overview">{project.overview}</Section>
        <Section label="Challenge">{project.challenge}</Section>
        <Section label="Strategy">{project.strategy}</Section>
        <Section label="Process">{project.process}</Section>
        <Section label="Deliverables">
          {project.deliverables && project.deliverables.length > 0 ? (
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3 text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
                  {d}
                </li>
              ))}
            </ul>
          ) : undefined}
        </Section>
        <Section label="Results">
          {project.results && project.results.length > 0 ? (
            <ul className="space-y-2">
              {project.results.map((r) => (
                <li key={r} className="text-white/85">{r}</li>
              ))}
            </ul>
          ) : undefined}
        </Section>
      </div>

      {/* next project */}
      <Link
        href={`/projects/${next.slug}`}
        data-cursor="hover"
        className="mt-16 flex items-center justify-between rounded-2xl border border-white/10 p-7 transition-colors hover:border-white/30"
      >
        <div>
          <span className="font-body text-xs uppercase tracking-[0.2em] text-white/50">Next project</span>
          <div className="mt-1 font-serif text-2xl text-white">{next.name}</div>
        </div>
        <ArrowRight size={22} style={{ color: ACCENT }} />
      </Link>
    </main>
  );
}
