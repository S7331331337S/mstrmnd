export type ColorToken = {
  name: string;
  variable: string;
  value: string;
  usage: string;
};

export type ColorGroup = {
  title: string;
  description: string;
  tokens: ColorToken[];
};

export const colorGroups: ColorGroup[] = [
  {
    title: "Ground",
    description: "Three stacked blacks. Depth comes from value, never from shadow.",
    tokens: [
      { name: "Background", variable: "--background", value: "#070708", usage: "Page canvas" },
      { name: "Surface", variable: "--surface", value: "#0d0d10", usage: "Cards, popovers" },
      { name: "Raised", variable: "--surface-raised", value: "#121216", usage: "Hover, nested panels" },
      { name: "Secondary", variable: "--secondary", value: "#151518", usage: "Quiet fills, chips" },
    ],
  },
  {
    title: "Line",
    description: "Hairlines carry structure. Strong lines mark interaction.",
    tokens: [
      { name: "Border", variable: "--border", value: "#232328", usage: "Dividers, card edges" },
      { name: "Border strong", variable: "--border-strong", value: "#34343b", usage: "Inputs on hover, outline buttons" },
    ],
  },
  {
    title: "Ink",
    description: "Warm off-white text in three weights of emphasis.",
    tokens: [
      { name: "Foreground", variable: "--foreground", value: "#f2f1ec", usage: "Primary text" },
      { name: "Muted", variable: "--muted-foreground", value: "#9a9a9f", usage: "Body support, descriptions" },
      { name: "Subtle", variable: "--subtle-foreground", value: "#6c6c73", usage: "Placeholders, metadata" },
    ],
  },
  {
    title: "Signal",
    description: "One accent. Platinum is reserved for the next action and live signal.",
    tokens: [
      { name: "Platinum", variable: "--platinum", value: "#e8e2d0", usage: "Primary action, focus, brand" },
      { name: "Platinum dim", variable: "--platinum-dim", value: "rgba(232,226,208,0.14)", usage: "Accent wash, selection" },
      { name: "Destructive", variable: "--destructive", value: "#7f1d1d", usage: "Irreversible actions only" },
    ],
  },
];

export type TypeStep = {
  name: string;
  className: string;
  spec: string;
  sample: string;
};

export const typeScale: TypeStep[] = [
  {
    name: "Display",
    className: "font-display text-6xl leading-[0.95] tracking-tight text-platinum sm:text-8xl",
    spec: "Instrument Serif · 60/96 · -2%",
    sample: "Mstrmnd",
  },
  {
    name: "Heading 1",
    className: "text-2xl font-medium leading-tight tracking-tight sm:text-3xl",
    spec: "IBM Plex Sans 500 · 24/30",
    sample: "The intelligence layer between vision and execution.",
  },
  {
    name: "Heading 2",
    className: "text-xl font-medium leading-snug tracking-tight",
    spec: "IBM Plex Sans 500 · 20",
    sample: "Weekly signal report",
  },
  {
    name: "Body",
    className: "text-base leading-relaxed text-foreground/90",
    spec: "IBM Plex Sans 400 · 16 / 1.625",
    sample:
      "Seed a private profile through conversation, then run a personal mastermind that stays relevant.",
  },
  {
    name: "Small",
    className: "text-sm leading-relaxed text-muted-foreground",
    spec: "IBM Plex Sans 400 · 14 / 1.625",
    sample: "Generated from 42 sources across agent infra and distribution.",
  },
  {
    name: "Eyebrow",
    className: "eyebrow text-platinum",
    spec: "IBM Plex Sans 600 · 11 · +28% · caps",
    sample: "Signal · Week 51",
  },
];

export const spacingScale = [
  { token: "1", px: 4 },
  { token: "2", px: 8 },
  { token: "3", px: 12 },
  { token: "4", px: 16 },
  { token: "6", px: 24 },
  { token: "8", px: 32 },
  { token: "12", px: 48 },
  { token: "16", px: 64 },
  { token: "24", px: 96 },
];

export const radiusScale = [
  { name: "sm", className: "rounded-sm", value: "8px", usage: "Badges, chips" },
  { name: "md", className: "rounded-md", value: "10px", usage: "Buttons, inputs" },
  { name: "lg", className: "rounded-lg", value: "12px", usage: "Cards, dialogs, panels" },
  { name: "full", className: "rounded-full", value: "9999px", usage: "Avatars, status dots" },
];

export const motionTokens = [
  { name: "Rise", className: "animate-rise", spec: "900ms · ease-swiss · 18px", usage: "Entrance, once per view" },
  { name: "Stagger", className: "animate-rise-delay-1", spec: "+120ms per step", usage: "Sequenced hero copy" },
  { name: "Color", className: "transition-colors", spec: "150ms · ease", usage: "Hover and focus states" },
];

export const principles = [
  {
    title: "Monochrome first",
    body: "Every screen must read in grayscale. Platinum appears at most once per view, on the next action.",
  },
  {
    title: "Structure from lines",
    body: "Use hairline borders and value steps for hierarchy. No drop shadows, no gradients on components.",
  },
  {
    title: "Two voices",
    body: "Instrument Serif for the brand moment only. IBM Plex Sans for every word you need to read.",
  },
  {
    title: "Tokens, not values",
    body: "Reference semantic tokens like bg-card and text-muted-foreground. Never hard-code hex or zinc.",
  },
];
