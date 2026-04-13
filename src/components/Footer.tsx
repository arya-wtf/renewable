export default function Footer() {
  return (
    <footer className="relative border-t border-surface-border bg-canvas">
      <div className="container-x py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-primary to-energy">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="font-display text-base font-semibold text-white">
                Renewlanding
              </span>
            </div>
            <p className="mt-4 text-sm text-text-secondary max-w-xs">
              Standardized cable risk assessment for renewable energy.
            </p>
          </div>

          <div className="md:text-center">
            <nav className="flex flex-wrap md:justify-center gap-x-6 gap-y-3 text-sm text-text-secondary">
              {["Product", "Features", "Pricing", "About", "Contact"].map(
                (i) => (
                  <a key={i} href="#" className="hover:text-white transition">
                    {i}
                  </a>
                )
              )}
            </nav>
          </div>

          <div className="md:text-right">
            <div className="flex md:justify-end gap-3">
              {["LinkedIn", "X", "Email"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="inline-flex items-center rounded-md border border-surface-border bg-surface/40 px-3 py-1.5 text-xs text-text-secondary hover:text-white hover:border-primary/40 transition"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-surface-border flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-text-muted">
          <span>© 2026 Renewlanding. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
