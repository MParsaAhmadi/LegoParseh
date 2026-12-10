import { cn } from "@/lib/utils";

/** Simple brick-stud mark: four studs on a dark tile. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 grid-cols-2 gap-[3px] rounded-lg bg-lego-ink p-1.5", className)}
    >
      {["#d01012", "#ffcf00", "#0055bf", "#237841"].map((c) => (
        <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
      ))}
    </span>
  );
}
