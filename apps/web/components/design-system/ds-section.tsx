import type { ReactNode } from "react";

type DsSectionProps = {
  id: string;
  group: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function DsSection({ id, group, title, description, children }: DsSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-20 gap-8 border-t border-border py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-12"
    >
      <header className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
        <p className="eyebrow text-subtle-foreground">{group}</p>
        <h2
          id={`${id}-title`}
          className="font-display text-5xl leading-none tracking-tight text-foreground sm:text-6xl"
        >
          {title}
        </h2>
        <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </header>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
