import { motionTokens } from "@/lib/design-tokens";

export function MotionTokens() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
      {motionTokens.map((token) => (
        <li key={token.name} className="flex flex-col gap-4 bg-background p-5">
          <div className="flex h-16 items-end border-b border-border pb-3" aria-hidden>
            <span
              className={`block h-8 w-8 rounded-sm bg-platinum motion-reduce:animate-none ${token.className}`}
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-foreground">{token.name}</p>
            <code className="text-xs text-muted-foreground">{token.className}</code>
            <p className="text-xs text-subtle-foreground">{token.spec}</p>
            <p className="pt-1 text-xs leading-relaxed text-muted-foreground">{token.usage}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
