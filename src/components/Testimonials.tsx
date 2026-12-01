"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { portfolio } from "@/config/portfolio.config";
import Reveal from "./Reveal";

/**
 * Testimonials — minimal premium carousel. Renders NOTHING until genuine
 * testimonials are added to portfolio.config.ts (never fabricated).
 */
export default function Testimonials() {
  const items = portfolio.testimonials;
  const [i, setI] = useState(0);

  if (!items || items.length === 0) return null; // hidden until real ones exist

  const t = items[i];
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  return (
    <section className="relative z-10 border-t border-white/5 py-28">
      <div className="mx-auto w-[min(1000px,92vw)] text-center">
        <Reveal>
          <span className="font-body text-xs uppercase tracking-label text-accent">
            // Testimonials
          </span>
          <Quote size={32} className="mx-auto mt-6 text-accent/70" />
          <blockquote className="mx-auto mt-6 max-w-3xl font-display text-2xl leading-relaxed text-ink sm:text-3xl">
            “{t.quote}”
          </blockquote>

          <div className="mt-8 flex items-center justify-center gap-4">
            {t.photo && (
              <Image
                src={t.photo}
                alt={t.name}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
            )}
            <div className="text-left">
              <div className="font-body font-semibold text-ink">{t.name}</div>
              <div className="font-body text-sm text-muted">
                {t.title}, {t.company}
              </div>
            </div>
          </div>

          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() => go(-1)}
                aria-label="Previous"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-muted hover:border-accent hover:text-accent"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-muted hover:border-accent hover:text-accent"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
