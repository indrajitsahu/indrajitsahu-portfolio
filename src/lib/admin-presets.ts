import type { IconNode } from "@/components/ui/Icon";
import type { categoryKeys, colorKeys, designKeys, mockupKeys } from "./content-schema";
import nodes from "./icon-nodes.json";

/** Curated choices for the admin pickers. Imported by admin code only. */

export const COLOR_PRESETS: Record<(typeof colorKeys)[number], { label: string; hex: string }> = {
  orange: { label: "Electric Orange", hex: "#FF5E1A" },
  green: { label: "Neon Green", hex: "#C8FF00" },
  purple: { label: "Vivid Purple", hex: "#9D4EDD" },
  red: { label: "Crimson Red", hex: "#FF2E4C" },
  dark: { label: "Stealth Dark", hex: "#141417" },
  white: { label: "Crisp White", hex: "#FAFAFA" },
};

export const DESIGN_PRESETS: Record<(typeof designKeys)[number], string> = {
  solid: "Solid Vibrant",
  glass: "Dark Glass Glow",
  split: "Split 40/60",
  minimal: "Minimal Bordered",
};

export const MOCKUP_PRESETS: Record<(typeof mockupKeys)[number], string> = {
  pipeline: "Data pipeline",
  modernize: "Code upgrade",
  plugins: "Plugin modules",
  agent: "AI agent chat",
};

export const CATEGORY_PRESETS: Record<(typeof categoryKeys)[number], string> = {
  "ai-fullstack": "AI & Full-Stack",
  "backend-cloud": "Backend & Cloud",
};

/** Platforms with their own hover badge on the site. Anything else is a custom link. */
export const PLATFORM_PRESETS = {
  linkedin: "LinkedIn",
  github: "GitHub",
  x: "X (Twitter)",
  instagram: "Instagram",
  email: "Email",
  custom: "Custom link",
};

export const ICONS = nodes as unknown as Record<string, IconNode>;
