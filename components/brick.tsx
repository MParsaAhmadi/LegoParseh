import { cn } from "@/lib/utils";

const STUD_SHADOW =
  "inset 0 -2px 0 rgba(0,0,0,0.22), inset 0 2px 0 rgba(255,255,255,0.35)";
const BODY_SHADOW =
  "inset 0 -5px 0 rgba(0,0,0,0.18), inset 0 2px 0 rgba(255,255,255,0.25), 0 10px 18px -10px rgba(0,0,0,0.4)";

type BrickProps = {
  color: string;
  studs?: number;
  className?: string;
};

/** A LEGO-style brick: studs on top, rounded body. */
export function Brick({ color, studs = 4, className }: BrickProps) {
  return (
    <div
      className={cn("flex flex-col", className)}
      style={{ width: `${studs * 1.5}rem` }}
    >
      <div className="flex h-3 justify-around px-2">
        {Array.from({ length: studs }, (_, i) => (
          <span
            key={i}
            className="block size-3 self-end rounded-full"
            style={{ background: color, boxShadow: STUD_SHADOW }}
          />
        ))}
      </div>
      <div
        className="h-9 rounded-md"
        style={{ background: color, boxShadow: BODY_SHADOW }}
      />
    </div>
  );
}

/** A small stack of bricks used as product artwork. */
export function ProductArt({
  colors,
  className,
}: {
  colors: string[];
  className?: string;
}) {
  const pick = (i: number) => colors[i % colors.length];
  return (
    <div
      className={cn(
        "flex flex-col items-center transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-2",
        className,
      )}
    >
      <Brick color={pick(0)} studs={4} />
      <Brick color={pick(1)} studs={2} />
      <Brick color={pick(2)} studs={3} />
    </div>
  );
}
