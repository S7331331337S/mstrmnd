import Link from "next/link";

const sections = [
  { id: "principles", label: "Principles" },
  { id: "color", label: "Color" },
  { id: "type", label: "Type" },
  { id: "space", label: "Space" },
  { id: "motion", label: "Motion" },
  { id: "components", label: "Components" },
  { id: "patterns", label: "Patterns" },
];

export function DsHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 sm:px-10">
        <Link
          href="/"
          className="flex min-h-11 shrink-0 items-center text-xs font-semibold tracking-[0.34em] text-platinum"
        >
          MSTRMND
        </Link>
        <span className="h-4 w-px shrink-0 bg-border" aria-hidden />
        <nav aria-label="Design system sections" className="-mr-4 min-w-0 flex-1 sm:mr-0">
          <ul className="flex gap-1 overflow-x-auto pr-4 [scrollbar-width:none] sm:pr-0 [&::-webkit-scrollbar]:hidden">
            {sections.map((section) => (
              <li key={section.id} className="shrink-0">
                <a
                  href={`#${section.id}`}
                  className="flex min-h-11 items-center rounded-md px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/60"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
