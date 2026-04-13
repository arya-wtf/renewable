import SectionLabel from "../ui/SectionLabel";

const FAQS = [
  {
    q: "Who is this platform for?",
    a: "Asset managers, risk engineers, and infrastructure leaders at renewable energy companies, utilities, and grid operators who manage cable portfolios and need standardized, auditable risk assessments.",
  },
  {
    q: "What types of cable assets does it cover?",
    a: "Underground cables, submarine/subsea cables, overhead lines, connectors, and transmission infrastructure. The platform is designed to scale across asset classes.",
  },
  {
    q: "Do we need to change our existing data format?",
    a: "No. You can import from Excel, CSV, or connect to existing asset management systems. We normalize your data into our standardized framework automatically.",
  },
  {
    q: "How is this different from what we do in spreadsheets?",
    a: "Spreadsheets can't enforce consistent methodology across assessors, can't scale to thousands of assets, and can't produce auditable outputs. Our platform does all three, automatically.",
  },
  {
    q: "Is our data secure?",
    a: "Yes. Enterprise-grade encryption, role-based access, and full compliance with industry data protection standards. Your asset data never leaves your control.",
  },
  {
    q: "Can we try it before committing?",
    a: "Absolutely. Book a demo and we'll walk you through the platform with your actual data.",
  },
];

export default function FAQ() {
  return (
    <section className="relative py-28 md:py-36 container-x">
      <div className="max-w-3xl md:mx-auto md:text-center">
        <SectionLabel>FAQ</SectionLabel>
        <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold leading-[1.1] text-white">
          Common questions.
        </h2>
      </div>

      <div className="mt-14 max-w-3xl md:mx-auto divide-y divide-surface-border border-y border-surface-border">
        {FAQS.map((f, i) => (
          <details key={f.q} className="group" open={i === 0}>
            <summary className="flex items-center justify-between py-6 gap-6">
              <span className="font-display text-lg md:text-xl font-semibold text-white">
                {f.q}
              </span>
              <span className="faq-icon shrink-0 h-8 w-8 rounded-full border border-surface-border flex items-center justify-center text-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <div className="pb-6 pr-12 text-text-secondary leading-relaxed">
              {f.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
