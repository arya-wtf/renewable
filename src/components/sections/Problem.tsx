import SectionLabel from "../ui/SectionLabel";

export default function Problem() {
  return (
    <section id="problem" className="relative py-28 md:py-36 container-x">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold leading-[1.1] text-white">
            Your cable assets are worth millions. Your risk assessment still
            lives in a spreadsheet.
          </h2>
          <div className="mt-8 space-y-5 text-text-secondary text-base md:text-lg leading-relaxed">
            <p>
              Renewable energy is scaling fast. But the infrastructure
              underneath — cables, connectors, transmission lines — is still
              managed with fragmented spreadsheets, inconsistent methodologies,
              and subjective engineering judgment.
            </p>
            <p>
              The result? Companies over-invest in low-risk assets and
              under-invest in the ones about to fail. Regulators ask for audit
              trails that don&apos;t exist. And no one can compare risk across
              their portfolio in a single view.
            </p>
          </div>

          <div className="mt-10 inline-flex items-baseline gap-4 rounded-xl border border-surface-border bg-surface/60 px-5 py-4">
            <span className="font-display text-4xl font-bold text-warning">
              78%
            </span>
            <span className="text-sm text-text-secondary max-w-[14rem] leading-snug">
              of utilities still use spreadsheets for cable risk assessment
            </span>
          </div>
        </div>

        {/* Visual: chaos → clarity */}
        <div className="relative h-[480px]">
          {/* Chaotic spreadsheet fragments */}
          <div className="absolute inset-0 opacity-60">
            <div className="absolute top-4 left-0 w-60 rotate-[-6deg] rounded-md border border-surface-border bg-surface shadow-2xl overflow-hidden">
              <div className="h-5 bg-surface-2 border-b border-surface-border flex items-center gap-1 px-2">
                <span className="h-1.5 w-1.5 rounded-full bg-critical/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-warning/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-energy/60" />
              </div>
              <div className="grid grid-cols-4 text-[9px] text-text-muted">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-b border-r border-surface-border/60 px-1.5 py-1 truncate"
                  >
                    {["CBL-", "11kV", "33kV", "OK"][i % 4]}
                    {i}
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-24 left-24 w-52 rotate-[4deg] rounded-md border border-surface-border bg-surface shadow-2xl overflow-hidden">
              <div className="h-5 bg-surface-2 border-b border-surface-border" />
              <div className="grid grid-cols-3 text-[9px] text-text-muted">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-b border-r border-surface-border/60 px-1.5 py-1 truncate"
                  >
                    {["??", "N/A", "2019"][i % 3]}
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute bottom-8 left-8 w-48 rotate-[-2deg] rounded-md border border-surface-border bg-surface shadow-2xl overflow-hidden">
              <div className="h-5 bg-surface-2 border-b border-surface-border" />
              <div className="grid grid-cols-3 text-[9px] text-text-muted">
                {Array.from({ length: 18 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-b border-r border-surface-border/60 px-1.5 py-1 truncate"
                  >
                    {["HIGH?", "???", "FIX"][i % 3]}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Clean card emerging right */}
          <div className="absolute right-0 bottom-0 top-12 w-[56%] rounded-xl border border-surface-border bg-gradient-to-br from-surface to-surface-2 shadow-[0_30px_80px_-20px_rgba(14,165,233,0.25)] overflow-hidden">
            <div className="h-10 border-b border-surface-border flex items-center justify-between px-4">
              <span className="text-[10px] uppercase tracking-widest text-text-muted">
                Portfolio risk
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-energy shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
            </div>
            <div className="p-4 space-y-3">
              <div className="font-display text-3xl font-bold text-white">
                4,218 <span className="text-sm text-text-muted font-sans font-normal">assets</span>
              </div>
              <div className="h-2 rounded-full bg-surface-border overflow-hidden flex">
                <div className="h-full w-[62%] bg-energy" />
                <div className="h-full w-[24%] bg-warning" />
                <div className="h-full w-[14%] bg-critical" />
              </div>
              <div className="flex justify-between text-[10px] text-text-muted">
                <span>Healthy 62%</span>
                <span>Watch 24%</span>
                <span>Critical 14%</span>
              </div>
              <div className="pt-2 space-y-2">
                {[
                  ["CBL-11224", "Low", "energy"],
                  ["CBL-88731", "High", "critical"],
                  ["CBL-42019", "Med", "warning"],
                ].map(([id, level, color]) => (
                  <div
                    key={id}
                    className="flex items-center justify-between rounded-md border border-surface-border bg-canvas/50 px-3 py-2 text-xs"
                  >
                    <span className="text-text-secondary font-mono">{id}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold text-${color}`}
                      style={{
                        color:
                          color === "energy"
                            ? "#22c55e"
                            : color === "warning"
                            ? "#f59e0b"
                            : "#ef4444",
                        background:
                          color === "energy"
                            ? "rgba(34,197,94,0.12)"
                            : color === "warning"
                            ? "rgba(245,158,11,0.12)"
                            : "rgba(239,68,68,0.12)",
                      }}
                    >
                      {level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
