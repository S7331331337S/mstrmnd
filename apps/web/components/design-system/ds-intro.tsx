import { principles } from "@/lib/design-tokens";

export function DsIntro() {
  return (
    <div className="flex flex-col gap-12 py-14 sm:py-24">
      <div className="flex flex-col gap-5">
        <p className="animate-rise eyebrow text-platinum">Design system · v1</p>
        <h1 className="animate-rise-delay-1 font-display text-6xl leading-[0.9] tracking-tight text-foreground text-balance sm:text-8xl">
          Dark Swiss
        </h1>
        <p className="animate-rise-delay-2 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          The visual language of Mstrmnd. A monochrome grid, hairline structure, and a
          single platinum signal that always points to the next decision.
        </p>
      </div>

      <section id="principles" aria-label="Principles" className="animate-rise-delay-3 scroll-mt-20">
        <ul className="grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle) => (
            <li
              key={principle.title}
              className="flex flex-col gap-2 border-r border-b border-border p-5 sm:p-6"
            >
              <h2 className="text-sm font-medium text-foreground">{principle.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
