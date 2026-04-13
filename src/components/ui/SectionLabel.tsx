export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
      <span className="h-px w-8 bg-primary/60" />
      {children}
    </div>
  );
}
