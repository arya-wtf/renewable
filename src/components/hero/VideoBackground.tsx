"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  className?: string;
};

// 250ms fade-in on first load, then seamless loop by seeking to 0 at
// LOOP_AT_SECONDS — no fade-out, so the loop is invisible (no black frame).
const LOOP_AT_SECONDS = 9;

export default function VideoBackground({ src, className }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);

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

    const fadeIn = () => {
      cancelRaf();
      const startOpacity = parseFloat(video.style.opacity || "0");
      const startTime = performance.now();
      const delta = 1 - startOpacity;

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
      fadeIn();
    };

    const onTimeUpdate = () => {
      if (video.currentTime >= LOOP_AT_SECONDS) {
        video.currentTime = 0;
      }
    };

    video.style.opacity = "0";
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("timeupdate", onTimeUpdate);

    if (video.readyState >= 2) onLoadedData();

    return () => {
      cancelRaf();
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("timeupdate", onTimeUpdate);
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
