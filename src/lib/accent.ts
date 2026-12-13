import type { ColorPreset } from "./content-schema";

/** Solid fill plus a text color that stays readable on it. */
export const accentFill: Record<ColorPreset, string> = {
  orange: "bg-orange text-white",
  green: "bg-green text-ink",
  purple: "bg-purple text-white",
  red: "bg-red text-ink",
  dark: "bg-raised text-white border border-line",
  white: "bg-paper text-ink",
};

export const accentText: Record<ColorPreset, string> = {
  orange: "text-orange",
  green: "text-green",
  purple: "text-purple-soft",
  red: "text-red",
  dark: "text-muted",
  white: "text-white",
};

/** For glows, dots and borders, so "dark" is a grey that shows on black. */
export const accentVar: Record<ColorPreset, string> = {
  orange: "var(--color-orange)",
  green: "var(--color-green)",
  purple: "var(--color-purple)",
  red: "var(--color-red)",
  dark: "var(--color-muted)",
  white: "#fff",
};

/** GitHub's own language colors. */
export const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#663399",
  Python: "#3572a5",
  Java: "#b07219",
  "C#": "#178600",
};
