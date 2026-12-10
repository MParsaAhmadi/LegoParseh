import type { CSSProperties } from "react";

/**
 * Fades and slides its children in as they enter the viewport.
 * Pure CSS, so content is never hidden if JavaScript fails to load.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={`reveal ${className ?? ""}`}
      style={{ "--delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
