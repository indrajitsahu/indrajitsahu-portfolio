import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  ChevronsUpDown,
  Compass,
  Copy,
  FolderKanban,
  MonitorPlay,
  Phone,
  X,
} from "lucide-react";
import type { SocialKind } from "@/data/portfolio";
import type { ColorPreset } from "@/lib/content-schema";
import { BrandIcon } from "./BrandIcons";

const icons = {
  project: FolderKanban,
  download: ArrowDown,
  send: ArrowRight,
  explore: Compass,
  top: ArrowUp,
  external: ArrowUpRight,
  certificate: BadgeCheck,
  demo: MonitorPlay,
  copy: Copy,
  call: Phone,
  toggle: ChevronsUpDown,
  close: X,
};

/** These types show text instead of an icon. */
const labels = {
  hello: { text: "Say hello", width: 92 },
  up: { text: "Go up", width: 72 },
};

export type CursorType = keyof typeof icons | keyof typeof labels | SocialKind;
export type CursorColor = ColorPreset;

export interface CursorTarget {
  type: CursorType;
  color: CursorColor;
}

/** The contrasting ring keeps a badge visible on a surface of its own color. */
export const badgeColors: Record<CursorColor, { fill: string; ink: string; ring: string }> = {
  orange: { fill: "#ff5e1a", ink: "#ffffff", ring: "#ffffff" },
  green: { fill: "#c8ff00", ink: "#0a0a0a", ring: "#0a0a0a" },
  purple: { fill: "#9d4edd", ink: "#ffffff", ring: "#ffffff" },
  red: { fill: "#ff2e4c", ink: "#ffffff", ring: "#ffffff" },
  white: { fill: "#ffffff", ink: "#0a0a0a", ring: "#0a0a0a" },
  dark: { fill: "#0a0a0a", ink: "#ffffff", ring: "#ffffff" },
};

export const badgeShape = (type: CursorType) => ({
  width: type in labels ? labels[type as keyof typeof labels].width : 48,
  height: 48,
  borderRadius: 24,
});

/** Reads data-cursor-type and data-cursor-color from the closest marked element. */
export function readCursorTarget(element: Element): CursorTarget | null {
  const marked = element.closest<HTMLElement>("[data-cursor-type]");
  if (!marked) return null;
  return {
    type: marked.dataset.cursorType as CursorType,
    color: (marked.dataset.cursorColor ?? "white") as CursorColor,
  };
}

export function BadgeContent({ type }: { type: CursorType }) {
  if (type in labels) {
    const { text } = labels[type as keyof typeof labels];
    return <span className="text-[13px] font-semibold whitespace-nowrap">{text}</span>;
  }
  if (type in icons) {
    const Icon = icons[type as keyof typeof icons];
    return <Icon className="size-5" strokeWidth={2.25} />;
  }
  return <BrandIcon kind={type as SocialKind} className="size-5" />;
}
