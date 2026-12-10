"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { CartIcon } from "./icons";

const links = [
  { href: "/shop", label: "فروشگاه" },
  { href: "/about", label: "درباره ما" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
        <Link href="/" className="group flex items-center gap-3">
          <Logo className="transition-transform duration-300 group-hover:-rotate-6" />
          <span className="text-lg font-extrabold tracking-tight">لگو پارسه</span>
        </Link>

        <div className="flex items-center gap-8">
          <nav className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`text-sm font-semibold transition-colors ${
                  isActive(link.href) ? "text-lego-ink" : "text-lego-muted hover:text-lego-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/shop"
            aria-label="سبد خرید"
            className="relative grid size-10 place-items-center rounded-full transition hover:bg-lego-gray"
          >
            <CartIcon className="size-5" />
          </Link>
        </div>
      </div>
      <div className="h-px bg-lego-line" />
    </header>
  );
}
