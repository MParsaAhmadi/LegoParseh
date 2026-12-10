"use client";

import { MotionConfig } from "framer-motion";

/** Respects the user's "reduce motion" OS setting for all animations. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
