import type { Accent } from "@/data/portfolio";

const colors: Record<Accent, string> = {
  orange: "bg-orange",
  green: "bg-green",
  purple: "bg-purple",
  red: "bg-red",
};

export function StatusDot({ accent = "green", pulse = true }: { accent?: Accent; pulse?: boolean }) {
  return (
    <span aria-hidden className="relative flex size-2">
      {pulse && (
        <span className={`absolute inset-0 animate-ping rounded-full opacity-70 ${colors[accent]}`} />
      )}
      <span className={`relative size-2 rounded-full ${colors[accent]}`} />
    </span>
  );
}
