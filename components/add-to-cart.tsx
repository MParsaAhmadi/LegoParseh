"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function AddToCart({ disabled }: { disabled?: boolean }) {
  const [added, setAdded] = useState(false);

  function handleClick() {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const label = disabled ? "ناموجود" : added ? "✓ به سبد اضافه شد" : "افزودن به سبد خرید";

  return (
    <button
      type="button"
      className="btn-lego btn-yellow w-full md:w-auto"
      disabled={disabled}
      onClick={handleClick}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={label}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
