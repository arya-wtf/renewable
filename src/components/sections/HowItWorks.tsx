import SectionLabel from "../ui/SectionLabel";

const STEPS = [
  {
    n: "01",
    title: "Upload your asset portfolio",
    body: "Import cable data from spreadsheets, SCADA systems, or manual entry. We normalize everything into a unified format.",
  },
  {
    n: "02",
    title: "Automated risk assessment",
    body: "Our engine scores each asset on health index, failure probability, and failure consequence using industry-standard methodologies.",
  },
  {
    n: "03",
    title: "Portfolio-level decisions",
    body: "Compare risk across thousands of assets in one view. Prioritize capital spend where it matters. Export audit-ready reports.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-28 md:py-36 container-x">
      <div className="max-w-3xl">
        <SectionLabel>How It Works</SectionLabel>
        <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold leading-[1.1] text-white">
          From raw data to investment decisions in three steps.
        </h2>
      </div>

      <div className="mt-16 relative">
        {/* Connector line */}
        <div
          className="hidden md:block absolute top-8 left-[8%] right-[8%] h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(14,165,233,0.4) 20%, rgba(14,165,233,0.4) 80%, transparent)",
          }}
        />

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
          {STEPS.map((s) => (
            <div key={s.n} className="relative">
              <div className="relative z-10 mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border border-primary/40 bg-canvas font-display text-xl font-bold text-primary shadow-[0_0_40px_-10px_rgba(14,165,233,0.6)]">
                {s.n}
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-text-secondary leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
