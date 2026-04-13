import SectionLabel from "../ui/SectionLabel";

const STATS = [
  { v: "2×", label: "Global renewable capacity growth (last 5 years)" },
  { v: "$420B+", label: "Projected cable infrastructure spend by 2030" },
  { v: "+850 GW", label: "New grid deployment forecast, 2026–2030" },
];

export default function WhyNow() {
  return (
    <section className="relative py-28 md:py-36 container-x">
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(14,165,233,0.3), transparent)",
        }}
      />
      <div className="max-w-3xl">
        <SectionLabel>Why Now</SectionLabel>
        <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold leading-[1.1] text-white">
          The renewable boom created a compliance gap. We&apos;re closing it.
        </h2>
      </div>

      <div className="mt-14 grid md:grid-cols-3 gap-6">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-surface-border bg-surface/50 px-6 py-8"
          >
            <div className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight">
              {s.v}
            </div>
            <div className="mt-3 text-sm text-text-secondary leading-snug">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 max-w-3xl space-y-5 text-text-secondary text-base md:text-lg leading-relaxed">
        <p>
          Global renewable energy capacity has doubled in the last five years.
          Cable networks are expanding faster than the industry&apos;s ability
          to assess them. Regulators are tightening standards. Investors are
          demanding transparency.
        </p>
        <p>
          And yet, most operators still rely on the same manual processes they
          used a decade ago. The gap between infrastructure growth and risk
          management capability is widening every quarter.
        </p>
        <p className="text-white">
          The companies that standardize now will lead. The rest will scramble
          to catch up.
        </p>
      </div>
    </section>
  );
}
