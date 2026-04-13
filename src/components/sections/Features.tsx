import SectionLabel from "../ui/SectionLabel";

// Bento: 4-col desktop, 2-col mobile. Large cards span 2 cols on both.
const CARDS = [
  {
    size: "large",
    title: "Standardized Risk Scoring",
    body: "Consistent methodology across cable types, voltage levels, and asset classes. No more comparing apples to oranges.",
    visual: "scoring",
  },
  {
    size: "medium",
    title: "Compliance & Audit Trail",
    body: "Every assessment is timestamped, versioned, and exportable. When regulators ask, you're ready.",
    visual: "audit",
  },
  {
    size: "medium",
    title: "Portfolio Risk View",
    body: "See your entire asset base on one screen. Filter by risk level, type, location, or priority.",
    visual: "portfolio",
  },
  {
    size: "large",
    title: "Monetized Risk Outputs",
    body: "Translate failure probability into financial impact. Speak the language your CFO understands.",
    visual: "money",
  },
  {
    size: "small",
    title: "Bulk Processing",
    body: "Assess thousands of assets in a single batch.",
    visual: "bulk",
  },
  {
    size: "small",
    title: "Exportable Reports",
    body: "PDF and Excel for boards, regulators, and reviews.",
    visual: "export",
  },
];

function Visual({ kind }: { kind: string }) {
  if (kind === "scoring") {
    return (
      <div className="mt-6 flex items-end gap-2 h-24">
        {[30, 55, 40, 70, 50, 85, 60, 92, 72].map((h, i) => (
          <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/20 to-primary" style={{ height: `${h}%` }} />
        ))}
      </div>
    );
  }
  if (kind === "audit") {
    return (
      <div className="mt-6 space-y-1.5">
        {["v1.2.4 — Approved", "v1.2.3 — Revised", "v1.2.2 — Signed"].map((t) => (
          <div key={t} className="flex items-center gap-2 text-[11px] text-text-secondary font-mono">
            <span className="h-1 w-1 rounded-full bg-energy" />
            {t}
          </div>
        ))}
      </div>
    );
  }
  if (kind === "portfolio") {
    return (
      <div className="mt-6 h-4 rounded-full bg-surface-border overflow-hidden flex">
        <div className="bg-energy w-[62%]" />
        <div className="bg-warning w-[24%]" />
        <div className="bg-critical w-[14%]" />
      </div>
    );
  }
  if (kind === "money") {
    return (
      <div className="mt-6 flex items-baseline gap-3">
        <span className="font-display text-4xl font-bold text-energy">$2.4M</span>
        <span className="text-sm text-text-muted">projected loss avoided</span>
      </div>
    );
  }
  if (kind === "bulk") {
    return (
      <div className="mt-5 grid grid-cols-6 gap-1">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="h-1.5 rounded-full bg-primary/40" />
        ))}
      </div>
    );
  }
  return (
    <div className="mt-5 flex gap-2">
      <div className="rounded-md border border-surface-border px-2 py-1 text-[10px] text-text-secondary">PDF</div>
      <div className="rounded-md border border-surface-border px-2 py-1 text-[10px] text-text-secondary">XLSX</div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-28 md:py-36 container-x">
      <div className="max-w-3xl">
        <SectionLabel>Features</SectionLabel>
        <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold leading-[1.1] text-white">
          Built for the way infrastructure teams actually work.
        </h2>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 auto-rows-fr">
        {CARDS.map((c) => {
          return (
            <div
              key={c.title}
              className="group relative flex flex-col rounded-2xl border border-surface-border bg-gradient-to-br from-surface to-surface-2 p-6 md:p-7 transition hover:border-primary/40"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition" style={{ background: "radial-gradient(600px circle at 50% 50%, rgba(14,165,233,0.08), transparent 40%)" }} />
              <div className="relative">
                <h3 className="font-display text-lg md:text-xl font-semibold text-white">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-text-secondary leading-relaxed">
                  {c.body}
                </p>
              </div>
              <div className="relative mt-auto pt-6">
                <Visual kind={c.visual} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
