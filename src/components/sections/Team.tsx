import SectionLabel from "../ui/SectionLabel";

const TEAM = [
  {
    name: "Joko Pawitro",
    role: "Domain & Energy Infrastructure",
    bio: "Deep hands-on experience in how utilities assess, maintain, and invest in critical cable assets. Joko knows where the current process breaks — because he's lived it.",
    initials: "JP",
    accent: "from-energy/30 to-energy/0",
  },
  {
    name: "Arya Pradana",
    role: "Product & Design",
    bio: "Track record of building SaaS platforms that teams actually use. Ensures the platform is intuitive enough for both field engineers and C-suite executives on day one.",
    initials: "AP",
    accent: "from-primary/30 to-primary/0",
  },
  {
    name: "Ilzam Jonathan",
    role: "Engineering & Architecture",
    bio: "Builds the systems that process thousands of assets reliably, securely, and at scale. Focus on making complex machinery behind standardized risk assessment invisible.",
    initials: "IJ",
    accent: "from-warning/30 to-warning/0",
  },
];

export default function Team() {
  return (
    <section id="team" className="relative py-28 md:py-36 container-x">
      <div className="max-w-3xl">
        <SectionLabel>The Team</SectionLabel>
        <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold leading-[1.1] text-white">
          Built by people who understand both the grid and the code.
        </h2>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-6">
        {TEAM.map((m) => (
          <div
            key={m.name}
            className="group relative overflow-hidden rounded-2xl border border-surface-border bg-gradient-to-br from-surface to-surface-2 p-7 hover:border-primary/40 transition"
          >
            <div
              className={`absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${m.accent} blur-3xl opacity-60`}
            />
            <div className="relative">
              <div className="h-20 w-20 rounded-2xl border border-surface-border bg-canvas/60 backdrop-blur flex items-center justify-center font-display text-2xl font-bold text-white">
                {m.initials}
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {m.name}
              </h3>
              <div className="text-sm text-primary">{m.role}</div>
              <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                {m.bio}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
