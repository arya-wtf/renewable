export default function FinalCTA() {
  return (
    <section id="final-cta" className="relative py-28 md:py-36 container-x">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-surface-border bg-gradient-to-br from-surface to-surface-2 px-8 md:px-16 py-16 md:py-24 text-center">
        <div
          className="absolute inset-0 pointer-events-none opacity-70"
          style={{
            background:
              "radial-gradient(800px circle at 50% 0%, rgba(14,165,233,0.25), transparent 55%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(51,65,85,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(51,65,85,0.35) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 75%)",
          }}
        />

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
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary-hover px-7 py-4 text-sm font-semibold text-white transition shadow-[0_0_0_1px_rgba(14,165,233,0.4),0_20px_60px_-15px_rgba(14,165,233,0.7)]"
            >
              Book a Demo
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
