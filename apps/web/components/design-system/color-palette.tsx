import { colorGroups } from "@/lib/design-tokens";

export function ColorPalette() {
  return (
    <div className="flex flex-col gap-10">
      {colorGroups.map((group) => (
        <div key={group.title} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-base font-medium text-foreground">{group.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>
          </div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
            {group.tokens.map((token) => (
              <li key={token.variable} className="flex flex-col bg-background">
                <div
                  className="aspect-[4/3] w-full border-b border-border"
                  style={{ background: `var(${token.variable})` }}
                  aria-hidden
                />
                <div className="flex flex-col gap-1 p-3">
                  <p className="text-sm font-medium text-foreground">{token.name}</p>
                  <code className="truncate text-xs text-muted-foreground">{token.variable}</code>
                  <p className="truncate text-xs uppercase text-subtle-foreground">{token.value}</p>
                  <p className="pt-1 text-xs leading-relaxed text-muted-foreground">{token.usage}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
