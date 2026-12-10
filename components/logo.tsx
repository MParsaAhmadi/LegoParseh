import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 grid-cols-2 gap-[3px] rounded-xl bg-lego-ink p-1.5",
        className,
      )}
    >
      {["#e3000b", "#ffd500", "#006cb7", "#00963f"].map((c) => (
        <span
          key={c}
          className="size-3 rounded-full"
          style={{ background: c, boxShadow: "inset 0 -2px 0 rgba(0,0,0,.25)" }}
        />
      ))}
    </span>
  );
}
