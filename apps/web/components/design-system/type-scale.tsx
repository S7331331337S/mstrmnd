import { typeScale } from "@/lib/design-tokens";

export function TypeScale() {
  return (
    <ul className="flex flex-col">
      {typeScale.map((step) => (
        <li
          key={step.name}
          className="grid gap-3 border-b border-border py-6 first:pt-0 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8"
        >
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-foreground">{step.name}</p>
            <p className="text-xs leading-relaxed text-subtle-foreground">{step.spec}</p>
          </div>
          <p className={`min-w-0 text-pretty break-words ${step.className}`}>{step.sample}</p>
        </li>
      ))}
    </ul>
  );
}
