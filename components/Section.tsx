export function Section({ id, title, wide, children }: { id: string; title: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-14 border-t border-line py-12 md:py-16 ${wide ? "" : "grid gap-4 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10"}`}>
      <h2 id={`${id}-title`} data-reveal className={`font-mono text-sm font-medium text-muted ${wide ? "mb-8" : ""}`}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
