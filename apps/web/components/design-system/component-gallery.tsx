import type { ReactNode } from "react";
import { ArrowRightIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function Specimen({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border">
      <div className="flex flex-col gap-1 border-b border-border px-5 py-4">
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">{note}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 bg-surface/50 p-5">{children}</div>
    </div>
  );
}

export function ComponentGallery() {
  return (
    <div className="grid gap-6">
      <Specimen
        title="Button"
        note="One default (platinum) button per view. Secondary and outline carry everything else."
      >
        <Button>
          Start onboarding
          <ArrowRightIcon aria-hidden />
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">
          <Trash2Icon aria-hidden />
          Delete
        </Button>
        <Button disabled>
          <Spinner />
          Generating
        </Button>
        <Button size="icon" variant="outline" aria-label="Add source">
          <PlusIcon aria-hidden />
        </Button>
      </Specimen>

      <Specimen title="Badge" note="Uppercase status labels. Accent marks live or new signal.">
        <Badge>Weekly</Badge>
        <Badge variant="accent">
          <span className="size-1.5 rounded-full bg-platinum" aria-hidden />
          Live
        </Badge>
        <Badge variant="outline">Draft</Badge>
        <Badge variant="destructive">Failed</Badge>
      </Specimen>

      <Specimen
        title="Form fields"
        note="16px inputs on mobile to prevent zoom. Labels always visible, never placeholder-only."
      >
        <div className="grid w-full gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-email">Email</Label>
            <Input id="ds-email" type="email" placeholder="operator@company.com" autoComplete="email" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-cadence">Report cadence</Label>
            <Select defaultValue="weekly">
              <SelectTrigger id="ds-cadence" className="h-11 w-full md:h-10">
                <SelectValue placeholder="Choose cadence" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <Label htmlFor="ds-context">What should your mastermind know?</Label>
            <Textarea
              id="ds-context"
              rows={3}
              placeholder="Constraints, goals, the decision you keep postponing"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-invalid">Company</Label>
            <Input id="ds-invalid" aria-invalid="true" aria-describedby="ds-invalid-error" defaultValue="" />
            <p id="ds-invalid-error" className="text-xs text-destructive-foreground">
              Company is required for signal matching.
            </p>
          </div>
        </div>
      </Specimen>

      <div className="grid gap-6 md:grid-cols-2">
        <Specimen title="Overlay" note="Dialogs confirm consequential actions. Tooltips label icons.">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Regenerate this report?</DialogTitle>
                <DialogDescription>
                  The current week&apos;s signals will be replaced with a fresh pass across your sources.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="ghost">Cancel</Button>
                </DialogClose>
                <Button>Regenerate</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="secondary" aria-label="Add source">
                <PlusIcon aria-hidden />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Add source</TooltipContent>
          </Tooltip>
        </Specimen>

        <Specimen title="Identity" note="Monogram avatars on secondary fill. No color coding of people.">
          <div className="flex -space-x-2">
            {["OZ", "NL", "MK"].map((initials) => (
              <Avatar key={initials} className="size-10 border-2 border-background">
                <AvatarFallback className="bg-secondary text-xs font-medium text-foreground/85">
                  {initials}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>
          <div className="flex flex-col">
            <p className="text-sm font-medium text-foreground">Operator Zero</p>
            <p className="text-xs text-muted-foreground">Founder · Northline</p>
          </div>
        </Specimen>
      </div>
    </div>
  );
}
