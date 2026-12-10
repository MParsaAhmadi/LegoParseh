"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./logo";

const links = [
  { href: "/", label: "خانه" },
  { href: "/shop", label: "فروشگاه" },
  { href: "/about", label: "درباره ما" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-white/90 shadow-sm backdrop-blur">
      {/* LEGO color stripe */}
      <div className="flex h-1.5">
        <span className="flex-1 bg-lego-red" />
        <span className="flex-1 bg-lego-yellow" />
        <span className="flex-1 bg-lego-blue" />
        <span className="flex-1 bg-lego-green" />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="group flex items-center gap-3">
          <Logo className="transition-transform duration-300 group-hover:-rotate-6" />
          <span className="text-xl font-black">لگو پارسه</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-xl px-4 py-2 font-bold transition ${
                isActive(link.href)
                  ? "bg-lego-ink text-white"
                  : "hover:bg-lego-ink/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="باز کردن منو"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-xl hover:bg-lego-ink/5 md:hidden"
        >
          <span
            className={`h-0.5 w-6 rounded bg-lego-ink transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 rounded bg-lego-ink transition ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 rounded bg-lego-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t md:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 font-bold ${
                    isActive(link.href) ? "bg-lego-ink text-white" : "hover:bg-lego-ink/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
