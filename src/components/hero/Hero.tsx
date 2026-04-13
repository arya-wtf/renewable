"use client";

import { useEffect, useRef } from "react";
import VideoBackground from "./VideoBackground";

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          el.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden isolate">
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <VideoBackground src="/heroanimation.mp4" />
      </div>

      {/* Primary darkening gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(15,17,23,0.7) 0%, rgba(15,17,23,0.55) 35%, rgba(15,17,23,0.82) 75%, #0f1117 100%)",
        }}
      />
      {/* Nav readability gradient */}
      <div
        className="absolute inset-x-0 top-0 h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(15,17,23,0.7) 0%, transparent 100%)",
        }}
      />
      {/* Grain */}
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 container-x flex min-h-[100svh] flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-4xl text-center pt-32 pb-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur px-3 py-1.5 text-xs font-medium text-text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-energy shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
              Cable compliance for renewable energy
            </div>

            <h1 className="font-display mt-6 text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.02] text-white">
              The operating system for
              <br />
              cable risk and compliance.
            </h1>

            <p className="mt-6 mx-auto max-w-2xl text-lg text-text-secondary leading-relaxed">
              Stop guessing. Start quantifying. The first standardized platform
              for cable risk assessment and compliance in renewable energy.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#final-cta"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-strong hover:bg-primary-strong-hover px-6 py-3.5 text-sm font-semibold text-white transition shadow-[0_0_0_1px_rgba(14,165,233,0.5),0_10px_40px_-10px_rgba(14,165,233,0.6)]"
              >
                Book a Demo
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 backdrop-blur px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Join the Waitlist
              </a>
            </div>

            <p className="mt-8 text-xs uppercase tracking-[0.15em] text-text-muted">
              Aligned with IEC · ISO 55000 · National grid codes
            </p>
          </div>
        </div>

        <div className="pb-8 flex justify-center">
          <div className="scroll-cue flex flex-col items-center gap-2 text-text-muted text-[11px] uppercase tracking-[0.2em]">
            Scroll
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
