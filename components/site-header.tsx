"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";

const links = [
  { href: "/", label: "خانه" },
  { href: "/shop", label: "فروشگاه" },
  { href: "/about", label: "درباره ما" },
];

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-white/90 shadow-sm backdrop-blur">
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
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-xl px-4 py-2 font-bold transition ${
                isActive(link.href) ? "bg-lego-ink text-white" : "hover:bg-lego-ink/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/shop"
          className="rounded-full bg-lego-red px-4 py-2 text-sm font-extrabold text-white shadow-[0_3px_0_0_#9a0008] active:translate-y-0.5 active:shadow-none md:hidden"
        >
          فروشگاه
        </Link>
      </div>
    </header>
  );
}
