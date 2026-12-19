import { radiusScale, spacingScale } from "@/lib/design-tokens";

export function SpaceRadius() {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <h3 className="text-base font-medium text-foreground">Spacing · 4px base</h3>
        <ul className="flex flex-col gap-2">
          {spacingScale.map((step) => (
            <li key={step.token} className="grid grid-cols-[3rem_3.5rem_minmax(0,1fr)] items-center gap-3">
              <code className="text-xs text-muted-foreground">{step.token}</code>
              <span className="text-xs text-subtle-foreground">{step.px}px</span>
              <span
                className="h-3 rounded-sm bg-platinum/80"
                style={{ width: `${(step.px / 96) * 100}%` }}
                aria-hidden
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-base font-medium text-foreground">Radius</h3>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {radiusScale.map((radius) => (
            <li key={radius.name} className="flex flex-col gap-3">
              <div
                className={`aspect-square w-full border border-border-strong bg-surface ${radius.className}`}
                aria-hidden
              />
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-medium text-foreground">
                  {radius.name} <span className="font-normal text-subtle-foreground">{radius.value}</span>
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">{radius.usage}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
