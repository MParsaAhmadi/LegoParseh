import { cn } from "@/lib/utils";

const studColors = ["#d01012", "#ffcf00", "#0055bf", "#237841"];

/** Brick-stud mark. Studs "click" into place on load. */
export function Logo({ className, animate = true }: { className?: string; animate?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 grid-cols-2 gap-[3px] rounded-lg bg-lego-ink p-1.5", className)}
    >
      {studColors.map((c, i) => (
        <span
          key={c}
          className={cn("size-2.5 rounded-full", animate && "anim-stud")}
          style={{ background: c, "--delay": `${0.3 + i * 0.12}s` } as React.CSSProperties}
        />
      ))}
    </span>
  );
}
