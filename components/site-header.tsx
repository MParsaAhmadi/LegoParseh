"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { CartIcon, SearchIcon } from "./icons";

const links = [
  { href: "/", label: "خانه" },
  { href: "/shop", label: "فروشگاه" },
  { href: "/about", label: "درباره ما" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20">
        <Link href="/" className="group flex items-center gap-2.5">
          <Logo className="transition-transform duration-300 group-hover:-rotate-6" />
          <span className="text-xl font-black tracking-tight">لگو پارسه</span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`border-b-2 pb-1 text-[15px] font-bold transition ${
                isActive(link.href)
                  ? "border-lego-red text-lego-ink"
                  : "border-transparent text-lego-ink/70 hover:text-lego-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="جستجو"
            className="grid size-11 place-items-center rounded-full transition hover:bg-lego-gray"
          >
            <SearchIcon className="size-5" />
          </button>
          <Link
            href="/shop"
            aria-label="سبد خرید"
            className="relative grid size-11 place-items-center rounded-full transition hover:bg-lego-gray"
          >
            <CartIcon className="size-5" />
            <span className="absolute -top-0.5 -end-0.5 grid size-5 place-items-center rounded-full bg-lego-red text-[11px] font-bold text-white">
              ۰
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
