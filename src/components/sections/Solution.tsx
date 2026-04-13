import SectionLabel from "../ui/SectionLabel";

// Stylized wireframe dashboard — intentionally low-fidelity so it reads as
// a mock, not a real product screenshot.
function DashboardWireframe() {
  return (
    <div className="relative rounded-2xl border border-surface-border bg-gradient-to-br from-surface to-surface-2 shadow-[0_50px_100px_-30px_rgba(14,165,233,0.35)] overflow-hidden">
      {/* Window chrome */}
      <div className="h-10 border-b border-surface-border flex items-center px-4 gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-critical/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-energy/50" />
        <div className="ml-4 flex-1 text-[11px] text-text-muted font-mono">
          portfolio / cable-risk
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-[180px_1fr]">
        {/* Sidebar */}
        <div className="border-r border-surface-border p-4 space-y-2 text-[11px]">
          {[
            ["Overview", true],
            ["Portfolio", false],
            ["Assessments", false],
            ["Reports", false],
            ["Audit log", false],
          ].map(([label, active]) => (
            <div
              key={label as string}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                active
                  ? "bg-primary/15 text-white border border-primary/30"
                  : "text-text-secondary"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
              {label}
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="p-5 space-y-4">
          {/* Top stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Assets", "4,218", "energy"],
              ["At risk", "589", "warning"],
              ["Critical", "47", "critical"],
            ].map(([label, val, color]) => (
              <div
                key={label}
                className="rounded-lg border border-surface-border bg-canvas/40 px-3 py-2.5"
              >
                <div className="text-[10px] uppercase tracking-widest text-text-muted">
                  {label}
                </div>
                <div
                  className="font-display text-xl font-bold mt-1"
                  style={{
                    color:
                      color === "energy"
                        ? "#22c55e"
                        : color === "warning"
                        ? "#f59e0b"
                        : "#ef4444",
                  }}
                >
                  {val}
                </div>
              </div>
            ))}
          </div>

          {/* Chart placeholder */}
          <div className="rounded-lg border border-surface-border bg-canvas/40 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-[11px] text-text-secondary">Risk distribution</div>
              <div className="text-[10px] text-text-muted">Last 12 months</div>
            </div>
            <div className="flex items-end gap-1.5 h-20">
              {[40, 52, 48, 60, 55, 70, 65, 80, 72, 88, 82, 95].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/30 to-primary"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Asset rows */}
          <div className="space-y-1.5">
            {[
              ["CBL-11224", "33kV subsea", "Low", "energy"],
              ["CBL-88731", "132kV OH", "Critical", "critical"],
              ["CBL-42019", "11kV UG", "Medium", "warning"],
            ].map(([id, type, level, color]) => (
              <div
                key={id}
                className="flex items-center justify-between rounded-md border border-surface-border bg-canvas/40 px-3 py-2 text-[11px]"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-text-secondary">{id}</span>
                  <span className="text-text-muted">{type}</span>
                </div>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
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
  );
}

export default function Solution() {
  return (
    <section id="solution" className="relative py-28 md:py-36 container-x">
      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-16 items-center">
        <DashboardWireframe />

        <div>
          <SectionLabel>The Solution</SectionLabel>
          <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold leading-[1.1] text-white">
            One platform. Every cable. Every risk. Fully standardized.
          </h2>
          <div className="mt-8 space-y-5 text-text-secondary text-base md:text-lg leading-relaxed">
            <p>
              We built the operating system for cable asset compliance. Upload
              your asset data, and our platform automatically scores health,
              probability of failure, and consequence of failure — using
              standardized frameworks, not gut feeling.
            </p>
            <p>
              Every assessment is auditable. Every output is comparable. Every
              decision is backed by data.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3">
            {[
              ["Standardized", "Consistent methodology"],
              ["Auditable", "Timestamped trail"],
              ["Scalable", "10,000+ assets"],
            ].map(([title, sub]) => (
              <div
                key={title}
                className="rounded-xl border border-surface-border bg-surface/50 px-4 py-4"
              >
                <div className="font-display text-sm font-semibold text-white">
                  {title}
                </div>
                <div className="text-xs text-text-muted mt-1">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
