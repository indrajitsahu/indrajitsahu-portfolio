import type { Accent } from "@/data/portfolio";

/** Solid fill plus a text color that stays readable on it. */
export const accentFill: Record<Accent, string> = {
  orange: "bg-orange text-white",
  green: "bg-green text-ink",
  purple: "bg-purple text-white",
  red: "bg-red text-ink",
};

export const accentText: Record<Accent, string> = {
  orange: "text-orange",
  green: "text-green",
  purple: "text-purple-soft",
  red: "text-red",
};

export const accentVar: Record<Accent, string> = {
  orange: "var(--color-orange)",
  green: "var(--color-green)",
  purple: "var(--color-purple)",
  red: "var(--color-red)",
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
