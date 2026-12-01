"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Volume2, VolumeX, Play } from "lucide-react";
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

const INTRO_AUDIO = "/audio/intro.m4a";

const ease = [0.16, 1, 0.3, 1] as const;
const up = {
  hidden: { opacity: 0, y: 22 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: d } }),
};

type IntroState = "idle" | "playing" | "done";

export default function Hero() {
  const h = portfolio.hero;
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const lock = useRef(false); // prevents re-starting the intro
  const autoAttempted = useRef(false); // audible autoplay is attempted at most once
  const consumed = useRef(false); // played/stopped already — resets on each page load
  const gestureCleanup = useRef<null | (() => void)>(null); // first-gesture starter (only while Home is on screen)
  const [intro, setIntro] = useState<IntroState>("idle");

  // In-memory (per page load): the intro won't replay on scroll-back within a
  // visit, but a fresh reload lets it play again.
  const alreadyPlayed = () => consumed.current;

  // Intro is consumed: stop the voice-over, don't replay (until next reload).
  const markDone = useCallback(() => {
    consumed.current = true;
    lock.current = true;
    const a = audioRef.current;
    if (a) { a.pause(); a.muted = true; }
    setIntro("done");
  }, []);

  // Start the one-shot voice-over, synced to the video from the top.
  const startIntro = useCallback(() => {
    if (lock.current || alreadyPlayed()) {
      if (alreadyPlayed()) { lock.current = true; setIntro("done"); }
      return;
    }
    const a = audioRef.current;
    const v = videoRef.current;
    if (!a) return;
    lock.current = true;
    try { a.currentTime = 0; } catch {}
    if (v) { try { v.currentTime = 0; } catch {} v.play().catch(() => {}); }
    a.muted = false;
    a.volume = 1;
    a.play()
      .then(() => setIntro("playing"))
      .catch(() => { lock.current = false; setIntro("idle"); }); // autoplay blocked → offer a button
  }, []);

  // Arm a one-time "start on first interaction" — but ONLY while Home is on
  // screen. Browsers block silent-page autoplay-with-sound, so this lets the
  // intro start on the visitor's first gesture on the home page (a click in
  // another section never has this armed, so it won't trigger there).
  const armGesture = useCallback(() => {
    // NOTE: do not bail on lock here — the autoplay attempt sets lock synchronously,
    // and if it's blocked we still need this gesture starter armed.
    if (gestureCleanup.current || alreadyPlayed()) return;
    const onGesture = () => {
      if (!lock.current && !alreadyPlayed()) startIntro();
      gestureCleanup.current?.();
    };
    const cleanup = () => {
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
      gestureCleanup.current = null;
    };
    gestureCleanup.current = cleanup;
    window.addEventListener("pointerdown", onGesture, { once: true });
    window.addEventListener("keydown", onGesture, { once: true });
  }, [startIntro]);

  // Stop the voice-over when the tab becomes hidden (never resumes on its own).
  useEffect(() => {
    const onHidden = () => {
      if (document.hidden) {
        const a = audioRef.current;
        if (a && !a.paused && !a.muted) markDone();
      }
    };
    document.addEventListener("visibilitychange", onHidden);
    return () => document.removeEventListener("visibilitychange", onHidden);
  }, [markDone]);

  // Voice-over finished naturally → consumed.
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onEnded = () => markDone();
    a.addEventListener("ended", onEnded);
    return () => a.removeEventListener("ended", onEnded);
  }, [markDone]);

  // The voice-over is tied to the Home section:
  //  - attempt audible autoplay once, only while Home is on screen
  //  - the moment Home leaves the viewport, pause + mute + consume (no replay)
  useEffect(() => {
    const el = document.getElementById("home");
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (!e) return;
        if (e.intersectionRatio >= 0.5) {
          if (!lock.current && !alreadyPlayed()) {
            if (!autoAttempted.current) {
              autoAttempted.current = true;
              startIntro(); // try audible autoplay (works where the browser allows it)
            }
            armGesture(); // otherwise the first gesture on Home starts it
          }
        } else if (e.intersectionRatio < 0.4) {
          gestureCleanup.current?.(); // leaving Home disarms the starter
          const a = audioRef.current;
          if (a && !a.paused && !a.muted) markDone();
        }
      },
      { threshold: [0, 0.4, 0.5, 1] }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      gestureCleanup.current?.();
    };
  }, [markDone, startIntro, armGesture]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-start overflow-hidden"
      style={{ backgroundColor: T.base }}
    >
      {/* warm lighting on the terracotta backdrop (matches the video's room) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: `radial-gradient(75% 65% at 80% 16%, ${T.glow}, transparent 60%),
            linear-gradient(170deg, ${T.base} 0%, ${T.deep} 100%)`,
        }}
      />

      {/* separate one-shot voice-over (background video stays muted) */}
      <audio ref={audioRef} src={INTRO_AUDIO} preload="auto" />

      {/* ---------- FLOW VIDEO: contained panel on the right (boxed hero).
           object-contain shows the full 16:9 scene, so the head is never cropped. */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-10 w-full origin-bottom-right sm:w-[62%] md:w-[50%] md:scale-[0.97] lg:w-[48%]"
        style={{ maxHeight: "82svh" }}
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          className="aspect-video h-auto w-full object-contain"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={h.poster}
        >
          <source src={h.video} type="video/mp4" />
        </video>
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

      {/* Intro audio control — only while idle (blocked) or playing; hidden once done */}
      {intro !== "done" && (
        <button
          onClick={() => (intro === "playing" ? markDone() : startIntro())}
          data-cursor="hover"
          aria-label={intro === "playing" ? "Stop introduction" : "Play introduction"}
          className="absolute bottom-6 right-6 z-30 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-body text-xs backdrop-blur transition-colors duration-300"
          style={{ borderColor: "rgba(252,239,230,0.4)", color: T.cream, backgroundColor: "rgba(40,16,9,0.4)" }}
        >
          {intro === "playing" ? <Volume2 size={15} /> : intro === "idle" ? <Play size={14} /> : <VolumeX size={15} />}
          <span className="hidden sm:inline">
            {intro === "playing" ? "Playing intro" : "Play introduction"}
          </span>
        </button>
      )}
    </section>
  );
}
