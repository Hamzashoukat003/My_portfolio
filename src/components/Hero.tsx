"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/config/portfolio.config";
import { scrollToId } from "@/lib/scroll";

/* Terracotta hero palette (scoped to this section only) */
const T = {
  base: "#a8603d",
  glow: "#cf7a4e",
  deep: "#6f2d1b",
  cream: "#FCEFE6",
  creamMuted: "#F3D4C2",
  accent: "#F4D6B8",
};

const ease = [0.16, 1, 0.3, 1] as const;
const up = {
  hidden: { opacity: 0, y: 22 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: d } }),
};

export default function Hero() {
  const h = portfolio.hero;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-start overflow-hidden"
      style={{ backgroundColor: T.base }}
    >
      {/* warm lighting on the terracotta backdrop (matches the scene's room) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: `radial-gradient(75% 65% at 80% 16%, ${T.glow}, transparent 60%),
            linear-gradient(170deg, ${T.base} 0%, ${T.deep} 100%)`,
        }}
      />

      {/* ---------- SCENE IMAGE: contained panel on the right.
           object-contain shows the full scene, so the head is never cropped. */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-10 w-full origin-bottom-right sm:w-[62%] md:w-[50%] md:scale-[0.97] lg:w-[48%]"
        style={{ maxHeight: "82svh" }}
        aria-hidden="true"
      >
        <div className="relative aspect-video w-full">
          <Image
            src={h.image}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain"
          />
        </div>
        {/* feather the left edge into the terracotta backdrop */}
        <div
          className="absolute inset-y-0 left-0 hidden w-[16%] md:block"
          style={{ background: `linear-gradient(to right, ${T.base}, transparent)` }}
        />
      </div>

      {/* mobile: darken the top where the text sits */}
      <div
        className="pointer-events-none absolute inset-0 z-[15] md:hidden"
        style={{ background: `linear-gradient(180deg, ${T.deep}f2 0%, ${T.deep}aa 40%, transparent 74%)` }}
        aria-hidden="true"
      />

      {/* header-safe band: keeps the nav readable with a clear area under it */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[18] h-24"
        style={{ background: `linear-gradient(to bottom, ${T.deep}cc, transparent)` }}
        aria-hidden="true"
      />

      {/* ---------- LEFT TEXT ---------- */}
      <div className="relative z-20 mx-auto w-[min(1320px,92vw)] min-w-0">
        <div className="w-full max-w-[88vw] pt-28 [overflow-wrap:anywhere] sm:max-w-xl md:max-w-[32rem] md:pt-[15vh]">
          <motion.p custom={0.05} variants={up} initial="hidden" animate="show"
            className="mb-6 font-body text-[0.7rem] uppercase tracking-[0.28em]" style={{ color: T.accent }}>
            {h.label}
          </motion.p>

          <motion.h1 custom={0.15} variants={up} initial="hidden" animate="show"
            className="font-serif font-medium leading-[1.03]" style={{ color: T.cream, fontSize: "clamp(2.2rem,4.8vw,4.2rem)" }}>
            {h.heading}
          </motion.h1>

          <motion.p custom={0.26} variants={up} initial="hidden" animate="show"
            className="mt-5 font-serif italic leading-snug" style={{ color: T.accent, fontSize: "clamp(1.2rem,2.6vw,1.9rem)" }}>
            {h.tagline}
          </motion.p>

          <motion.p custom={0.36} variants={up} initial="hidden" animate="show"
            className="mt-6 max-w-md font-body text-sm leading-relaxed sm:text-base" style={{ color: T.creamMuted }}>
            {h.description}
          </motion.p>

          <motion.div custom={0.48} variants={up} initial="hidden" animate="show" className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => scrollToId("projects")} data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-body text-sm font-semibold transition-transform duration-300 hover:scale-[1.03]"
              style={{ backgroundColor: T.cream, color: "#7a2f1a" }}>
              Explore My Work <ArrowUpRight size={16} />
            </button>
            <button onClick={() => scrollToId("contact")} data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full border px-7 py-3.5 font-body text-sm font-semibold transition-colors duration-300 hover:bg-white/10"
              style={{ borderColor: "rgba(252,239,230,0.45)", color: T.cream }}>
              Let&apos;s Connect
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
