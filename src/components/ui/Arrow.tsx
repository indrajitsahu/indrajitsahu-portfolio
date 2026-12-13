import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";

export type ArrowKind = "diagonal" | "right" | "down" | "up";

const icons = { diagonal: ArrowUpRight, right: ArrowRight, down: ArrowDown, up: ArrowUp };

const motionClasses = {
  diagonal: {
    out: "group-hover/arrow:translate-x-full group-hover/arrow:-translate-y-full",
    in: "-translate-x-full translate-y-full group-hover/arrow:translate-x-0 group-hover/arrow:translate-y-0",
  },
  right: {
    out: "group-hover/arrow:translate-x-full",
    in: "-translate-x-full group-hover/arrow:translate-x-0",
  },
  up: {
    out: "group-hover/arrow:-translate-y-full",
    in: "translate-y-full group-hover/arrow:translate-y-0",
  },
  down: {
    out: "group-hover/arrow:translate-y-full",
    in: "-translate-y-full group-hover/arrow:translate-y-0",
  },
};

/** Arrow that flies out and back in when the parent `group/arrow` is hovered. */
export function Arrow({ kind = "diagonal", className = "" }: { kind?: ArrowKind; className?: string }) {
  const Icon = icons[kind];
  const base = "absolute inset-0 grid place-items-center transition-transform duration-500 ease-out-expo";
  return (
    <span aria-hidden className={`relative block shrink-0 overflow-hidden ${className}`}>
      <span className={`${base} ${motionClasses[kind].out}`}>
        <Icon className="size-4" strokeWidth={2.25} />
      </span>
      <span className={`${base} ${motionClasses[kind].in}`}>
        <Icon className="size-4" strokeWidth={2.25} />
      </span>
    </span>
  );
}
