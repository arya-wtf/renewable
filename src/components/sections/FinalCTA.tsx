"use client";

import { useEffect, useRef } from "react";

const VB_W = 960;
const VB_H = 480;
const STEP = 80;

const V_LINES = Array.from(
  { length: Math.floor(VB_W / STEP) - 1 },
  (_, i) => (i + 1) * STEP
);
const H_LINES = Array.from(
  { length: Math.floor(VB_H / STEP) - 1 },
  (_, i) => (i + 1) * STEP
);
const DOTS = V_LINES.flatMap((x) => H_LINES.map((y) => ({ x, y })));

const DOT_INFLUENCE = 180;
const LINE_INFLUENCE = 140;
const MAX_SCALE = 2.6;
const MAX_PULL = 10;
const REST_DOT_OPACITY = 0.35;
const REST_LINE_OPACITY = 0.45;
const LERP = 0.18;

export default function FinalCTA() {
  const rootRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const dotRefs = useRef<(SVGGElement | null)[]>([]);
  const vLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const hLineRefs = useRef<(SVGLineElement | null)[]>([]);

  useEffect(() => {
    const disabled = window.matchMedia(
      "(hover: none), (prefers-reduced-motion: reduce)"
    ).matches;
    if (disabled) return;

    const root = rootRef.current;
    const svg = svgRef.current;
    const glow = glowRef.current;
    if (!root || !svg || !glow) return;

    const target = { x: -99999, y: -99999, pxX: 0, pxY: 0, active: false };
    const dotState = DOTS.map(() => ({ s: 1, tx: 0, ty: 0, o: REST_DOT_OPACITY }));
    const vState = V_LINES.map(() => REST_LINE_OPACITY);
    const hState = H_LINES.map(() => REST_LINE_OPACITY);
    const glowState = { x: 0.5, y: 0, a: 0.7 };

    const onMove = (e: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      target.x = (px / rect.width) * VB_W;
      target.y = (py / rect.height) * VB_H;
      target.pxX = px / rect.width;
      target.pxY = py / rect.height;
      target.active = true;
    };

    const onLeave = () => {
      target.active = false;
    };

    let raf = 0;
    const tick = () => {
      const active = target.active;

      for (let i = 0; i < DOTS.length; i++) {
        const g = dotRefs.current[i];
        if (!g) continue;
        const d = DOTS[i];
        const st = dotState[i];

        let ts = 1;
        let ttx = 0;
        let tty = 0;
        let to = REST_DOT_OPACITY;

        if (active) {
          const dx = target.x - d.x;
          const dy = target.y - d.y;
          const dist = Math.hypot(dx, dy);
          const f = Math.max(0, 1 - dist / DOT_INFLUENCE);
          const fe = f * f;
          ts = 1 + (MAX_SCALE - 1) * fe;
          const norm = dist || 1;
          ttx = (dx / norm) * MAX_PULL * fe;
          tty = (dy / norm) * MAX_PULL * fe;
          to = REST_DOT_OPACITY + (1 - REST_DOT_OPACITY) * fe;
        }

        st.s += (ts - st.s) * LERP;
        st.tx += (ttx - st.tx) * LERP;
        st.ty += (tty - st.ty) * LERP;
        st.o += (to - st.o) * LERP;

        g.setAttribute(
          "transform",
          `translate(${d.x + st.tx} ${d.y + st.ty}) scale(${st.s})`
        );
        g.style.opacity = String(st.o);
      }

      for (let i = 0; i < V_LINES.length; i++) {
        const line = vLineRefs.current[i];
        if (!line) continue;
        const lx = V_LINES[i];
        let to = REST_LINE_OPACITY;
        if (active) {
          const f = Math.max(0, 1 - Math.abs(target.x - lx) / LINE_INFLUENCE);
          to = REST_LINE_OPACITY + (1 - REST_LINE_OPACITY) * f * f;
        }
        vState[i] += (to - vState[i]) * LERP;
        line.style.opacity = String(vState[i]);
      }
      for (let i = 0; i < H_LINES.length; i++) {
        const line = hLineRefs.current[i];
        if (!line) continue;
        const ly = H_LINES[i];
        let to = REST_LINE_OPACITY;
        if (active) {
          const f = Math.max(0, 1 - Math.abs(target.y - ly) / LINE_INFLUENCE);
          to = REST_LINE_OPACITY + (1 - REST_LINE_OPACITY) * f * f;
        }
        hState[i] += (to - hState[i]) * LERP;
        line.style.opacity = String(hState[i]);
      }

      const tgx = active ? target.pxX : 0.5;
      const tgy = active ? target.pxY : 0;
      const tga = active ? 1 : 0.7;
      glowState.x += (tgx - glowState.x) * LERP;
      glowState.y += (tgy - glowState.y) * LERP;
      glowState.a += (tga - glowState.a) * LERP;
      glow.style.setProperty("--gx", `${glowState.x * 100}%`);
      glow.style.setProperty("--gy", `${glowState.y * 100}%`);
      glow.style.opacity = String(glowState.a);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      id="final-cta"
      ref={rootRef as React.RefObject<HTMLElement>}
      className="relative py-28 md:py-36 container-x"
    >
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-surface-border bg-gradient-to-br from-surface to-surface-2 px-8 md:px-16 py-16 md:py-24 text-center">
        <div
          ref={glowRef}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(600px circle at var(--gx, 50%) var(--gy, 0%), rgba(14,165,233,0.32), transparent 60%)",
            opacity: 0.7,
          }}
        />

        <svg
          ref={svgRef}
          className="absolute inset-0 h-full w-full pointer-events-none"
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <radialGradient id="cta-fade" cx="50%" cy="50%" r="55%">
              <stop offset="35%" stopColor="white" stopOpacity="1" />
              <stop offset="85%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="cta-mask">
              <rect width={VB_W} height={VB_H} fill="url(#cta-fade)" />
            </mask>
          </defs>
          <g
            mask="url(#cta-mask)"
            stroke="rgb(14,165,233)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            fill="none"
          >
            {V_LINES.map((x, i) => (
              <line
                key={`v-${x}`}
                ref={(el) => {
                  vLineRefs.current[i] = el;
                }}
                x1={x}
                y1={0}
                x2={x}
                y2={VB_H}
                style={{ opacity: REST_LINE_OPACITY }}
              />
            ))}
            {H_LINES.map((y, i) => (
              <line
                key={`h-${y}`}
                ref={(el) => {
                  hLineRefs.current[i] = el;
                }}
                x1={0}
                y1={y}
                x2={VB_W}
                y2={y}
                style={{ opacity: REST_LINE_OPACITY }}
              />
            ))}
          </g>
          <g mask="url(#cta-mask)">
            {DOTS.map((d, i) => (
              <g
                key={`d-${d.x}-${d.y}`}
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                transform={`translate(${d.x} ${d.y})`}
                style={{ opacity: REST_DOT_OPACITY }}
              >
                <circle r={2} fill="rgb(14,165,233)" />
              </g>
            ))}
          </g>
        </svg>

        <div className="relative">
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] text-white">
            Your assets deserve better
            <br />
            than a spreadsheet.
          </h2>
          <p className="mt-6 mx-auto max-w-xl text-text-secondary text-base md:text-lg leading-relaxed">
            Join the renewable energy operators moving from fragmented risk
            guesswork to standardized, auditable, portfolio-level compliance.
            Book a 15-minute demo.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-strong hover:bg-primary-strong-hover px-7 py-4 text-sm font-semibold text-white transition shadow-[0_0_0_1px_rgba(14,165,233,0.5),0_20px_60px_-15px_rgba(14,165,233,0.7)]"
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
              href="#"
              className="text-sm font-medium text-text-secondary hover:text-white transition underline underline-offset-4 decoration-surface-border hover:decoration-primary px-4 py-4"
            >
              Download the One-Pager →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
