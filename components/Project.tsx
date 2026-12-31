export function ProjectHero({ kicker, title, lead, children }: { kicker: string; title: string; lead: string; children: React.ReactNode }) {
  return (
    <section className="px-5 py-12 md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-[0.22em] text-amber">{kicker}</p>
        <h1 className="font-display mt-2 text-balance text-5xl leading-[1.05] text-paper md:text-7xl">{title}</h1>
        <div className="mt-3 h-1.5 w-40 bg-shirt" />
        <p className="mt-6 max-w-3xl text-2xl leading-snug text-paper">{lead}</p>
        <div className="mt-4 max-w-3xl text-lg leading-relaxed text-paper/85">{children}</div>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-paper/90 [pre+&]:mt-4">{children}</div>;
}

export function Cards({ items }: { items: string[][] }) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {items.map(([title, body]) => (
        <article key={title} className="border border-paper/15 bg-panel p-5">
          <h3 className="font-display text-2xl">{title}</h3>
          <p className="mt-3 text-paper/90">{body}</p>
        </article>
      ))}
    </div>
  );
}

export function Terminal({ children }: { children: React.ReactNode }) {
  return (
    <pre className="mt-4 overflow-x-auto border border-paper/15 bg-black/50 p-4 font-mono text-xs leading-5 text-paper md:text-sm md:leading-6">
      {children}
    </pre>
  );
}

export function AskMe({ question }: { question: string }) {
  return (
    <section className="border-t border-paper/10 px-5 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl text-paper">{question}</h2>
        <a href="/ping/" className="mt-5 inline-block bg-phosphor px-4 py-2 font-mono text-sm text-chassis">
          Ask me →
        </a>
      </div>
    </section>
  );
}
