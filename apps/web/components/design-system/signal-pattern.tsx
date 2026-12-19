import { ArrowUpRightIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const signals = [
  {
    topic: "Agent infra",
    headline: "Durable workflows become the default runtime for production agents",
    implication: "Move onboarding retries onto workflows before adding new tools.",
  },
  {
    topic: "Distribution",
    headline: "Founder-led content outperforms paid channels for seed B2B",
    implication: "Ship two CANVAS drafts a week from report decisions.",
  },
];

export function SignalPattern() {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <Card>
        <CardHeader className="gap-3">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-platinum">Signal · Week 51</p>
            <Badge variant="accent">
              <span className="size-1.5 rounded-full bg-platinum" aria-hidden />
              New
            </Badge>
          </div>
          <CardTitle className="text-xl font-medium text-balance">
            Two shifts worth acting on this week
          </CardTitle>
          <CardDescription>Generated from 42 sources matched to your profile.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col">
          <ul className="flex flex-col border-t border-border">
            {signals.map((signal) => (
              <li key={signal.headline} className="flex flex-col gap-2 border-b border-border py-4">
                <p className="eyebrow text-subtle-foreground">{signal.topic}</p>
                <p className="text-sm font-medium leading-relaxed text-foreground">{signal.headline}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <span className="text-foreground/80">Decision: </span>
                  {signal.implication}
                </p>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-5 sm:flex-row">
            <Button className="w-full sm:w-auto">Open full report</Button>
            <Button variant="outline" className="w-full sm:w-auto">
              Draft with CANVAS
              <ArrowUpRightIcon aria-hidden />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="flex flex-col justify-between bg-background">
        <CardHeader>
          <p className="eyebrow text-subtle-foreground">Empty state</p>
          <CardTitle className="text-lg font-medium">No reports yet</CardTitle>
          <CardDescription>
            Finish onboarding and your first signal report arrives on the next cadence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="secondary" className="w-full">
            Continue onboarding
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
