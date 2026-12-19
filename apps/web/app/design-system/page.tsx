import type { Metadata } from "next";
import { ColorPalette } from "@/components/design-system/color-palette";
import { ComponentGallery } from "@/components/design-system/component-gallery";
import { DsHeader } from "@/components/design-system/ds-header";
import { DsIntro } from "@/components/design-system/ds-intro";
import { DsSection } from "@/components/design-system/ds-section";
import { MotionTokens } from "@/components/design-system/motion-tokens";
import { SignalPattern } from "@/components/design-system/signal-pattern";
import { SpaceRadius } from "@/components/design-system/space-radius";
import { TypeScale } from "@/components/design-system/type-scale";

export const metadata: Metadata = {
  title: "Design System · Mstrmnd",
  description:
    "Dark Swiss: the tokens, type, components, and patterns behind the Mstrmnd interface.",
};

export default function DesignSystemPage() {
  return (
    <>
      <DsHeader />
      <main className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-10">
        <DsIntro />

        <DsSection
          id="color"
          group="Foundations"
          title="Color"
          description="Five roles, one accent. Reference tokens through Tailwind: bg-card, border-border-strong, text-muted-foreground."
        >
          <ColorPalette />
        </DsSection>

        <DsSection
          id="type"
          group="Foundations"
          title="Type"
          description="Instrument Serif for the brand moment, IBM Plex Sans for reading. Body never drops below 14px."
        >
          <TypeScale />
        </DsSection>

        <DsSection
          id="space"
          group="Foundations"
          title="Space"
          description="A 4px grid using the Tailwind scale. Lay out with flex and gap; never mix margins with gap."
        >
          <SpaceRadius />
        </DsSection>

        <DsSection
          id="motion"
          group="Foundations"
          title="Motion"
          description="One orchestrated entrance per view. Everything else is a quiet color transition. Respect reduced motion."
        >
          <MotionTokens />
        </DsSection>

        <DsSection
          id="components"
          group="Library"
          title="Components"
          description="shadcn/ui primitives in components/ui, restyled on semantic tokens. Touch targets are 44px on mobile."
        >
          <ComponentGallery />
        </DsSection>

        <DsSection
          id="patterns"
          group="Library"
          title="Patterns"
          description="Components composed into product surfaces. The signal report is the reference layout."
        >
          <SignalPattern />
        </DsSection>
      </main>
    </>
  );
}
