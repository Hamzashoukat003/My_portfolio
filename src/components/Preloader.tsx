"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/config/portfolio.config";

/**
 * Cinematic preloader: monogram + progress driven by real asset loading
 * (the hero avatar image + fonts), then a smooth reveal of the page.
 */
export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let current = 0;
    let settled = false;

    const set = (v: number) => {
      current = Math.max(current, Math.min(100, Math.round(v)));
      setProgress(current);
    };

    // Track the hero scene image (the first hero image actually shown).
    const img = new Image();
    let imgLoaded = false;
    img.onload = img.onerror = () => {
      imgLoaded = true;
    };
    img.src = portfolio.hero.image;

    // Track fonts.
    let fontsReady = false;
    const fontsPromise =
      (document as Document & { fonts?: FontFaceSet }).fonts?.ready ??
      Promise.resolve();
    fontsPromise.then(() => {
      fontsReady = true;
    });

    // Smoothly advance toward 90% while assets load, then finish.
    const tick = window.setInterval(() => {
      const assetBoost = (imgLoaded ? 50 : 0) + (fontsReady ? 20 : 0);
      const target = Math.min(90, current + 4 + assetBoost * 0.05);
      set(target);

      if (imgLoaded && fontsReady && !settled) {
        settled = true;
        set(100);
        window.setTimeout(() => setDone(true), 350);
        window.setTimeout(() => setHidden(true), 1150);
        window.clearInterval(tick);
      }
    }, 90);

    // Hard timeout so the site never gets stuck behind the loader.
    const failSafe = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        set(100);
        setDone(true);
        window.setTimeout(() => setHidden(true), 800);
        window.clearInterval(tick);
      }
    }, 5000);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(failSafe);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-bg transition-[opacity,transform] duration-700 ease-cinematic ${
        done ? "pointer-events-none translate-y-[-2%] opacity-0" : "opacity-100"
      }`}
      aria-hidden={done}
      role="status"
      aria-label="Loading"
    >
      {/* Monogram */}
      <div className="display mb-8 text-5xl tracking-tight text-ink sm:text-6xl">
        <span className="text-accent">{portfolio.monogram[0]}</span>
        {portfolio.monogram.slice(1)}
      </div>

      {/* Progress bar */}
      <div className="h-px w-56 overflow-hidden bg-white/10">
        <div
          className="h-full bg-accent transition-[width] duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 font-body text-xs uppercase tracking-label text-muted tabular-nums">
        {portfolio.name} — {String(progress).padStart(3, "0")}%
      </div>
    </div>
  );
}
