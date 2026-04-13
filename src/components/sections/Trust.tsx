import SectionLabel from "../ui/SectionLabel";

const METRICS = [
  { v: "10,000+", label: "Assets per portfolio supported" },
  { v: "6", label: "Cable asset classes standardized" },
  { v: "< 60s", label: "Audit-ready outputs generated" },
];

const STANDARDS = ["IEC 60287", "IEC 60853", "ISO 55000", "CIGRE TB-379", "National Grid Codes"];

export default function Trust() {
  return (
    <section className="relative py-28 md:py-36 container-x">
      <div className="text-center">
        <div className="flex justify-center">
          <SectionLabel>Trusted By</SectionLabel>
        </div>
        <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold leading-[1.1] text-white max-w-3xl mx-auto">
          Trusted by teams managing critical energy infrastructure.
        </h2>
        <p className="mt-5 text-text-secondary max-w-xl mx-auto">
          Currently in pilot with leading European renewable energy operators.
        </p>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {METRICS.map((m) => (
          <div
            key={m.label}
            className="text-center rounded-2xl border border-surface-border bg-surface/40 px-6 py-8"
          >
            <div className="font-display text-4xl md:text-5xl font-bold text-white">
              {m.v}
            </div>
            <div className="mt-3 text-sm text-text-secondary">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs uppercase tracking-[0.2em] text-text-muted mr-2">
          Aligned with
        </span>
        {STANDARDS.map((s) => (
          <span
            key={s}
            className="rounded-full border border-surface-border bg-surface/50 px-4 py-1.5 text-xs font-medium text-text-secondary"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
