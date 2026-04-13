"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  className?: string;
};

// Custom rAF-based fade controller ported from the reference implementation.
// 250ms fade-in on load/loop start, 250ms fade-out at (duration - 0.55s),
// debounced by fadingOutRef to avoid repeat timeUpdate triggers.
export default function VideoBackground({ src, className }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      video.style.opacity = "1";
      video.removeAttribute("autoplay");
      return;
    }

    const FADE_MS = 250;

    const cancelRaf = () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const fadeTo = (target: number) => {
      cancelRaf();
      const startOpacity = parseFloat(video.style.opacity || "0");
      const startTime = performance.now();
      const delta = target - startOpacity;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / FADE_MS);
        const eased = t * (2 - t);
        video.style.opacity = String(startOpacity + delta * eased);
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
        }
      };
      rafRef.current = requestAnimationFrame(step);
    };

    const onLoadedData = () => {
      video.style.opacity = "0";
      video.play().catch(() => {});
      fadeTo(1);
    };

    const onTimeUpdate = () => {
      if (fadingOutRef.current) return;
      const remaining = video.duration - video.currentTime;
      if (!isFinite(remaining)) return;
      if (remaining <= 0.55) {
        fadingOutRef.current = true;
        fadeTo(0);
      }
    };

    const onEnded = () => {
      cancelRaf();
      video.style.opacity = "0";
      window.setTimeout(() => {
        try {
          video.currentTime = 0;
          video.play().catch(() => {});
          fadingOutRef.current = false;
          fadeTo(1);
        } catch {
          // noop
        }
      }, 100);
    };

    video.style.opacity = "0";
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);

    if (video.readyState >= 2) onLoadedData();

    return () => {
      cancelRaf();
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", onEnded);
    };
  }, []);

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className ?? ""}`}
      aria-hidden
    >
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        autoPlay
        preload="auto"
        style={{
          position: "absolute",
          width: "115%",
          height: "115%",
          left: "50%",
          top: "0",
          transform: "translateX(-50%)",
          objectFit: "cover",
          objectPosition: "top",
          opacity: 0,
        }}
      />
    </div>
  );
}
