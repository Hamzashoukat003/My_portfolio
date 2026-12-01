"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  Loader2,
  Check,
  AlertCircle,
  Copy,
} from "lucide-react";
import { portfolio } from "@/config/portfolio.config";
import Reveal from "./Reveal";

type Status = "idle" | "loading" | "success" | "error" | "mailto";

type Fields = { name: string; email: string; projectType: string; budget: string; details: string };

const EMPTY: Fields = {
  name: "",
  email: "",
  projectType: portfolio.contact.projectTypes[0],
  budget: portfolio.contact.budgets[0],
  details: "",
};

function CopyChip({ icon, value, href }: { icon: React.ReactNode; value: string; href: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard blocked — the link still works */
    }
  };
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-surface px-4 py-3">
      <a href={href} className="flex items-center gap-3 font-body text-sm text-ink">
        <span className="text-accent">{icon}</span>
        {value}
      </a>
      <button
        onClick={copy}
        aria-label={`Copy ${value}`}
        className="text-muted transition-colors hover:text-accent"
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
      </button>
    </div>
  );
}

export default function Contact() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof Fields, v: string) => {
    setF((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (f.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email.";
    if (f.details.trim().length < 10) e.details = "Tell me a little more (10+ characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status === "loading") return;
    if (!validate()) return;

    const endpoint = portfolio.contact.endpoint;

    // No backend configured yet → open the visitor's email client with a
    // prefilled draft. We do NOT claim a successful server submission.
    if (!endpoint) {
      const subject = `New project enquiry — ${f.name}`;
      const body = `Name: ${f.name}\nEmail: ${f.email}\nProject type: ${f.projectType}\nBudget: ${f.budget}\n\n${f.details}`;
      window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    try {
      setStatus("loading");
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setF(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  const inputCls =
    "w-full rounded-xl border bg-bg px-4 py-3 font-body text-sm text-ink placeholder:text-muted/50 outline-none transition-colors focus:border-accent";

  return (
    <section id="contact" className="relative z-10 border-t border-white/5 py-28">
      <div className="spotlight pointer-events-none absolute inset-x-0 top-0 -z-10 h-[360px]" />
      <div className="mx-auto grid w-[min(1320px,92vw)] grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <span className="font-body text-xs uppercase tracking-label text-accent">
              06 — Contact
            </span>
            <h2 className="display mt-4 text-[clamp(2.4rem,6vw,4.4rem)] text-ink">
              {portfolio.contact.headline}
            </h2>

            {portfolio.available && (
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/60 px-4 py-2 text-xs uppercase tracking-label text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {portfolio.availabilityText}
              </span>
            )}
          </Reveal>

          {/* quick contact + socials */}
          <Reveal delay={60}>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <CopyChip icon={<Mail size={16} />} value={portfolio.email} href={`mailto:${portfolio.email}`} />
              <CopyChip
                icon={<Phone size={16} />}
                value={portfolio.phone}
                href={`tel:${portfolio.phone.replace(/\s/g, "")}`}
              />
            </div>
            <div className="mt-4 flex gap-3">
              {portfolio.socials
                .filter((s) => s.href.startsWith("http"))
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    data-cursor="hover"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {s.label === "LinkedIn" ? <Linkedin size={17} /> : <Github size={17} />}
                  </a>
                ))}
            </div>
          </Reveal>
        </div>

        {/* form (right column) */}
        <div>
          <Reveal delay={100}>
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="sr-only">Full name</label>
                  <input
                    id="c-name"
                    value={f.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Full name"
                    aria-invalid={!!errors.name}
                    className={`${inputCls} ${errors.name ? "border-red-400/70" : "border-white/10"}`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="sr-only">Email</label>
                  <input
                    id="c-email"
                    type="email"
                    value={f.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="Email address"
                    aria-invalid={!!errors.email}
                    className={`${inputCls} ${errors.email ? "border-red-400/70" : "border-white/10"}`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-type" className="sr-only">Project type</label>
                  <select
                    id="c-type"
                    value={f.projectType}
                    onChange={(e) => set("projectType", e.target.value)}
                    className={`${inputCls} border-white/10`}
                  >
                    {portfolio.contact.projectTypes.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-budget" className="sr-only">Estimated budget</label>
                  <select
                    id="c-budget"
                    value={f.budget}
                    onChange={(e) => set("budget", e.target.value)}
                    className={`${inputCls} border-white/10`}
                  >
                    {portfolio.contact.budgets.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="c-details" className="sr-only">Project details</label>
                <textarea
                  id="c-details"
                  value={f.details}
                  onChange={(e) => set("details", e.target.value)}
                  placeholder="Tell me about your project…"
                  rows={5}
                  aria-invalid={!!errors.details}
                  className={`${inputCls} resize-y ${errors.details ? "border-red-400/70" : "border-white/10"}`}
                />
                {errors.details && <p className="mt-1 text-xs text-red-400">{errors.details}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03] disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <><Loader2 size={16} className="animate-spin" /> Sending…</>
                  ) : (
                    <><Send size={16} /> Send message</>
                  )}
                </button>

                {status === "success" && (
                  <span className="inline-flex items-center gap-1.5 font-body text-sm text-green-400">
                    <Check size={15} /> Message sent — I&apos;ll be in touch soon.
                  </span>
                )}
                {status === "mailto" && (
                  <span className="inline-flex items-center gap-1.5 font-body text-sm text-muted">
                    <Mail size={15} /> Your email draft is ready. If it didn&apos;t open, write to{" "}
                    {portfolio.email}.
                  </span>
                )}
                {status === "error" && (
                  <span className="inline-flex items-center gap-1.5 font-body text-sm text-red-400">
                    <AlertCircle size={15} /> Something went wrong — please email me directly.
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
